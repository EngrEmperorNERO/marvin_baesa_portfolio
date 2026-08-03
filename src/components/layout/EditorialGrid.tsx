import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const EditorialGrid = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("editorial-grid", className)} {...props} />
);

export default EditorialGrid;
