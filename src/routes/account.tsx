import { createFileRoute } from "@tanstack/react-router";
import { AccountPage } from "@/components/desk/screens";

export const Route = createFileRoute("/account")({
  component: AccountPage,
});
