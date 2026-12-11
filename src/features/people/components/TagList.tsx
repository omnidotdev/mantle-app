import { Plus, X } from "lucide-react";
import { useId, useState } from "react";

import { COMMON_TAGS } from "@/features/people/types";
import TagChip from "./TagChip";

interface TagListProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  /** Tags this workspace already uses, most used first; starter tags show when empty */
  suggestions?: string[];
}

/** Suggested tags to show at once */
const MAX_SUGGESTIONS = 12;

/**
 * A tag field: chosen tags sit inside the box with a text input after them
 * (Enter or comma adds, Backspace on an empty input removes the last), and
 * the workspace's own tags are one click away underneath
 */
const TagList = ({ tags, onChange, suggestions = [] }: TagListProps) => {
  const [input, setInput] = useState("");
  const inputId = useId();

  const addTag = (tag: string) => {
    const normalized = tag.trim().toLowerCase();
    if (!normalized || tags.includes(normalized)) return;
    onChange([...tags, normalized]);
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input);
      setInput("");
    } else if (e.key === "Backspace" && !input && tags.length > 0) {
      removeTag(tags[tags.length - 1] as string);
    }
  };

  const pool = suggestions.length > 0 ? suggestions : [...COMMON_TAGS];
  const typed = input.trim().toLowerCase();
  const offered = pool
    .filter((tag) => !tags.includes(tag) && (!typed || tag.includes(typed)))
    .slice(0, MAX_SUGGESTIONS);

  return (
    <div className="space-y-3">
      <div
        className="flex min-h-10 flex-wrap items-center gap-1.5 rounded-xl border border-input bg-card px-2.5 py-1.5 shadow-xs transition-shadow focus-within:ring-2 focus-within:ring-ring"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            document.getElementById(inputId)?.focus();
          }
        }}
      >
        {tags.map((tag) => (
          <TagChip key={tag} tag={tag}>
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="-mr-1 rounded-full p-0.5 opacity-70 hover:opacity-100"
              aria-label={`Remove ${tag} tag`}
            >
              <X size={12} />
            </button>
          </TagChip>
        ))}
        <input
          id={inputId}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => {
            if (input.trim()) {
              addTag(input);
              setInput("");
            }
          }}
          placeholder={tags.length ? "Add a tag" : "Type a tag and press Enter"}
          aria-label="Add a tag"
          className="h-7 min-w-32 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      {offered.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs text-muted-foreground">
            {suggestions.length > 0 ? "Your tags" : "Suggestions"}
          </span>
          {offered.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                addTag(tag);
                setInput("");
              }}
              className="inline-flex h-7 items-center gap-1 rounded-full border border-dashed border-input px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-solid hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <Plus className="size-3" aria-hidden />
              {tag}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagList;
