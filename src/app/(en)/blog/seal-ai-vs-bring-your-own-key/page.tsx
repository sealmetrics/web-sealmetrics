import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

const redirectMetadata = buildRedirectMetadata("/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Article retired: seal ai vs bring your own key" } };

export default function Page() {
  return <RedirectStub to="/ai-analytics/" />;
}
