import { createFileRoute } from "@tanstack/react-router";
import { VipPage } from "@/components/desk/screens";

export const Route = createFileRoute("/vip")({
  component: VipPage,
});
