import { createFileRoute } from "@tanstack/react-router";
import { InvestmentsPage } from "@/components/desk/screens";

export const Route = createFileRoute("/investments")({
  component: InvestmentsPage,
});
