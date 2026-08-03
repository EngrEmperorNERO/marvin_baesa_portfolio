import type { AnchorHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/utils";

interface TextLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  to: string;
  active?: boolean;
  children: ReactNode;
}

const TextLink = ({ to, active = false, className, children, ...props }: TextLinkProps) => (
  <Link
    to={to}
    aria-current={active ? "page" : undefined}
    className={cn(
      "text-link inline-flex min-h-11 items-center border-b-2 border-transparent px-1 text-sm font-medium",
      active ? "border-primary text-foreground" : "text-muted-foreground hover:text-foreground",
      className,
    )}
    {...props}
  >
    {children}
  </Link>
);

export default TextLink;
