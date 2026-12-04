import { createFileRoute } from "@tanstack/react-router";
import { BotsPage } from "@/components/desk/screens";

export const Route = createFileRoute("/bots")({
  component: BotsPage,
});
