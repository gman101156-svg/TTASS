import { createFileRoute } from "@tanstack/react-router";
import { WithdrawalsPage } from "@/components/desk/screens";

export const Route = createFileRoute("/withdrawals")({
  component: WithdrawalsPage,
});
