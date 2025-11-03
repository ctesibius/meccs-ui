import { useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea,
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
  Separator,
} from "@ctesibius/meccs-ui";
import { Code, Copy } from "lucide-react";
import { toast } from "sonner";

export const TooltipShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  const openCodeModal = (title: string, code: string) => {
    setCurrentCodeModal({ title, code });
    setCodeModalOpen(true);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Code copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      {/* Default Tooltip */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Default Tooltip</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              openCodeModal(
                "Default Tooltip",
                `import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@ctesibius/meccs-ui";

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Hover me</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>This is a default tooltip</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`
              )
            }
          >
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <Card>
          <CardContent className="p-6 flex items-center justify-center">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Hover me</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>This is a default tooltip</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Classic Variants */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Classic Variants</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              openCodeModal(
                "Classic Variants",
                `import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@ctesibius/meccs-ui";

{/* Classic 1 - Fade Up */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Classic 1</Button>
    </TooltipTrigger>
    <TooltipContent variant="classic-1">
      <p>Fade up animation</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Classic 2 - Perspective Rotate */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Classic 2</Button>
    </TooltipTrigger>
    <TooltipContent variant="classic-2">
      <p>3D perspective rotate</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Classic 3 - 3D Rotate */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Classic 3</Button>
    </TooltipTrigger>
    <TooltipContent variant="classic-3">
      <p>3D rotate effect</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Classic 4 - Scale */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Classic 4</Button>
    </TooltipTrigger>
    <TooltipContent variant="classic-4">
      <p>Scale animation</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Classic 5 - Rotate with Bounce */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Classic 5</Button>
    </TooltipTrigger>
    <TooltipContent variant="classic-5">
      <p>Rotate with bounce</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`
              )
            }
          >
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Classic 1</Button>
                  </TooltipTrigger>
                  <TooltipContent variant="classic-1">
                    <p>Fade up animation</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Classic 2</Button>
                  </TooltipTrigger>
                  <TooltipContent variant="classic-2">
                    <p>3D perspective rotate</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Classic 3</Button>
                  </TooltipTrigger>
                  <TooltipContent variant="classic-3">
                    <p>3D rotate effect</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Classic 4</Button>
                  </TooltipTrigger>
                  <TooltipContent variant="classic-4">
                    <p>Scale animation</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline">Classic 5</Button>
                  </TooltipTrigger>
                  <TooltipContent variant="classic-5">
                    <p>Rotate with bounce</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Round Variants */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Round Variants</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              openCodeModal(
                "Round Variants",
                `import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, Avatar, AvatarImage } from "@ctesibius/meccs-ui";

{/* Round - Profile Picture Preview */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <span className="text-primary cursor-pointer font-medium">Sarah Johnson</span>
    </TooltipTrigger>
    <TooltipContent variant="round" className="p-0 bg-white">
      <Avatar className="w-full h-full rounded-full">
        <AvatarImage src="/avatar.png" alt="Sarah Johnson" />
      </Avatar>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Round 2 - Color Code Preview */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <code className="px-2 py-1 bg-muted rounded text-sm cursor-pointer">#3B82F6</code>
    </TooltipTrigger>
    <TooltipContent variant="round-2" className="p-0 bg-[#3B82F6] border-2 border-border">
      <div className="w-full h-full rounded-full" />
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Round 3 - Score Display */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <span className="text-primary cursor-pointer font-medium">Performance Score</span>
    </TooltipTrigger>
    <TooltipContent variant="round-3" className="bg-primary text-primary-foreground font-bold text-lg">
      92%
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Round 4 - Rating Badge */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <span className="text-primary cursor-pointer font-medium">User Rating</span>
    </TooltipTrigger>
    <TooltipContent variant="round-4" className="bg-success text-success-foreground font-bold text-2xl">
      4.8
    </TooltipContent>
  </Tooltip>
</TooltipProvider>

{/* Round 5 - Status Indicator */}
<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <span className="text-primary cursor-pointer font-medium">Status</span>
    </TooltipTrigger>
    <TooltipContent variant="round-5" className="bg-info text-info-foreground font-semibold">
      <div className="flex flex-col items-center justify-center h-full">
        <div className="w-3 h-3 rounded-full bg-info-foreground animate-pulse mb-1" />
        <span className="text-xs">ON</span>
      </div>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`
              )
            }
          >
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-6">
              {/* Row 1: Profile and Color */}
              <div className="flex flex-wrap items-center justify-center gap-8">
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-muted-foreground">Profile Picture Preview</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="text-primary cursor-pointer font-medium hover:underline">Sarah Johnson</span>
                      </TooltipTrigger>
                      <TooltipContent variant="round" className="p-0 bg-white">
                        <div className="w-full h-full rounded-full overflow-hidden">
                          <img
                            src="https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/22.jpg"
                            alt="Sarah Johnson"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-muted-foreground">Color Code Preview</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <code className="px-3 py-1.5 bg-muted rounded text-sm cursor-pointer font-mono hover:bg-muted/80 transition-colors">#3B82F6</code>
                      </TooltipTrigger>
                      <TooltipContent variant="round-2" className="p-0 bg-[#3B82F6] border-2 border-border shadow-lg">
                        <div className="w-full h-full rounded-full" />
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>

              {/* Row 2: Scores and Ratings */}
              <div className="flex flex-wrap items-center justify-center gap-8">
                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-muted-foreground">Performance Score</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="text-primary cursor-pointer font-medium hover:underline">View Score</span>
                      </TooltipTrigger>
                      <TooltipContent variant="round-3" className="bg-primary text-primary-foreground font-bold text-lg flex items-center justify-center">
                        92%
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-muted-foreground">User Rating</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="text-primary cursor-pointer font-medium hover:underline">Rating</span>
                      </TooltipTrigger>
                      <TooltipContent variant="round-4" className="bg-success text-success-foreground font-bold text-2xl flex items-center justify-center">
                        4.8
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <p className="text-sm text-muted-foreground">Status Indicator</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <span className="text-primary cursor-pointer font-medium hover:underline">Status</span>
                      </TooltipTrigger>
                      <TooltipContent variant="round-5" className="bg-info text-info-foreground font-semibold flex items-center justify-center">
                        <div className="flex flex-col items-center justify-center h-full">
                          <div className="w-3 h-3 rounded-full bg-info-foreground animate-pulse mb-1" />
                          <span className="text-xs">ON</span>
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Curved Variant */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Curved Variant</h2>
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              openCodeModal(
                "Curved Variant",
                `import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@ctesibius/meccs-ui";

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Curved</Button>
    </TooltipTrigger>
    <TooltipContent variant="curved" className="pb-16">
      <div className="tooltip-text">
        <p>Curved tooltip with custom border styling</p>
      </div>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`
              )
            }
          >
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-6">
              <p className="text-sm text-muted-foreground text-center">
                Hover over the markers to see the speech bubble with pointer extend from the trigger
              </p>
              <div className="relative h-64 bg-muted/30 rounded-lg border-2 border-dashed border-border">
                {/* Map-like background with markers */}
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="absolute top-[20%] left-[20%] w-8 h-8 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/30 transition-all animate-pulse">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent variant="curved" side="right" className="w-[200px]">
                      <div className="tooltip-text">
                        <p className="font-medium text-sm">Did you know that you can travel from A to B?</p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="absolute top-[40%] left-[50%] w-8 h-8 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/30 transition-all animate-pulse">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent variant="curved" side="left" className="w-[200px]">
                      <div className="tooltip-text">
                        <p className="font-medium text-sm">Staying home for the weekend again? Seriously?</p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <div className="absolute bottom-[20%] right-[20%] w-8 h-8 rounded-full border-2 border-primary bg-primary/20 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary/30 transition-all animate-pulse">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                      </div>
                    </TooltipTrigger>
                    <TooltipContent variant="curved" side="left" className="w-[200px]">
                      <div className="tooltip-text">
                        <p className="font-medium text-sm">Life is really short, you know? Get out there!</p>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>


      {/* Code Dialog */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{currentCodeModal?.title || "Code Example"}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            <div className="relative">
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 z-10"
                onClick={() => currentCodeModal && copyToClipboard(currentCodeModal.code)}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                <code>{currentCodeModal?.code || ""}</code>
              </pre>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
};

