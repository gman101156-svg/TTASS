import { createFileRoute } from "@tanstack/react-router";
import { ReferPage } from "@/components/desk/screens";

export const Route = createFileRoute("/refer")({
  component: ReferPage,
});
