import * as React from "react";
import {
  FileText,
  Upload,
  Sparkles,
  FileStack,
  ChevronUp,
  ChevronDown,
  ArrowUp,
  Copy,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Search } from "@/components/ui/search";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { useListNavigation } from "@/hooks/use-list-navigation";

export interface SearchResult {
  id: string;
  label: string;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string;
  category?: string;
}

export interface SearchBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Variant: "default" shows full block with categories and results, "popover" shows only search with popover results
   * @default "default"
   */
  variant?: "default" | "popover";
  /**
   * Placeholder text for the search input
   * @default "Search for a quick action"
   */
  placeholder?: string;
  /**
   * Category buttons to display (only for default variant)
   */
  categories?: Array<{ id: string; label: string }>;
  /**
   * Search results to display
   */
  results?: SearchResult[];
  /**
   * Recent searches to display (only for popover variant)
   */
  recentSearches?: Array<{ id: string; label: string; query: string }>;
  /**
   * Show recent searches section (only for popover variant)
   * @default true
   */
  showRecentSearches?: boolean;
  /**
   * Callback when search query changes
   */
  onSearchChange?: (query: string) => void;
  /**
   * Callback when a result is clicked
   */
  onResultClick?: (result: SearchResult) => void;
  /**
   * Callback when a category is clicked
   */
  onCategoryClick?: (categoryId: string) => void;
  /**
   * Callback when a recent search is clicked (only for popover variant)
   */
  onRecentSearchClick?: (recentSearch: { id: string; label: string; query: string }) => void;
  /**
   * Show footer with keyboard shortcuts (only for default variant)
   * @default true
   */
  showFooter?: boolean;
}

