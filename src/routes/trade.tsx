import { createFileRoute } from "@tanstack/react-router";
import { TradePage } from "@/components/desk/screens";

export const Route = createFileRoute("/trade")({
  component: TradePage,
});
