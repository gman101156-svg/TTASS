import { createFileRoute } from "@tanstack/react-router";
import { PlanDetailPage } from "@/components/desk/screens";

export const Route = createFileRoute("/investments/$id")({
  component: function PlanRoute() {
    const { id } = Route.useParams();
    return <PlanDetailPage id={id} />;
  },
});
