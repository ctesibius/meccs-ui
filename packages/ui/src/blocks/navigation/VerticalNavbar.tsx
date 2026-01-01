import * as React from "react";
import { Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export interface NavbarItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  tooltip?: string;
  badge?: React.ReactNode;
}

export interface SettingsMenuItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
  separator?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarFallback: string;
}

export interface VerticalNavbarProps extends React.HTMLAttributes<HTMLDivElement> {
  items: NavbarItem[];
  activeItemId?: string;
  onItemClick?: (itemId: string) => void;
  className?: string;
  settingsMenuItems?: SettingsMenuItem[];
  userProfile?: UserProfile;
}

/**
 * VerticalNavbar - Icon-only vertical navigation bar
 *
 * A thin vertical bar displaying icons that can trigger sidebar panels.
 * Similar to VS Code's activity bar or modern admin panel navigation.
 *
 * @example
 * ```tsx
 * <VerticalNavbar
 *   items={[
 *     { id: 'files', icon: <FileIcon />, label: 'Files' },
 *     { id: 'search', icon: <SearchIcon />, label: 'Search' },
 *   ]}
 *   activeItemId="files"
 *   onItemClick={(id) => console.log('Clicked:', id)}
 * />
 * ```
 */
export const VerticalNavbar = React.forwardRef<HTMLDivElement, VerticalNavbarProps>(
  (
    {
      items,
      activeItemId,
      onItemClick,
      className,
      settingsMenuItems,
      userProfile,
      ...props
    },
    ref
  ) => {
    const handleValueChange = (value: string) => {
      onItemClick?.(value);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col h-full bg-sidebar border-r border-sidebar-border shrink-0",
          "w-[var(--sidebar-width-icon,3rem)]",
          "overflow-x-hidden overflow-y-auto scroll-smooth",
          "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]",
          // Fade mask effect at top and bottom (like TOC)
          "[mask-image:linear-gradient(to_bottom,transparent,white_16px,white_calc(100%-16px),transparent)]",
          // Override bar-left glider colors for sidebar (flowing glow effect)
          "[&_.radio-bar-glider]:bg-primary",
          "[&_.radio-bar-glider-container]:bg-gradient-to-b",
          "[&_.radio-bar-glider-container]:from-transparent",
          "[&_.radio-bar-glider-container]:via-color-mix(in_oklch,var(--primary)_30%,transparent)",
          "[&_.radio-bar-glider-container]:to-transparent",
          className
        )}
        {...props}
      >
        <RadioGroup
          value={activeItemId}
          onValueChange={handleValueChange}
          variant="bar-left"
          className="flex flex-col gap-0 w-full p-0 m-0 min-h-0"
        >
          {items.map((item) => {
            const tooltipText = item.tooltip || item.label;

            // Clone icon to add size classes (h-5 w-5) for proper detection by bar-left variant
            // The bar-left variant checks if children have className with 'h-' or 'w-'
            const iconWithSize = React.isValidElement(item.icon)
              ? React.cloneElement(item.icon as React.ReactElement<any>, {
                  className: cn("h-5 w-5", (item.icon as React.ReactElement<any>).props?.className),
                })
              : item.icon;

            return (
              <Tooltip key={item.id} delayDuration={300}>
                <TooltipTrigger asChild className="w-full">
                  <RadioGroupItem
                    value={item.id}
                    aria-label={item.label}
                    className="w-full p-0 m-0 [&>label]:h-14 [&>label]:w-full [&>label]:p-0 [&>label]:m-0 [&>label]:flex [&>label]:items-center [&>label]:justify-center [&>label]:relative [&>label>span]:flex [&>label>span]:items-center [&>label>span]:justify-center"
                  >
                    {iconWithSize}
                    {item.badge && (
                      <div className="absolute top-1 right-1 pointer-events-none z-10">
                        {item.badge}
                      </div>
                    )}
                  </RadioGroupItem>
                </TooltipTrigger>
                <TooltipContent side="right" align="center" sideOffset={12}>
                  {tooltipText}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </RadioGroup>

        {/* Settings and Theme Toggle Buttons at the bottom */}
        <div className="mt-auto border-t border-sidebar-border flex flex-col items-center gap-2 p-2 shrink-0">
          {/* Settings Button */}
          {settingsMenuItems && settingsMenuItems.length > 0 && (
            <DropdownMenu>
              <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-9 w-9"
                      aria-label="Settings"
                    >
                      <Settings className="h-5 w-5" />
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent side="right" align="center" sideOffset={12}>
                  Settings
                </TooltipContent>
              </Tooltip>
              <DropdownMenuContent side="right" align="end" className="w-56">
                {/* User Profile Section */}
                {userProfile && (
                  <>
                    <div className="px-2 py-1.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>{userProfile.avatarFallback}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{userProfile.name}</div>
                          <div className="text-xs text-muted-foreground truncate">{userProfile.email}</div>
                        </div>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                  </>
                )}
                {/* Settings Menu Items */}
                {settingsMenuItems.map((item) => {
                  if (item.separator) {
                    return <DropdownMenuSeparator key={item.id} />;
                  }
                  const Icon = item.icon;
                  return (
                    <DropdownMenuItem key={item.id} onClick={() => item.onClick?.()}>
                      {Icon && <Icon className="mr-2 h-4 w-4" />}
                      <span>{item.label}</span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Theme Toggle Button */}
          <Tooltip delayDuration={300}>
            <TooltipTrigger asChild>
              <div>
                <ThemeToggle size="icon" className="h-9 w-9" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right" align="center" sideOffset={12}>
              Toggle theme
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    );
  }
);

VerticalNavbar.displayName = "VerticalNavbar";

