import * as React from "react";
import { Search, X, Clock, Command } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export interface SearchSuggestion {
  id: string;
  label: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  category?: string;
}

export interface SearchBarProps extends React.HTMLAttributes<HTMLDivElement> {
  onSearch?: (query: string) => void;
  suggestions?: SearchSuggestion[];
  recentSearches?: string[];
  placeholder?: string;
  showShortcut?: boolean;
  shortcutKey?: string;
  maxSuggestions?: number;
  className?: string;
}

export const SearchBar = React.forwardRef<HTMLDivElement, SearchBarProps>(
  (
    {
      onSearch,
      suggestions = [],
      recentSearches = [],
      placeholder = "Search...",
      showShortcut = true,
      shortcutKey = "k",
      maxSuggestions = 5,
      className,
      ...props
    },
    ref
  ) => {
    const [query, setQuery] = React.useState("");
    const [isOpen, setIsOpen] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(-1);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const filteredSuggestions = React.useMemo(() => {
      if (!query.trim()) {
        return recentSearches.slice(0, maxSuggestions).map((search, index) => ({
          id: `recent-${index}`,
          label: search,
        }));
      }
      return suggestions
        .filter((suggestion) =>
          suggestion.label.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, maxSuggestions);
    }, [query, suggestions, recentSearches, maxSuggestions]);

    const handleSearch = (searchQuery: string) => {
      if (searchQuery.trim()) {
        onSearch?.(searchQuery);
        setIsOpen(false);
        setQuery("");
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        inputRef.current?.blur();
        return;
      }

      if (e.key === "Enter") {
        e.preventDefault();
        if (selectedIndex >= 0 && filteredSuggestions[selectedIndex]) {
          handleSearch(filteredSuggestions[selectedIndex].label);
        } else if (query.trim()) {
          handleSearch(query);
        }
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        return;
      }
    };

    // Keyboard shortcut handler
    React.useEffect(() => {
      if (!showShortcut) return;

      const handleKeyPress = (e: KeyboardEvent) => {
        const isMac = navigator.platform.toUpperCase().indexOf("MAC") >= 0;
        const modifier = isMac ? e.metaKey : e.ctrlKey;

        if (modifier && e.key.toLowerCase() === shortcutKey.toLowerCase()) {
          e.preventDefault();
          inputRef.current?.focus();
          setIsOpen(true);
        }
      };

      window.addEventListener("keydown", handleKeyPress);
      return () => window.removeEventListener("keydown", handleKeyPress);
    }, [showShortcut, shortcutKey]);

    // Close on outside click
    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }
    }, [isOpen]);

    return (
      <div
        ref={containerRef}
        className={cn("relative w-full max-w-md", className)}
        {...props}
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            ref={inputRef}
            type="search"
            placeholder={placeholder}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
              setSelectedIndex(-1);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            className="pl-10 pr-20"
          />
          {showShortcut && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center gap-1">
              <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-xs font-medium opacity-100 sm:flex">
                <span className="text-xs">
                  {navigator.platform.toUpperCase().indexOf("MAC") >= 0 ? "⌘" : "Ctrl"}
                </span>
                <span className="text-xs">{shortcutKey.toUpperCase()}</span>
              </kbd>
            </div>
          )}
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {isOpen && (filteredSuggestions.length > 0 || query.trim()) && (
          <div className="absolute z-50 w-full mt-2 bg-popover border border-border rounded-md shadow-lg">
            <ScrollArea className="max-h-72">
              <div className="p-2">
                {filteredSuggestions.length > 0 ? (
                  <>
                    {recentSearches.length > 0 && !query.trim() && (
                      <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                        Recent Searches
                      </div>
                    )}
                    {filteredSuggestions.map((suggestion, index) => {
                      const Icon = suggestion.icon;
                      const isRecent = suggestion.id.startsWith("recent-");
                      return (
                        <button
                          key={suggestion.id}
                          type="button"
                          onClick={() => handleSearch(suggestion.label)}
                          className={cn(
                            "w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left hover:bg-accent transition-colors",
                            selectedIndex === index && "bg-accent"
                          )}
                        >
                          {isRecent ? (
                            <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          ) : Icon ? (
                            <Icon className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          ) : (
                            <Search className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          )}
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{suggestion.label}</div>
                            {suggestion.description && (
                              <div className="text-xs text-muted-foreground truncate">
                                {suggestion.description}
                              </div>
                            )}
                            {suggestion.category && (
                              <div className="text-xs text-muted-foreground">
                                {suggestion.category}
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </>
                ) : query.trim() ? (
                  <button
                    type="button"
                    onClick={() => handleSearch(query)}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left hover:bg-accent transition-colors"
                  >
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <span>Search for &quot;{query}&quot;</span>
                  </button>
                ) : null}
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";

