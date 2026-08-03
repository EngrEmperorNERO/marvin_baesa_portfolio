import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { specializationProfiles } from "@/data/profiles";
import { cn } from "@/lib/utils";

interface SpecializationMenuProps {
  currentPath: string;
}

const SpecializationMenu = ({ currentPath }: SpecializationMenuProps) => {
  const isSpecializationRoute = specializationProfiles.some(
    (specializationProfile) => currentPath === `/${specializationProfile.slug}`,
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "min-h-11 gap-1 rounded-none border-b-2 border-transparent px-2 text-sm",
            isSpecializationRoute
              ? "border-primary text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
          aria-current={isSpecializationRoute ? "page" : undefined}
        >
          Specializations
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="center" className="w-72 rounded-sm border-[hsl(var(--border-strong))] bg-popover p-2 shadow-md">
        <DropdownMenuLabel className="type-metadata text-faint">Select a profile</DropdownMenuLabel>
        {specializationProfiles.map((specializationProfile) => {
          const isActive = currentPath === `/${specializationProfile.slug}`;

          return (
            <DropdownMenuItem key={specializationProfile.id} asChild>
              <Link
                to={`/${specializationProfile.slug}`}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "min-h-11 rounded-sm px-3 text-sm focus:bg-accent",
                  isActive && "bg-accent font-medium text-foreground",
                )}
              >
                {specializationProfile.label}
              </Link>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default SpecializationMenu;
