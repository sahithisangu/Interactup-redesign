
import AudiencePage from "@/components/audiences/AudiencePage";
import { audiencePages } from "@/data/audiences";

export const metadata = {
  title: "Immersion | InteractUp",
  description:
    "Explore the wider InteractUp community and immersion opportunities.",
};

export default function ImmersionPage() {
  return <AudiencePage data={audiencePages.immersion} />;
}
