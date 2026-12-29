"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/utils/cn";
import { useTheme } from "./ThemeProvider";

type ThemeToggleProps = {
  className?: string;

  tooltipPortalClassName?: string;
};

export function ThemeToggle({ className, tooltipPortalClassName }: ThemeToggleProps = {}) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={label}
            onClick={toggleTheme}
            className={cn(
              "size-9 border border-border text-muted-foreground hover:text-foreground",
              className
            )}
          />
        }
      >
        <Moon className="size-4 dark:hidden" />
        <Sun className="hidden size-4 dark:block" />
      </TooltipTrigger>
      <TooltipContent side="bottom" className={tooltipPortalClassName}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
