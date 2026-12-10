import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";
const redirectMetadata = buildRedirectMetadata("/ai-analytics/");
export const metadata = { ...redirectMetadata, twitter: { ...redirectMetadata.twitter, title: "Article retired: self service analytics for marketing team" } };
export default function Page() { return <RedirectStub to="/ai-analytics/" />; }
