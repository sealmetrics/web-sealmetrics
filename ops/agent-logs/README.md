# Registro de peticiones de sealmetrics.com

Recibe los logs de Vercel de la web y guarda las peticiones de páginas para ver cómo leen el sitio los buscadores y los asistentes de IA. Es la línea base para comparar antes y después del rediseño. Lo que guarda y durante cuánto tiempo está publicado en la política de privacidad (apartado 2); cualquier cambio aquí tiene que reflejarse allí.

## Cómo funciona

```
Vercel (drain "sealmetrics-web-agent-logs", producción, fuentes static + redirect)
   │  POST firmado (x-vercel-signature, HMAC-SHA1)
   ▼
logs.sealmetrics.net  → Caddy (HTTPS, solo /ingest/vercel y /health; el resto, 404)
   ▼
receiver.py en 127.0.0.1:8787 (usuario smlogs-recv, sin privilegios)
   ▼
SQLite en /var/lib/smlogs/logs.db
```

- **Servidor:** Hetzner Cloud `sm-logs` (CPX02, Helsinki), proyecto `sealmetrics-logs`, con backups activados. El dominio es `sealmetrics.net` y no `sealmetrics.com` a propósito: un subdominio de `.com` podría crear cookies para la app en `my.sealmetrics.com`.
- **Firma:** el receptor rechaza con 403 cualquier envío firmado con otra clave. La clave vive solo en `/etc/smlogs/env` (modo 600) y en el drain de Vercel; no está en el repo.
- **Privacidad:**
  - La IP se acorta al llegar (IPv4 /24, IPv6 /48) y la completa nunca se escribe.
  - De la URL solo se guardan los nombres de los parámetros, no sus valores.
  - Se descartan imágenes, JS, CSS y fuentes.
  - No hay log de acceso ni en Caddy ni en el receptor.
  - Lo de más de 400 días se borra cada hora.
- **Clasificación:** cada petición lleva `agent` y `agent_kind` (`ai-training`, `ai-search`, `ai-user`, `search`, `link-preview`, `seo`, `other-bot`, `human-or-unknown`) según el user agent. El user agent original se guarda, así que se puede reclasificar. Un user agent se falsifica fácil: para afirmar que una visita es de OpenAI o Anthropic, cruza `ip_net` con los rangos que publica cada proveedor.

## Consultar

```sh
ssh smlogs@5.222.40.209
smlogs-report 7        # últimos 7 días: tipos de agente, agentes de IA, URLs leídas, llms.txt/.md, errores
sudo sqlite3 -header -column /var/lib/smlogs/logs.db "select ..."
```

Las peticiones desde `78.46.137.0/24` vienen de un servidor propio que rastrea la web. Exclúyelas al analizar bots externos.

## Reconstruir el servidor

1. **Crear el servidor** en Hetzner Cloud: Ubuntu, el tipo compartido más pequeño, en la UE, con backups. Firewall de entrada solo en 22, 80 y 443, y la clave SSH.
2. **Apuntar el DNS:** registro A `logs` en `sealmetrics.net` hacia la IP nueva.
3. **Como root**, crear el usuario `smlogs` con sudo y copiarle `authorized_keys`. Después instalar `sshd-hardening.conf` en `/etc/ssh/sshd_config.d/10-hardening.conf` y recargar ssh, comprobando antes que `smlogs` entra.
4. **Paquetes:** `apt install unattended-upgrades sqlite3` y Caddy desde su repositorio oficial.
5. **Usuario y rutas del receptor:**
   - `useradd --system --no-create-home --shell /usr/sbin/nologin smlogs-recv`
   - `install -d -m 750 -o smlogs-recv -g smlogs-recv /var/lib/smlogs`
   - `receiver.py` en `/opt/smlogs/`.
6. **Configuración:** `/etc/smlogs/env`, en modo 600:
   ```
   SMLOGS_DB=/var/lib/smlogs/logs.db
   SMLOGS_SECRET=<openssl rand -hex 32>
   SMLOGS_VERIFY=
   SMLOGS_RETENTION_DAYS=400
   SMLOGS_PORT=8787
   ```
7. **Servicios:** `smlogs.service` en `/etc/systemd/system/` y `Caddyfile` en `/etc/caddy/`. Después `systemctl enable --now smlogs` y `systemctl reload caddy`.
8. **Script de informes:** `smlogs-report` en `/usr/local/bin/`.
9. **El drain:** crearlo o actualizarlo pasando la clave por stdin, para que no quede en el historial:
   ```sh
   ssh smlogs@HOST 'sudo grep ^SMLOGS_SECRET= /etc/smlogs/env | cut -d= -f2' | \
     vercel drains create --scope sealmetrics --name sealmetrics-web-agent-logs --type logs \
       --url https://logs.sealmetrics.net/ingest/vercel --project sealmetrics-web \
       --environment production --source static --source redirect --encoding json --secret -
   ```
   Los drains no funcionan en la prueba de Pro: el equipo tiene que estar en Pro de pago.
