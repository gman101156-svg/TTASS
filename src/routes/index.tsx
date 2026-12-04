import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/desk/dashboard";

export const Route = createFileRoute("/")({
  component: Dashboard,
});
