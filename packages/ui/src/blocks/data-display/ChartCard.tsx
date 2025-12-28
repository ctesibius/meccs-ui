import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Maximize2, Minimize2 } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface ChartCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  chart: React.ReactNode;
  actions?: React.ReactNode;
  onExport?: () => void;
  showLegend?: boolean;
  showFullscreen?: boolean;
  className?: string;
}

export const ChartCard = React.forwardRef<HTMLDivElement, ChartCardProps>(
  (
    {
      title,
      description,
      chart,
      actions,
      onExport,
      showLegend = false,
      showFullscreen = true,
      className,
      ...props
    },
    ref
  ) => {
    const [isFullscreen, setIsFullscreen] = React.useState(false);

    return (
      <>
        <Card ref={ref} className={cn("flex flex-col", className)} {...props}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div className="flex-1">
              <CardTitle className="text-base font-semibold">{title}</CardTitle>
              {description && (
                <CardDescription className="mt-1">{description}</CardDescription>
              )}
            </div>
            <div className="flex items-center gap-2">
              {actions}
              {onExport && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={onExport}
                >
                  <Download className="h-4 w-4" />
                </Button>
              )}
              {showFullscreen && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setIsFullscreen(true)}
                >
                  <Maximize2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="flex-1">
            {chart}
          </CardContent>
        </Card>

        {showFullscreen && (
          <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
            <DialogContent className="max-w-6xl w-full h-[90vh] p-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <div>
                    <h2 className="text-lg font-semibold">{title}</h2>
                    {description && (
                      <p className="text-sm text-muted-foreground mt-1">{description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {onExport && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={onExport}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Export
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsFullscreen(false)}
                    >
                      <Minimize2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex-1 p-6 overflow-auto">
                  {chart}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </>
    );
  }
);

ChartCard.displayName = "ChartCard";

