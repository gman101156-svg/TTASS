import { createFileRoute } from "@tanstack/react-router";
import { VerifyPage } from "@/components/desk/screens";

export const Route = createFileRoute("/verify")({
  component: VerifyPage,
});
