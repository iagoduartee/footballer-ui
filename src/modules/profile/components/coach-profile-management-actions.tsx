import { Link } from "react-router-dom";
import { ClipboardList, Send, Users } from "lucide-react";
import { APP_ROUTE_PATHS } from "@/core/auth/role-config";
import { Button } from "@/shared/components/ui/button";

export function CoachProfileManagementActions() {
  return (
    <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
      <Button type="button" size="sm" variant="outline" asChild>
        <Link to={APP_ROUTE_PATHS.team}>
          <Users className="mr-2 h-4 w-4" aria-hidden />
          Gerenciar elenco
        </Link>
      </Button>
      <Button type="button" size="sm" variant="outline" asChild>
        <Link to={APP_ROUTE_PATHS.invitations}>
          <Send className="mr-2 h-4 w-4" aria-hidden />
          Convites
        </Link>
      </Button>
      <Button type="button" size="sm" variant="outline" asChild>
        <Link to={APP_ROUTE_PATHS.evaluations}>
          <ClipboardList className="mr-2 h-4 w-4" aria-hidden />
          Avaliações
        </Link>
      </Button>
    </div>
  );
}
