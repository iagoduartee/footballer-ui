import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { Label } from "@/shared/components/ui/label";

export type EditableTeamInfo = {
  name: string;
  city: string;
  state: string;
  description: string;
};

type EditTeamDialogProps = {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly initial: EditableTeamInfo;
  readonly onSave: (data: EditableTeamInfo) => void;
};

export function EditTeamDialog({ open, onOpenChange, initial, onSave }: EditTeamDialogProps) {
  const [data, setData] = useState<EditableTeamInfo>(initial);

  useEffect(() => {
    if (open) setData(initial);
  }, [open, initial]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-display">
            <Pencil className="h-4 w-4 text-primary" aria-hidden />
            Editar informações do time
          </DialogTitle>
          <DialogDescription>Atualize os dados básicos do seu clube.</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-2">
          <div>
            <Label htmlFor="team-name" className="mb-1.5 block text-xs">
              Nome do time
            </Label>
            <Input
              id="team-name"
              value={data.name}
              onChange={(event) => setData({ ...data, name: event.target.value })}
              placeholder="Ex.: Atlético Vitória FC"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="team-city" className="mb-1.5 block text-xs">
                Cidade
              </Label>
              <Input
                id="team-city"
                value={data.city}
                onChange={(event) => setData({ ...data, city: event.target.value })}
                placeholder="Ex.: São Paulo"
              />
            </div>
            <div>
              <Label htmlFor="team-state" className="mb-1.5 block text-xs">
                Estado
              </Label>
              <Input
                id="team-state"
                value={data.state}
                onChange={(event) => setData({ ...data, state: event.target.value })}
                placeholder="Ex.: SP"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="team-desc" className="mb-1.5 block text-xs">
              Descrição
            </Label>
            <Textarea
              id="team-desc"
              value={data.description}
              onChange={(event) => setData({ ...data, description: event.target.value })}
              className="min-h-[90px] resize-none"
              placeholder="Breve descrição do clube..."
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            onClick={() => {
              onSave(data);
              onOpenChange(false);
            }}
            disabled={!data.name.trim()}
          >
            Salvar alterações
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
