import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const PageContainer = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("page-container", className)} {...props} />
);

export default PageContainer;
