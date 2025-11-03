import { useState } from "react";
import {
  Separator,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
  CardFooter
} from "@ctesibius/meccs-ui";
import { Code, Copy } from "lucide-react";
import { toast } from "sonner";

export const SeparatorShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Basic Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Basic Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Basic Variants",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Default - gradient fade effect */}
<Separator />

{/* Solid - no fade */}
<Separator variant="solid" />

{/* Thick - 2px line */}
<Separator variant="thick" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-6 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Default (gradient fade)</p>
                <Separator />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Solid</p>
                <Separator variant="solid" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Thick (2px)</p>
                <Separator variant="thick" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Shadow Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Shadow Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Shadow Variants",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Outer shadow */}
<Separator variant="shadow-outset" />

{/* Inner shadow */}
<Separator variant="shadow-inset" />

{/* Glow effect */}
<Separator variant="glow" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-6 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Outer Shadow</p>
                <Separator variant="shadow-outset" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Inner Shadow</p>
                <Separator variant="shadow-inset" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Glow</p>
                <Separator variant="glow" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Border Style Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Border Style Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Border Style Variants",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Dotted */}
<Separator variant="dotted" />

{/* Dashed */}
<Separator variant="dashed" />

{/* Double line */}
<Separator variant="double" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-6 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Dotted</p>
                <Separator variant="dotted" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Dashed</p>
                <Separator variant="dashed" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Double</p>
                <Separator variant="double" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Effect Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Effect Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Effect Variants",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Gradient */}
<Separator variant="gradient" />

{/* Strong fade */}
<Separator variant="fade-strong" />

{/* Shiny corner - lighting effect on edges */}
<Separator variant="shiny-corner" />

{/* Shiny edge - softer highlight on edges */}
<Separator variant="shiny-edge" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-6 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Gradient</p>
                <Separator variant="gradient" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Strong Fade</p>
                <Separator variant="fade-strong" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Shiny Corner (lighting on edges)</p>
                <Separator variant="shiny-corner" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Shiny Edge (softer highlight)</p>
                <Separator variant="shiny-edge" />
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Decorative Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Decorative Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Decorative Variants",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Arrow down */}
<Separator variant="arrow-down" />

{/* Tab down */}
<Separator variant="tab-down" />

{/* Stopper */}
<Separator variant="stopper" />

{/* Dot */}
<Separator variant="dot" />

{/* Text decoration */}
<Separator variant="text-decoration" textContent="j" />
<Separator variant="text-decoration" textContent="✱" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-8 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Arrow Down</p>
                <Separator variant="arrow-down" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Tab Down</p>
                <Separator variant="tab-down" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Stopper</p>
                <Separator variant="stopper" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Dot</p>
                <Separator variant="dot" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Text Decoration (default "j")</p>
                <Separator variant="text-decoration" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Text Decoration (custom "✱")</p>
                <Separator variant="text-decoration" textContent="✱" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Orientation Examples */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Orientation Examples</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Orientation Examples",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Horizontal (default) */}
<Separator />

{/* Vertical */}
<div className="flex items-center h-32">
  <Separator orientation="vertical" />
</div>

{/* Vertical solid */}
<div className="flex items-center h-32">
  <Separator orientation="vertical" variant="solid" />
</div>

{/* Vertical dotted */}
<div className="flex items-center h-32">
  <Separator orientation="vertical" variant="dotted" />
</div>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-6 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Horizontal (default)</p>
                <Separator />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Vertical - Default</p>
                <div className="flex items-center h-32">
                  <Separator orientation="vertical" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Vertical - Solid</p>
                <div className="flex items-center h-32">
                  <Separator orientation="vertical" variant="solid" />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Vertical - Dotted</p>
                <div className="flex items-center h-32">
                  <Separator orientation="vertical" variant="dotted" />
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Colored Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Colored Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Colored Variants",
                  code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Primary color */}
<Separator className="bg-primary" />

{/* Success color */}
<Separator className="bg-success" />

{/* Warning color */}
<Separator className="bg-warning" />

{/* Destructive color */}
<Separator className="bg-destructive" />

