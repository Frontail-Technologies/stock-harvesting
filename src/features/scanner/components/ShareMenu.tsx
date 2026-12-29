"use client";

import { MessageCircle, MessageSquare, Send, Share2, X } from "lucide-react";
import type { Stock } from "@/types/market";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/utils/cn";
import {
  buildRedditShareUrl,
  buildTelegramShareUrl,
  buildTwitterShareUrl,
  buildWhatsAppShareUrl,
  getScannerShareCaption,
  getScannerShareUrl,
} from "../lib/share-links";

type ShareMenuProps = {
  stock: Stock;
  compact?: boolean;
  className?: string;
  disabled?: boolean;
  label?: string;
};

function openShareWindow(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export function ShareMenu({ stock, compact, className, disabled, label }: ShareMenuProps) {
  const shareUrl = getScannerShareUrl(stock);
  const caption = getScannerShareCaption(stock);

  return (
    <DropdownMenu>
      <Tooltip>
        {compact ? (
          <TooltipTrigger
            render={
              <DropdownMenuTrigger
                disabled={disabled}
                aria-label="Share chart"
                className={cn(
                  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/60 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-muted-foreground",
                  className
                )}
              />
            }
          >
            <Share2 className="size-4" />
          </TooltipTrigger>
        ) : (
          <TooltipTrigger
            render={
              <DropdownMenuTrigger
                disabled={disabled}
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Share chart"
                    disabled={disabled}
                    className={cn(
                      "cursor-pointer disabled:pointer-events-auto disabled:cursor-not-allowed",
                      className,
                    )}
                  />
                }
              />
            }
          >
            <Share2 className="size-4" />
            {label}
          </TooltipTrigger>
        )}
        <TooltipContent side={compact ? "right" : "bottom"} className="scanner-portal">
          Share chart
        </TooltipContent>
      </Tooltip>
      <DropdownMenuContent align={compact ? "start" : "end"} side={compact ? "right" : "bottom"} className="scanner-portal w-56">
        <DropdownMenuItem
          onClick={() => openShareWindow(buildWhatsAppShareUrl(caption, shareUrl))}
          className="cursor-pointer gap-2"
        >
          <MessageCircle className="size-4 text-muted-foreground" />
          Share to WhatsApp
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => openShareWindow(buildTelegramShareUrl(caption, shareUrl))}
          className="cursor-pointer gap-2"
        >
          <Send className="size-4 text-muted-foreground" />
          Share to Telegram
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => openShareWindow(buildTwitterShareUrl(caption, shareUrl))}
          className="cursor-pointer gap-2"
        >
          <X className="size-4 text-muted-foreground" />
          Share to X
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => openShareWindow(buildRedditShareUrl(caption, shareUrl))}
          className="cursor-pointer gap-2"
        >
          <MessageSquare className="size-4 text-muted-foreground" />
          Share to Reddit
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
