import { Portal } from "@ark-ui/react";
import {
  PopoverContent,
  PopoverPositioner,
  PopoverRoot,
  PopoverTrigger,
} from "@omnidotdev/thornberry/popover";
import { Check, ListFilter } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import cn from "@/lib/utils";

/**
 * A filter a table column offers from its header: pick one of its values, or
 * (`kind: "text"`) type text the column must contain
 */
export type ColumnFilterConfig =
  | {
      kind?: "options";
      /** Column name, for labels ("Filter by Company") */
      label: string;
      options: { value: string; label: string; count?: number }[];
      /** The chosen value, or "" for no filter */
      value: string;
      onChange: (value: string) => void;
    }
  | {
      kind: "text";
      label: string;
      /** The text the column must contain, or "" for no filter */
      value: string;
      onChange: (value: string) => void;
    };

/** Options rendered at once; search narrows longer lists */
const MAX_VISIBLE = 100;

/** Funnel button in a column header that opens the column's filter */
const ColumnFilter = (config: ColumnFilterConfig) =>
  config.kind === "text" ? (
    <TextColumnFilter {...config} />
  ) : (
    <OptionsColumnFilter {...config} />
  );

const triggerClass = (active: boolean) =>
  cn(
    "inline-flex size-6 items-center justify-center rounded-full transition-colors hover:bg-accent hover:text-foreground",
    active ? "bg-primary/10 text-primary-600 dark:text-primary-300" : "",
  );

/** Typing pause before a text filter applies */
const TEXT_DEBOUNCE_MS = 250;

/** "Contains" filter: the column keeps rows whose value includes the text */
const TextColumnFilter = ({
  label,
  value,
  onChange,
}: Extract<ColumnFilterConfig, { kind: "text" }>) => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const reported = useRef(value);
  const report = useRef(onChange);
  report.current = onChange;

  // Follow outside changes (clearing filters, opening a saved view)
  useEffect(() => {
    if (value === reported.current) return;
    reported.current = value;
    setText(value);
  }, [value]);

  useEffect(() => {
    if (text.trim() === reported.current) return;
    const timer = setTimeout(() => {
      reported.current = text.trim();
      report.current(text.trim());
    }, TEXT_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <PopoverRoot
      open={open}
      onOpenChange={(details) => setOpen(details.open)}
      positioning={{ placement: "bottom-start", gutter: 6 }}
      // Opening the filter puts the cursor in its text box
      initialFocusEl={() => inputRef.current}
      lazyMount
      unmountOnExit
    >
      <PopoverTrigger
        aria-label={`Filter by ${label}`}
        className={triggerClass(!!value)}
      >
        <ListFilter className="size-3.5" />
      </PopoverTrigger>
      <Portal>
        <PopoverPositioner>
          <PopoverContent className="w-[min(16rem,calc(100vw-2rem))] rounded-2xl bg-card p-2 shadow-raised">
            <input
              type="search"
              aria-label={`${label} contains`}
              placeholder={`${label} contains`}
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") setOpen(false);
              }}
              className="h-8 w-full rounded-full border border-input bg-card px-3 text-base focus-visible:border-ring focus-visible:outline-none md:text-sm"
            />
            {value && (
              <button
                type="button"
                onClick={() => {
                  setText("");
                  reported.current = "";
                  onChange("");
                  setOpen(false);
                }}
                className="mt-1.5 w-full rounded-lg px-2.5 py-1.5 text-left text-sm hover:bg-accent"
              >
                Clear filter
              </button>
            )}
          </PopoverContent>
        </PopoverPositioner>
      </Portal>
    </PopoverRoot>
  );
};

/** Pick one of the column's values. Long option lists get a search box */
const OptionsColumnFilter = ({
  label,
  options,
  value,
  onChange,
}: Extract<ColumnFilterConfig, { options: unknown }>) => {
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
        className={triggerClass(active)}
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
