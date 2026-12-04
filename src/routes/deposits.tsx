import { createFileRoute } from "@tanstack/react-router";
import { DepositsPage } from "@/components/desk/screens";

export const Route = createFileRoute("/deposits")({
  component: DepositsPage,
});
