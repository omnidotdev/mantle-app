import { heraldUrl } from "@/features/herald/heraldLinks";
import { useWorkspaceSlug } from "@/lib/hooks/util/useWorkspaceSlug";
import cn from "@/lib/utils";

import type { ReactNode } from "react";
import type { HeraldPage } from "@/features/herald/heraldLinks";

interface HeraldLinkProps {
  /** The Herald page to open for the current workspace */
  page?: HeraldPage;
  children?: ReactNode;
  className?: string;
}

/**
 * A mention of Herald in copy, linked to the matching Herald page for the
 * current workspace (opens in a new tab)
 */
const HeraldLink = ({
  page = "home",
  children = "Herald",
  className,
}: HeraldLinkProps) => {
  const workspaceSlug = useWorkspaceSlug();

  return (
    <a
      href={heraldUrl(workspaceSlug || null, page)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "font-medium text-foreground underline underline-offset-2",
        className,
      )}
    >
      {children}
    </a>
  );
};

export default HeraldLink;
