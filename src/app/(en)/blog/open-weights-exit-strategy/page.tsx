import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

const redirectMetadata = buildRedirectMetadata("/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Article retired: open weights exit strategy" } };

export default function Page() {
  return <RedirectStub to="/ai-analytics/" />;
}
