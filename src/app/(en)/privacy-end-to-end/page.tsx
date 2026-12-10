import { buildRedirectMetadata, RedirectStub } from "@/components/ui/Redirect";

export const metadata = buildRedirectMetadata("/security/");

export default function Page() { return <RedirectStub to="/security/" />; }
