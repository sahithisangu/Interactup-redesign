
import AudiencePage from "@/components/audiences/AudiencePage";
import { audiencePages } from "@/data/audiences";

export const metadata = {
  title: "For Builders | InteractUp",
  description:
    "Explore builder communities, ideas and startup initiatives.",
};

export default function BuildersPage() {
  return <AudiencePage data={audiencePages.builders} />;
}
