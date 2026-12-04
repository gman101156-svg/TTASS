import { createFileRoute } from "@tanstack/react-router";
import { CarDetailPage } from "@/components/desk/screens";

export const Route = createFileRoute("/cars/$slug")({
  component: function CarRoute() {
    const { slug } = Route.useParams();
    return <CarDetailPage slug={slug} />;
  },
});
