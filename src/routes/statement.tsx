import { createFileRoute } from "@tanstack/react-router";
import { StatementPage } from "@/components/desk/screens";

export const Route = createFileRoute("/statement")({
  component: StatementPage,
});
