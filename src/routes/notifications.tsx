import { createFileRoute } from "@tanstack/react-router";
import { NotificationsPage } from "@/components/desk/screens";

export const Route = createFileRoute("/notifications")({
  component: NotificationsPage,
});
