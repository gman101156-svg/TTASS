import { createFileRoute } from "@tanstack/react-router";
import { CarsPage } from "@/components/desk/screens";

export const Route = createFileRoute("/cars")({
  component: CarsPage,
});
