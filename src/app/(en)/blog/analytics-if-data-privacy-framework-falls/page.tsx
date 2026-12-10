import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

const redirectMetadata = buildRedirectMetadata("/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Article retired: analytics if data privacy framework falls" } };

export default function Page() {
  return <RedirectStub to="/ai-analytics/" />;
}
