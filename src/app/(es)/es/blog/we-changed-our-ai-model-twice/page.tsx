import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

const redirectMetadata = buildRedirectMetadata("/es/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Artículo retirado: we changed our ai model twice" } };

export default function Page() {
  return <RedirectStub to="/es/ai-analytics/" />;
}
