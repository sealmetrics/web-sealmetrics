#!/usr/bin/env python3
"""Receives Vercel log drains for sealmetrics.com and stores page-level requests in SQLite.

Privacy: the client IP is truncated on arrival (IPv4 /24, IPv6 /48) and the full IP
is never written anywhere. Of the query string only the parameter names are kept. Static assets (/_next, images, fonts, css, js) are dropped.
Rows older than RETENTION_DAYS are deleted every hour.

Config (environment):
  SMLOGS_DB              path to the SQLite file
  SMLOGS_SECRET          drain signing secret; x-vercel-signature must match (HMAC-SHA1 hex)
  SMLOGS_VERIFY          value echoed in the x-vercel-verify response header
  SMLOGS_RETENTION_DAYS  default 400
  SMLOGS_PORT            default 8787 (listens on 127.0.0.1 only; Caddy terminates TLS)
"""
import hashlib, hmac, ipaddress, json, os, re, sqlite3, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

DB = os.environ.get("SMLOGS_DB", "/var/lib/smlogs/logs.db")
SECRET = os.environ.get("SMLOGS_SECRET", "").encode()
VERIFY = os.environ.get("SMLOGS_VERIFY", "")
RETENTION_DAYS = int(os.environ.get("SMLOGS_RETENTION_DAYS", "400"))
PORT = int(os.environ.get("SMLOGS_PORT", "8787"))
MAX_BODY = 20 * 1024 * 1024

ASSET = re.compile(r"^/(_next|_vercel)/|\.(png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|map|woff2?|ttf|otf|mp4|webm|pdf)$", re.I)

# (pattern, agent, kind). kind: ai-training | ai-search | ai-user | search | link-preview | seo | other-bot
AGENTS = [
    (r"GPTBot", "GPTBot", "ai-training"),
    (r"OAI-SearchBot", "OAI-SearchBot", "ai-search"),
    (r"ChatGPT-User", "ChatGPT-User", "ai-user"),
    (r"ClaudeBot", "ClaudeBot", "ai-training"),
    (r"Claude-SearchBot", "Claude-SearchBot", "ai-search"),
    (r"Claude-User", "Claude-User", "ai-user"),
    (r"anthropic-ai", "anthropic-ai", "ai-training"),
    (r"PerplexityBot", "PerplexityBot", "ai-search"),
    (r"Perplexity-User", "Perplexity-User", "ai-user"),
    (r"MistralAI-User", "MistralAI-User", "ai-user"),
    (r"DuckAssistBot", "DuckAssistBot", "ai-search"),
    (r"meta-externalagent", "meta-externalagent", "ai-training"),
    (r"meta-externalfetcher", "meta-externalfetcher", "ai-user"),
    (r"Amazonbot", "Amazonbot", "ai-training"),
    (r"Applebot", "Applebot", "search"),
    (r"Bytespider", "Bytespider", "ai-training"),
    (r"CCBot", "CCBot", "ai-training"),
    (r"cohere-ai|cohere-training", "cohere", "ai-training"),
    (r"Google-CloudVertexBot", "Google-CloudVertexBot", "ai-user"),
    (r"GoogleOther", "GoogleOther", "ai-training"),
    (r"Googlebot", "Googlebot", "search"),
    (r"bingbot", "Bingbot", "search"),
    (r"YandexBot", "YandexBot", "search"),
    (r"Baiduspider", "Baiduspider", "search"),
    (r"DuckDuckBot", "DuckDuckBot", "search"),
    (r"LinkupBot", "LinkupBot", "ai-search"),
    (r"facebookexternalhit|meta-externalads|Twitterbot|LinkedInBot|Slackbot|WhatsApp|TelegramBot|Discordbot|redditbot", "link-preview", "link-preview"),
    (r"AhrefsBot", "AhrefsBot", "seo"),
    (r"SemrushBot", "SemrushBot", "seo"),
    (r"MJ12bot", "MJ12bot", "seo"),
    (r"DotBot", "DotBot", "seo"),
    (r"bot|crawler|spider|crawl|curl/|python-requests|httpx|Go-http-client|axios|node-fetch|wget", "other", "other-bot"),
]
AGENTS = [(re.compile(p, re.I), a, k) for p, a, k in AGENTS]

SCHEMA = """
CREATE TABLE IF NOT EXISTS requests (
  ts INTEGER NOT NULL,            -- epoch milliseconds
  day TEXT NOT NULL,              -- YYYY-MM-DD (UTC)
  host TEXT, method TEXT, path TEXT, query TEXT,  -- parameter NAMES only, never values
  status INTEGER, bytes INTEGER,
  ua TEXT, agent TEXT, agent_kind TEXT,
  referer TEXT, ip_net TEXT,      -- truncated network, never the full IP
  region TEXT, cache TEXT, source TEXT,
  request_id TEXT, deployment_id TEXT,
  UNIQUE(request_id, source)
);
CREATE INDEX IF NOT EXISTS ix_day ON requests(day);
CREATE INDEX IF NOT EXISTS ix_agent ON requests(agent_kind, agent, day);
CREATE INDEX IF NOT EXISTS ix_path ON requests(path);
"""

