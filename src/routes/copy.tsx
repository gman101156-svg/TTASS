import { createFileRoute } from "@tanstack/react-router";
import { CopyPage } from "@/components/desk/screens";

export const Route = createFileRoute("/copy")({
  component: CopyPage,
});
