/**
 * One tag palette for every people surface (tag chips, the network graph, and
 * its legend). Each tone maps to a semantic theme token, so chips and graph
 * nodes stay readable in light and dark mode
 */
type TagTone =
  | "info"
  | "viewed"
  | "warning"
  | "success"
  | "brand"
  | "secondary"
  | "neutral";

const TAG_TONES: Record<string, TagTone> = {
  employee: "info",
  client: "viewed",
  prospect: "warning",
  active: "success",
  inactive: "neutral",
  contractor: "brand",
  leadership: "secondary",
  engineering: "info",
  design: "secondary",
  research: "success",
};

/** Soft chip fill with readable text in both themes */
const TONE_CHIP_CLASSES: Record<TagTone, string> = {
  info: "bg-info/12 text-info",
  viewed: "bg-viewed/12 text-viewed",
  warning: "bg-warning/14 text-warning",
  success: "bg-success/12 text-success",
  brand: "bg-primary/10 text-primary-600 dark:text-primary-300",
  secondary: "bg-secondary/12 text-secondary-700 dark:text-secondary-300",
  neutral: "bg-foreground/6 text-muted-foreground",
};

/** CSS variable holding each tone's solid color (read at runtime for canvas drawing) */
const TONE_CSS_VARS: Record<TagTone, string> = {
  info: "--info",
  viewed: "--viewed",
  warning: "--warning",
  success: "--success",
  brand: "--primary",
  secondary: "--secondary",
  neutral: "--muted-foreground",
};

/** Tones a tag without a set color picks from by its name, so every tag gets a stable color */
const HASHED_TONES: TagTone[] = [
  "info",
  "viewed",
  "warning",
  "success",
  "brand",
  "secondary",
];

const hashTone = (tag: string): TagTone => {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) | 0;
  return HASHED_TONES[Math.abs(h) % HASHED_TONES.length] ?? "neutral";
};

const getTagTone = (tag: string): TagTone => TAG_TONES[tag] ?? hashTone(tag);

/** Tone of a person's first tag, used to color their graph node */
const getPeopleTone = (tags: string[] | null): TagTone => {
  const [first] = tags ?? [];
  return first ? getTagTone(first) : "neutral";
};

const getTagChipClass = (tag: string) => TONE_CHIP_CLASSES[getTagTone(tag)];

/** Tones custom field options cycle through, so neighboring choices differ */
const OPTION_TONES: TagTone[] = [
  "info",
  "warning",
  "success",
  "viewed",
  "brand",
  "secondary",
];

/** Chip class for a select field's option, by its position in the field */
const getOptionChipClass = (index: number) =>
  TONE_CHIP_CLASSES[OPTION_TONES[index % OPTION_TONES.length] ?? "neutral"];

export type { TagTone };
export {
  TONE_CSS_VARS,
  getOptionChipClass,
  getPeopleTone,
  getTagChipClass,
  getTagTone,
};