{/* Info color */}
<Separator className="bg-info" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-6 p-4 rounded-lg border bg-card">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Primary</p>
                <Separator className="bg-primary" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Success</p>
                <Separator className="bg-success" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Warning</p>
                <Separator className="bg-warning" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Destructive</p>
                <Separator className="bg-destructive" />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Info</p>
                <Separator className="bg-info" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* In Context Examples */}
      <Separator />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">In Context Examples</h2>
          <Button size="sm" variant="outline" onClick={() => {
            setCurrentCodeModal({
              title: "In Context Examples",
              code: `import { Separator, Card, CardHeader, CardTitle, CardContent, CardFooter } from "@ctesibius/meccs-ui";

{/* Separator in card */}
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <Separator />
  <CardContent>
    <p>Card content goes here.</p>
  </CardContent>
  <Separator />
  <CardFooter>
    <p>Card footer</p>
  </CardFooter>
</Card>

{/* List with separators */}
<div className="space-y-2">
  <div>Item 1</div>
  <Separator />
  <div>Item 2</div>
  <Separator variant="dotted" />
  <div>Item 3</div>
</div>

{/* Section break with decorative separator */}
<section>
  <h3>Section Title</h3>
  <Separator variant="arrow-down" className="my-8" />
  <p>Section content...</p>
</section>`
            });
            setCodeModalOpen(true);
          }}>
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Card with Separators</CardTitle>
              <CardDescription>Using separators to divide card sections</CardDescription>
            </CardHeader>
            <Separator />
            <CardContent>
              <p>This is the main card content. The separator above divides the header from the content.</p>
            </CardContent>
            <Separator />
            <CardFooter>
              <p className="text-sm text-muted-foreground">Card footer with separator above</p>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>List with Separators</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="py-2">List Item 1</div>
              <Separator />
              <div className="py-2">List Item 2</div>
              <Separator variant="dotted" />
              <div className="py-2">List Item 3</div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Section Break with Decorative Separator</h3>
          <div className="space-y-4">
            <p>This section uses a decorative arrow separator to create visual interest.</p>
            <Separator variant="arrow-down" className="my-8" />
            <p>Content continues after the decorative separator.</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Multiple Decorative Styles</h3>
          <div className="space-y-8 p-6 rounded-lg border bg-card">
            <div className="space-y-2">
              <p className="text-sm font-medium">Arrow Style</p>
              <Separator variant="arrow-down" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Tab Style</p>
              <Separator variant="tab-down" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Dot Style</p>
              <Separator variant="dot" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Text Decoration</p>
              <Separator variant="text-decoration" textContent="✱" />
            </div>
          </div>
        </div>
      </div>

      {/* Combined Effects */}
      <Separator />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Combined Effects</h2>
          <Button size="sm" variant="outline" onClick={() => {
            setCurrentCodeModal({
              title: "Combined Effects",
              code: `import { Separator } from "@ctesibius/meccs-ui";

{/* Thick with color */}
<Separator variant="thick" className="bg-primary" />

{/* Glow with primary color */}
<Separator variant="glow" className="bg-primary" />

{/* Gradient with custom width */}
<Separator variant="gradient" className="w-1/2 mx-auto" />

{/* Solid with margin */}
<Separator variant="solid" className="my-8" />`
            });
            setCodeModalOpen(true);
          }}>
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <div className="space-y-6 p-4 rounded-lg border bg-card">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Thick with Primary Color</p>
            <Separator variant="thick" className="bg-primary" />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Glow with Primary Color</p>
            <Separator variant="glow" className="bg-primary" />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Gradient (50% width, centered)</p>
            <Separator variant="gradient" className="w-1/2 mx-auto" />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Solid with Custom Margin</p>
            <Separator variant="solid" className="my-8" />
          </div>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Dashed with Success Color</p>
            <Separator variant="dashed" className="border-success" />
          </div>
        </div>
      </div>

      {/* Code Dialog */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
          {currentCodeModal && (
            <>
              <DialogHeader>
                <DialogTitle>{currentCodeModal.title}</DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                <div className="rounded-lg border border-border overflow-hidden">
                  <Button
                    size="icon"
                    variant="outline"
                    className="absolute top-6 right-6 z-10"
                    onClick={() => {
                      navigator.clipboard.writeText(currentCodeModal.code);
                      toast.success("Code copied to clipboard!");
                    }}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <ScrollArea className="h-[60vh]">
                    <pre className="bg-muted p-4 text-sm">
                      <code>{currentCodeModal.code}</code>
                    </pre>
                  </ScrollArea>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

