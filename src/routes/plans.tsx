import { createFileRoute } from "@tanstack/react-router";
import { PlansPage } from "@/components/desk/screens";

export const Route = createFileRoute("/plans")({
  component: PlansPage,
});
