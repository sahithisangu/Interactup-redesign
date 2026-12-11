import { ApplicationPortal as JoinApplicationPortal } from "@/components/features/JoinApplicationPortal";

export const metadata = {
  title: "Join InteractUp",
  description:
    "Explore official InteractUp community and application destinations.",
};

export default function JoinPage() {
  return (
    <main id="main-content">
      <JoinApplicationPortal />
    </main>
  );
}