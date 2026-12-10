import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

const redirectMetadata = buildRedirectMetadata("/es/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Artículo retirado: our ai got it wrong in production" } };

export default function Page() {
  return <RedirectStub to="/es/ai-analytics/" />;
}
