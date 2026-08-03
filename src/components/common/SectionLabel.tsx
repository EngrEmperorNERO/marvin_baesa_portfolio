import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const SectionLabel = ({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("type-label text-primary", className)} {...props} />
);

export default SectionLabel;
