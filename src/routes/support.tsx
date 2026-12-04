import { createFileRoute } from "@tanstack/react-router";
import { SupportPage } from "@/components/desk/screens";

export const Route = createFileRoute("/support")({
  component: SupportPage,
});
