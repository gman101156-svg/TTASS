import { createFileRoute } from "@tanstack/react-router";
import { WalletPage } from "@/components/desk/screens";

export const Route = createFileRoute("/wallet")({
  component: WalletPage,
});
