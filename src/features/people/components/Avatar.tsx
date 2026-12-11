import cn from "@/lib/utils";

/**
 * Soft fills an avatar picks from by its name, so the same person or company
 * always gets the same color and neighbors in a list differ
 */
const AVATAR_TONES = [
  "bg-info/14 text-info",
  "bg-viewed/14 text-viewed",
  "bg-warning/16 text-warning",
  "bg-success/14 text-success",
  "bg-primary/12 text-primary-600 dark:text-primary-300",
  "bg-secondary/14 text-secondary-700 dark:text-secondary-300",
];

const SIZES = {
  xs: "size-6 text-[0.625rem]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-16 text-xl",
} as const;

/** Small stable hash of a string, for picking a tone */
const hash = (value: string) => {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
};

/** One or two letters for a name ("Noah Raman" reads "NR", "Oriel Books" reads "OB") */
export const initials = (name: string): string => {
  const words = name
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const letters =
    words.length >= 2
      ? `${words[0]?.[0] ?? ""}${words[words.length - 1]?.[0] ?? ""}`
      : (words[0]?.slice(0, 2) ?? "");
  return letters.toUpperCase() || "?";
};

/** The tone an avatar uses for a name */
export const avatarTone = (name: string): string =>
  AVATAR_TONES[hash(name) % AVATAR_TONES.length] ?? AVATAR_TONES[0] ?? "";

interface AvatarProps {
  name: string;
  /** A photo or logo; falls back to initials */
  src?: string | null;
  size?: keyof typeof SIZES;
  /** People are round, companies are rounded squares */
  shape?: "person" | "company";
  className?: string;
}

/** A person's photo or initials, or a company's monogram, in a stable color */
const Avatar = ({
  name,
  src,
  size = "sm",
  shape = "person",
  className,
}: AvatarProps) => (
  <span
    aria-hidden
    className={cn(
      "inline-flex shrink-0 items-center justify-center overflow-hidden font-semibold tracking-tight select-none",
      shape === "person" ? "rounded-full" : "rounded-[28%]",
      SIZES[size],
      !src && avatarTone(name),
      className,
    )}
  >
    {src ? (
      <img src={src} alt="" className="size-full object-cover" />
    ) : (
      initials(name)
    )}
  </span>
);

export default Avatar;
