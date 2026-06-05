import type { ReactNode } from "react";
import {
  discoverSelectContentClass,
  discoverSelectTriggerClass,
} from "@/modules/discover/components/discover-select-styles";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { cn } from "@/shared/utils";

const DISCOVER_SELECT_EMPTY_VALUE = "__discover_empty__";

export type DiscoverSelectOption = {
  readonly value: string;
  readonly label: string;
};

type DiscoverSelectFieldProps = {
  readonly value: string;
  readonly onValueChange: (value: string) => void;
  readonly options: readonly DiscoverSelectOption[];
  readonly placeholder?: string;
  readonly variant: "header" | "sidebar";
  readonly ariaLabel: string;
  readonly className?: string;
  readonly leadingIcon?: ReactNode;
  readonly allowEmpty?: boolean;
  readonly emptyLabel?: string;
};

export function DiscoverSelectField({
  value,
  onValueChange,
  options,
  placeholder = "Selecionar",
  variant,
  ariaLabel,
  className,
  leadingIcon,
  allowEmpty = false,
  emptyLabel = "Todas",
}: DiscoverSelectFieldProps) {
  const selectValue =
    value.length > 0 ? value : allowEmpty ? DISCOVER_SELECT_EMPTY_VALUE : value;

  return (
    <div className={cn("relative", className)}>
      {leadingIcon ? (
        <span className="pointer-events-none absolute left-3 top-1/2 z-10 -translate-y-1/2 text-muted-foreground">
          {leadingIcon}
        </span>
      ) : null}
      <Select
        value={selectValue}
        onValueChange={(next) => {
          if (next === DISCOVER_SELECT_EMPTY_VALUE) {
            onValueChange("");
            return;
          }
          onValueChange(next);
        }}
      >
        <SelectTrigger
          aria-label={ariaLabel}
          className={cn(
            discoverSelectTriggerClass(variant),
            leadingIcon && "pl-9",
          )}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent className={discoverSelectContentClass}>
          {allowEmpty ? (
            <SelectItem value={DISCOVER_SELECT_EMPTY_VALUE}>{emptyLabel}</SelectItem>
          ) : null}
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