_local = threading.local()


def db():
    c = getattr(_local, "c", None)
    if c is None:
        c = sqlite3.connect(DB, timeout=30)
        c.execute("PRAGMA journal_mode=WAL")
        c.execute("PRAGMA synchronous=NORMAL")
        _local.c = c
    return c


def truncate_ip(ip):
    try:
        a = ipaddress.ip_address((ip or "").strip())
    except ValueError:
        return None
    prefix = 24 if a.version == 4 else 48
    return str(ipaddress.ip_network(f"{a}/{prefix}", strict=False))


def classify(ua):
    for rx, agent, kind in AGENTS:
        if rx.search(ua or ""):
            return agent, kind
    return None, "human-or-unknown"


def rows_from(payload):
    entries = payload if isinstance(payload, list) else [payload]
    for e in entries:
        if not isinstance(e, dict):
            continue
        p = e.get("proxy") or {}
        raw_path = p.get("path") or e.get("path") or ""
        if not raw_path or ASSET.search(raw_path.split("?", 1)[0]):
            continue
        path, _, query = raw_path.partition("?")
        # Only the parameter names are kept, never their values: values can carry
        # ad click identifiers (gclid, msclkid...), prefilled form data or tokens.
        query = ",".join(sorted({kv.split("=", 1)[0] for kv in query.split("&") if kv})) if query else None
        ua = p.get("userAgent")
        ua = " ".join(ua) if isinstance(ua, list) else (ua or "")
        agent, kind = classify(ua)
        ts = int(p.get("timestamp") or e.get("timestamp") or time.time() * 1000)
        yield (
            ts, time.strftime("%Y-%m-%d", time.gmtime(ts / 1000)),
            p.get("host") or e.get("host"), p.get("method"), path, query or None,
            p.get("statusCode") or e.get("statusCode"), p.get("responseByteSize"),
            ua[:512], agent, kind,
            (p.get("referer") or "")[:512] or None, truncate_ip(p.get("clientIp")),
            p.get("region"), p.get("vercelCache"), e.get("source"),
            e.get("requestId") or e.get("id"), e.get("deploymentId"),
        )


def parse(body):
    text = body.decode("utf-8", "replace").strip()
    if not text:
        return []
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return [json.loads(line) for line in text.splitlines() if line.strip()]


class Handler(BaseHTTPRequestHandler):
    server_version = "smlogs"

    def _reply(self, code, msg=b""):
        self.send_response(code)
        if VERIFY:
            self.send_header("x-vercel-verify", VERIFY)
        self.send_header("content-type", "text/plain")
        self.send_header("content-length", str(len(msg)))
        self.end_headers()
        self.wfile.write(msg)

    def do_GET(self):
        self._reply(200 if self.path in ("/ingest/vercel", "/health") else 404, b"ok\n" if self.path == "/health" else b"")

    def do_POST(self):
        if self.path != "/ingest/vercel":
            return self._reply(404)
        n = int(self.headers.get("content-length") or 0)
        if n <= 0 or n > MAX_BODY:
            return self._reply(413 if n > MAX_BODY else 200)
        body = self.rfile.read(n)
        sig = self.headers.get("x-vercel-signature", "")
        if SECRET:
            want = hmac.new(SECRET, body, hashlib.sha1).hexdigest()
            if not hmac.compare_digest(want, sig):
                # Unsigned setup probe: Vercel only checks the 200 + x-vercel-verify header.
                return self._reply(200 if not sig else 403)
        try:
            rows = list(rows_from(parse(body)))
        except Exception:
            return self._reply(400)
        if rows:
            c = db()
            c.executemany("INSERT OR IGNORE INTO requests VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)", rows)
            c.commit()
        self._reply(200)

    def log_message(self, *a):  # no access log: it would contain the full client IP of the sender
        pass


def janitor():
    while True:
        try:
            cutoff = int((time.time() - RETENTION_DAYS * 86400) * 1000)
            c = sqlite3.connect(DB, timeout=30)
            c.execute("DELETE FROM requests WHERE ts < ?", (cutoff,))
            c.commit()
            c.close()
        except Exception:
            pass
        time.sleep(3600)


if __name__ == "__main__":
    c = sqlite3.connect(DB)
    c.executescript(SCHEMA)
    c.close()
    threading.Thread(target=janitor, daemon=True).start()
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
