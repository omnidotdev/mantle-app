import Avatar from "./Avatar";

import type { ReactNode } from "react";

interface RecordHeaderProps {
  name: string;
  avatarUrl?: string | null;
  shape: "person" | "company";
  /** Back link above the name */
  back?: ReactNode;
  /** One line under the name: a role at a company, an industry and city */
  subtitle?: ReactNode;
  /** Chips under the subtitle (tags, an internal badge) */
  chips?: ReactNode;
  /** Buttons on the right */
  actions?: ReactNode;
}

/**
 * The top of a contact or company page: who this is at a glance, with the
 * actions you take from here. Actions drop under the name on phones
 */
const RecordHeader = ({
  name,
  avatarUrl,
  shape,
  back,
  subtitle,
  chips,
  actions,
}: RecordHeaderProps) => (
  <header className="mb-6 print:hidden">
    {back && <div className="mb-4">{back}</div>}
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Avatar name={name} src={avatarUrl} size="lg" shape={shape} />
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold tracking-tight md:text-[1.75rem] md:leading-9">
            {name}
          </h1>
          {subtitle && (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
          {chips && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {chips}
            </div>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
          {actions}
        </div>
      )}
    </div>
  </header>
);

export default RecordHeader;
