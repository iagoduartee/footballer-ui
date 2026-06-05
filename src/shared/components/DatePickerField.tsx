import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Calendar } from "@/shared/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/components/ui/popover";
import { cn } from "@/shared/utils";

type DatePickerFieldProps = {
  readonly label: string;
  readonly value: Date | undefined;
  readonly onChange: (date: Date | undefined) => void;
  readonly disabled?: boolean;
  readonly disableDate?: (date: Date) => boolean;
  readonly placeholder?: string;
};

export function DatePickerField({
  label,
  value,
  onChange,
  disabled = false,
  disableDate,
  placeholder = "Selecione a data",
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <Popover open={open} onOpenChange={setOpen} modal={false}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-between font-normal",
              !value && "text-muted-foreground",
            )}
          >
            {value ? value.toLocaleDateString("pt-BR") : placeholder}
            <CalendarIcon className="h-4 w-4 text-muted-foreground" aria-hidden />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="z-[60] w-auto p-0"
          align="start"
          side="bottom"
          sticky="always"
          avoidCollisions={false}
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            disabled={disableDate}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
