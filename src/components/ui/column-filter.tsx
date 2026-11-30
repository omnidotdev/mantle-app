import { Portal } from "@ark-ui/react";
import {
  PopoverContent,
  PopoverPositioner,
  PopoverRoot,
  PopoverTrigger,
} from "@omnidotdev/thornberry/popover";
import { Check, ListFilter } from "lucide-react";
import { useMemo, useState } from "react";

import cn from "@/lib/utils";

/** A filter a table column offers from its header: pick one of its values */
export interface ColumnFilterConfig {
  /** Column name, for labels ("Filter by Company") */
  label: string;
  options: { value: string; label: string; count?: number }[];
  /** The chosen value, or "" for no filter */
  value: string;
  onChange: (value: string) => void;
}

/** Options rendered at once; search narrows longer lists */
const MAX_VISIBLE = 100;

/**
 * Funnel button in a column header that narrows the list to one of the
 * column's values. Long option lists get a search box
 */
const ColumnFilter = ({
  label,
  options,
  value,
  onChange,
}: ColumnFilterConfig) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matches = term
      ? options.filter((o) => o.label.toLowerCase().includes(term))
      : options;
    return matches.slice(0, MAX_VISIBLE);
  }, [options, query]);

  const pick = (next: string) => {
    onChange(next);
    setOpen(false);
    setQuery("");
  };

  const active = !!value;

  return (
    <PopoverRoot
      open={open}
      onOpenChange={(details) => setOpen(details.open)}
      positioning={{ placement: "bottom-start", gutter: 6 }}
      lazyMount
      unmountOnExit
    >
      <PopoverTrigger
        aria-label={`Filter by ${label}`}
        className={cn(
          "inline-flex size-6 items-center justify-center rounded-full transition-colors hover:bg-accent hover:text-foreground",
          active ? "bg-primary/10 text-primary-600 dark:text-primary-300" : "",
        )}
      >
        <ListFilter className="size-3.5" />
      </PopoverTrigger>
      <Portal>
        <PopoverPositioner>
          <PopoverContent className="w-[min(18rem,calc(100vw-2rem))] rounded-2xl bg-card p-2 shadow-raised">
            {options.length > 8 && (
              <input
                type="search"
                aria-label={`Search ${label.toLowerCase()}`}
                placeholder={`Search ${label.toLowerCase()}`}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="mb-1.5 h-8 w-full rounded-full border border-input bg-card px-3 text-base focus-visible:border-ring focus-visible:outline-none md:text-sm"
              />
            )}
            <ul className="max-h-72 overflow-y-auto" aria-label={label}>
              <li>
                <OptionButton
                  label={`Any ${label.toLowerCase()}`}
                  selected={!active}
                  onClick={() => pick("")}
                />
              </li>
              {visible.map((option) => (
                <li key={option.value}>
                  <OptionButton
                    label={option.label}
                    count={option.count}
                    selected={option.value === value}
                    onClick={() => pick(option.value)}
                  />
                </li>
              ))}
              {visible.length === 0 && (
                <li className="px-2.5 py-2 text-xs text-muted-foreground">
                  No matches
                </li>
              )}
            </ul>
          </PopoverContent>
        </PopoverPositioner>
      </Portal>
    </PopoverRoot>
  );
};

const OptionButton = ({
  label,
  count,
  selected,
  onClick,
}: {
  label: string;
  count?: number;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-accent"
  >
    <Check
      className={cn(
        "size-3.5 shrink-0",
        selected ? "opacity-100" : "opacity-0",
      )}
    />
    <span className="min-w-0 flex-1 truncate">{label}</span>
    {count !== undefined && (
      <span className="tabular text-xs text-muted-foreground">{count}</span>
    )}
  </button>
);

export default ColumnFilter;
