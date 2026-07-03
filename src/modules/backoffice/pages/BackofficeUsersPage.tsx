import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { BackofficeLoadingState } from "@/modules/backoffice/components/BackofficeLoadingState";
import { BackofficePagination } from "@/modules/backoffice/components/BackofficePagination";
import { useAdminUsersQuery } from "@/modules/backoffice/queries/useAdminUsersQuery";
import { getDefaultRoleLabel } from "@/modules/backoffice/utils/admin-labels";
import { FeedbackBox } from "@/shared/components/FeedbackBox";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";
import { formatMatchDate } from "@/shared/utils";

const PAGE_SIZE = 20;

export function BackofficeUsersPage() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState<string | undefined>(undefined);

  const { data, isLoading, error } = useAdminUsersQuery({
    page,
    limit: PAGE_SIZE,
    q: searchQuery,
  });

  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  const handleSearch = () => {
    const trimmed = searchInput.trim();
    setSearchQuery(trimmed || undefined);
  };

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">Plataforma</p>
        <h1 className="font-display text-3xl font-bold">Usuários</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Lista de contas cadastradas na plataforma.
        </p>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[240px] flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                handleSearch();
              }
            }}
            placeholder="Buscar por nome, e-mail ou usuário"
            className="pl-9"
          />
        </div>
        <Button type="button" onClick={handleSearch}>
          Buscar
        </Button>
      </div>

      {isLoading && <BackofficeLoadingState />}
      {error && (
        <FeedbackBox
          variant="error"
          title="Não foi possível carregar os usuários"
          description={error instanceof Error ? error.message : String(error)}
        />
      )}

      {data && (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          {data.items.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              Nenhum usuário encontrado.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>E-mail</TableHead>
                  <TableHead>Usuário</TableHead>
                  <TableHead>Papel</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead className="text-right">Ação</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.items.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {user.name}
                        {user.isBanned && (
                          <span className="rounded-full border border-destructive/30 bg-destructive/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-destructive">
                            Desativado
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.username ? `@${user.username}` : "—"}</TableCell>
                    <TableCell>{getDefaultRoleLabel(user.defaultRole)}</TableCell>
                    <TableCell>
                      {user.createdAt ? formatMatchDate(user.createdAt) : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link
                        to={`/backoffice/usuarios/${user.id}`}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Ver detalhe
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          <BackofficePagination
            page={data.page}
            limit={data.limit}
            total={data.total}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
