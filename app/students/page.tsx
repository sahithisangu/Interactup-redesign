
import AudiencePage from "@/components/audiences/AudiencePage";
import { audiencePages } from "@/data/audiences";

export const metadata = {
  title: "For Students | InteractUp",
  description:
    "Explore communication, leadership and career opportunities for students.",
};

export default function StudentsPage() {
  return <AudiencePage data={audiencePages.students} />;
}
