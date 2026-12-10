import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

const redirectMetadata = buildRedirectMetadata("/es/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Artículo retirado: audit your analytics ai privacy" } };

export default function Page() {
  return <RedirectStub to="/es/ai-analytics/" />;
}