const SearchBlock = React.forwardRef<HTMLDivElement, SearchBlockProps>(
  (
    {
      className,
      variant = "default",
      placeholder = "Search for a quick action",
      categories = [
        { id: "note", label: "Note" },
        { id: "file", label: "File" },
        { id: "email", label: "Email" },
        { id: "others", label: "Others" },
      ],
      results = [],
      recentSearches = [],
      showRecentSearches = true,
      onSearchChange,
      onResultClick,
      onCategoryClick,
      onRecentSearchClick,
      showFooter = true,
      ...props
    },
    ref
  ) => {
    const [query, setQuery] = React.useState("");
    const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);
    const [popoverOpen, setPopoverOpen] = React.useState(false);
    const resultsListRef = React.useRef<HTMLDivElement>(null);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setQuery(value);
      onSearchChange?.(value);
      // Open popover when user types (for popover variant)
      if (variant === "popover") {
        setPopoverOpen(value.length > 0);
      }
    };

    const handleCategoryClick = (categoryId: string) => {
      setSelectedCategory(categoryId === selectedCategory ? null : categoryId);
      onCategoryClick?.(categoryId);
    };

    const handleResultClick = (result: SearchResult) => {
      onResultClick?.(result);
    };

    // Filter results by category if selected
    const filteredResults = React.useMemo(() => {
      if (!selectedCategory) return results;
      return results.filter((result) => result.category === selectedCategory);
    }, [results, selectedCategory]);

    // Split results into "Best Results" and others (separated by divider)
    const bestResults = filteredResults.slice(0, 2);
    const otherResults = filteredResults.slice(2);

    // Filter results based on query (for popover variant)
    const searchFilteredResults = React.useMemo(() => {
      if (!query.trim()) return [];
      const lowerQuery = query.toLowerCase();
      return results.filter(
        (result) =>
          result.label.toLowerCase().includes(lowerQuery) ||
          result.description.toLowerCase().includes(lowerQuery)
      );
    }, [results, query]);

    // Get the list of results to navigate
    const getResultsList = () => {
      if (variant === "popover") {
        return searchFilteredResults;
      }
      return filteredResults;
    };

    // Use list navigation hook
    const {
      selectedIndex,
      handleKeyDown,
      selectedItemRef,
    } = useListNavigation({
      items: getResultsList(),
      onSelect: (result, index) => {
        handleResultClick(result);
        if (variant === "popover") {
          setPopoverOpen(false);
          setQuery("");
        }
      },
      onCancel: () => {
        if (variant === "popover") {
          setPopoverOpen(false);
          setQuery("");
        }
      },
      enabled: variant === "popover" ? popoverOpen : true,
    });

    // Render result item
    const renderResultItem = (result: SearchResult, index: number, isPopover = false) => {
      const Icon = result.icon || FileText;
      const isSelected = selectedIndex === index;
      return (
        <button
          key={result.id}
          ref={isSelected ? (selectedItemRef as React.RefObject<HTMLButtonElement>) : null}
          type="button"
          className={cn(
            "grid grid-cols-[40px_1fr_40px] gap-3",
            isPopover ? "px-4 py-2" : "px-5 py-1.5",
            "transition-all duration-200",
            "hover:bg-primary/5",
            "group w-full text-left",
            isSelected && "bg-primary/10"
          )}
          onClick={() => {
            handleResultClick(result);
            if (isPopover) {
              setPopoverOpen(false);
              setQuery("");
            }
          }}
        >
          <div
            className={cn(
              "w-10 h-10 flex items-center justify-center rounded-md",
              "bg-muted transition-all duration-200",
              "group-hover:bg-primary group-hover:text-primary-foreground"
            )}
          >
            <Icon className="h-5 w-5 text-foreground group-hover:text-primary-foreground transition-colors" />
          </div>
          <div className="flex flex-col justify-center gap-1.5 min-w-0">
            <label className="block text-xs font-semibold leading-tight text-foreground group-hover:text-primary transition-colors">
              {result.label}
            </label>
            <span className="text-[10px] font-semibold leading-tight text-muted-foreground group-hover:text-primary/70 transition-colors">
              {result.description}
            </span>
          </div>
          {result.badge && (
            <div className="flex items-center justify-center">
              <Badge
                variant="secondary"
                className="h-6 px-2 text-[11px] font-bold leading-tight bg-success/20 text-success border-success/20"
              >
                {result.badge}
              </Badge>
            </div>
          )}
        </button>
      );
    };

    // Popover variant
    if (variant === "popover") {
      const searchInputRef = React.useRef<HTMLInputElement>(null);

      return (
        <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
          <Card
            ref={ref}
            className={cn("w-[450px] p-0 overflow-hidden", className)}
            {...props}
            onKeyDown={handleKeyDown}
          >
            {/* Search Container */}
            <div className="px-5 pt-5 pb-4">
              <PopoverTrigger asChild>
                <div
                  onClick={(e) => {
                    // Prevent default toggle behavior - we control it via typing
                    e.stopPropagation();
                  }}
                >
                  <Search
                    placeholder={placeholder}
                    value={query}
                    onChange={handleSearchChange}
                    className="w-full"
                  />
                </div>
              </PopoverTrigger>
            </div>

            {/* Recent Searches */}
            {showRecentSearches && recentSearches.length > 0 && !query && (
              <div className="px-5 pb-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">
                  Recent Searches
                </p>
                <div className="flex flex-col gap-1">
                  {recentSearches.map((recent) => (
                    <button
                      key={recent.id}
                      type="button"
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-md",
                        "text-sm text-left",
                        "hover:bg-muted transition-colors",
                        "group"
                      )}
                      onClick={() => {
                        setQuery(recent.query);
                        onRecentSearchClick?.(recent);
                        setPopoverOpen(true);
                      }}
                    >
                      <Clock className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="text-foreground group-hover:text-primary transition-colors">
                        {recent.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* Popover Content with Results */}
          <PopoverContent
            side="bottom"
            align="start"
            sideOffset={8}
            className="w-[450px] p-0 max-h-[400px] overflow-y-auto"
          >
            {searchFilteredResults.length > 0 ? (
              <div className="flex flex-col">
                {/* Best Results */}
                {searchFilteredResults.slice(0, 2).length > 0 && (
                  <>
                    <p className="px-4 pt-4 pb-2 text-xs font-semibold text-muted-foreground">
                      Best Results
                    </p>
                    <div className="flex flex-col" ref={resultsListRef}>
                      {searchFilteredResults.slice(0, 2).map((result, index) =>
                        renderResultItem(result, index, true)
                      )}
                    </div>
                  </>
                )}

                {/* Divider */}
                {searchFilteredResults.length > 2 && (
                  <Separator className="my-0" />
                )}

                {/* Other Results */}
                {searchFilteredResults.slice(2).length > 0 && (
                  <div className="flex flex-col pb-2">
                    {searchFilteredResults.slice(2).map((result, index) =>
                      renderResultItem(result, index + 2, true)
                    )}
                  </div>
                )}
              </div>
            ) : query.trim() ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No results found for "{query}"
                </p>
              </div>
            ) : null}
          </PopoverContent>
        </Popover>
      );
    }

    // Default variant
    return (
      <Card
        ref={ref}
        className={cn("w-[450px] p-0 overflow-hidden", className)}
        {...props}
        onKeyDown={handleKeyDown}
      >
        {/* Search Container */}
        <div className="px-5 pt-5 pb-0">
          <Search
            placeholder={placeholder}
            value={query}
            onChange={handleSearchChange}
            className="w-full"
          />
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 px-5 pb-5 pt-4">
          {categories.map((category) => (
            <Button
              key={category.id}
              type="button"
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              className={cn(
                "h-auto px-4 py-2 rounded-full font-semibold text-sm transition-all duration-300",
                "hover:scale-105 hover:-translate-y-0.5",
                selectedCategory === category.id && "bg-primary text-primary-foreground"
              )}
              onClick={() => handleCategoryClick(category.id)}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Results */}
        {filteredResults.length > 0 && (
          <div className="flex flex-col" ref={resultsListRef}>
            {/* Best Results */}
            {bestResults.length > 0 && (
              <>
                <p className="px-5 pb-2 text-xs font-semibold text-muted-foreground">
                  Best Results
                </p>
                <div className="flex flex-col">
                  {bestResults.map((result, index) =>
                    renderResultItem(result, index, false)
                  )}
                </div>
              </>
            )}

            {/* Divider */}
            {otherResults.length > 0 && bestResults.length > 0 && (
              <Separator className="my-0" />
            )}

            {/* Other Results */}
            {otherResults.length > 0 && (
              <div className="flex flex-col">
                {otherResults.map((result, index) =>
                  renderResultItem(result, index + bestResults.length, false)
                )}
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        {showFooter && (
          <div className="h-10 flex items-center gap-6 mt-2.5 px-2 bg-muted/50">
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-md bg-background hover:bg-muted"
              >
                <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-md bg-background hover:bg-muted"
              >
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <p className="text-[11px] font-semibold leading-tight text-muted-foreground pl-1.5">
                Navigate
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-md bg-background hover:bg-muted"
              >
                <ArrowUp className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <p className="text-[11px] font-semibold leading-tight text-muted-foreground pl-1.5">
                Select
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-md bg-background hover:bg-muted"
              >
                <Copy className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
              <p className="text-[11px] font-semibold leading-tight text-muted-foreground pl-1.5">
                Quit
              </p>
            </div>
            <p className="text-[11px] font-semibold leading-tight text-muted-foreground ml-auto pr-2.5 opacity-60">
              Edit Actions
            </p>
          </div>
        )}
      </Card>
    );
  }
);

SearchBlock.displayName = "SearchBlock";

export { SearchBlock };
