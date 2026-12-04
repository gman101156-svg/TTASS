import { createFileRoute } from "@tanstack/react-router";
import { GiveawaysPage } from "@/components/desk/screens";

export const Route = createFileRoute("/giveaways")({
  component: GiveawaysPage,
});
