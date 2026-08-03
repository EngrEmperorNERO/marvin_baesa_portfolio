import type { HTMLAttributes } from "react";

import SectionLabel from "@/components/common/SectionLabel";
import { cn } from "@/lib/utils";

interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
}

const SectionHeader = ({
  label,
  title,
  description,
  align = "start",
  className,
  ...props
}: SectionHeaderProps) => (
  <div
    className={cn(
      "max-w-reading",
      align === "center" && "mx-auto text-center",
      className,
    )}
    {...props}
  >
    {label && <SectionLabel className="mb-3">{label}</SectionLabel>}
    <h2 className="section-title">{title}</h2>
    {description && (
      <p className={cn("section-subtitle", align === "center" && "mx-auto")}>{description}</p>
    )}
  </div>
);

export default SectionHeader;
