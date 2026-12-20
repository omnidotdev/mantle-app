import { OptionsCombobox } from "@omnidotdev/thornberry/combobox";
import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  filterTimeZones,
  timeZoneLabel,
  timeZoneOptions,
} from "@/features/settings/timeZones";
import { localTimeZone } from "@/lib/util/dateKey";

interface TimeZoneSelectProps {
  /** The saved IANA time zone; null when not set (UTC) */
  value: string | null;
  onValueChange: (value: string | null) => void;
  disabled?: boolean;
}

/**
 * Searchable list of IANA time zones for the workspace, with the browser's
 * own zone first and offered in one click while none is set
 */
const TimeZoneSelect = ({
  value,
  onValueChange,
  disabled,
}: TimeZoneSelectProps) => {
  // Read in the browser only, so the server render never guesses a zone
  const [browserTimeZone, setBrowserTimeZone] = useState<string | null>(null);
  useEffect(() => setBrowserTimeZone(localTimeZone() || null), []);

  const options = useMemo(
    () => timeZoneOptions({ browserTimeZone, savedTimeZone: value }),
    [browserTimeZone, value],
  );

  const selectedLabel = value ? timeZoneLabel(value) : "";
  const [inputValue, setInputValue] = useState(selectedLabel);
  useEffect(() => setInputValue(selectedLabel), [selectedLabel]);

  // The chosen zone's own name in the input lists every zone, not just it
  const items = filterTimeZones(
    options,
    inputValue === selectedLabel ? "" : inputValue,
  );

  return (
    <div className="space-y-1.5">
      <OptionsCombobox
        label="Time zone"
        items={items}
        value={value ? [value] : []}
        onValueChange={(next) => onValueChange(next[0] ?? null)}
        inputValue={inputValue}
        onInputValueChange={setInputValue}
        placeholder="Not set (UTC)"
        emptyLabel="No time zone matches"
        disabled={disabled}
      />
      <p className="text-xs text-muted-foreground">
        Dates like signed and paid days are recorded in this time zone.
      </p>
      {!value && browserTimeZone && !disabled && (
        <Button
          type="button"
          variant="link"
          size="sm"
          className="h-auto px-0"
          onClick={() => onValueChange(browserTimeZone)}
        >
          Use {timeZoneLabel(browserTimeZone)}
        </Button>
      )}
    </div>
  );
};

export default TimeZoneSelect;
