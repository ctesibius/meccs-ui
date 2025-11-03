import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Separator,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea
} from "@ctesibius/meccs-ui";
import { Code, Copy } from "lucide-react";
import { toast } from "sonner";

export const CardShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Main Card Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Basic Card Structure */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Basic Card Structure</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Basic Card Structure",
                  code: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@ctesibius/meccs-ui";

{/* Standard card with all parts */}
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description text</CardDescription>
  </CardHeader>
  <CardContent>
    <p>This is the card content area.</p>
  </CardContent>
  <CardFooter>
    <p className="text-sm text-muted-foreground">Card footer</p>
  </CardFooter>
</Card>

{/* Card with description */}
<Card>
  <CardHeader>
    <CardTitle>Another Card</CardTitle>
    <CardDescription>With different content</CardDescription>
  </CardHeader>
  <CardContent>
    <p>More card content here.</p>
  </CardContent>
</Card>

{/* Minimal card (content only) */}
<Card>
  <CardContent className="p-6">
    <p>Minimal card with just content.</p>
  </CardContent>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                  <CardDescription>Card description text</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>This is the card content area.</p>
                </CardContent>
                <CardFooter>
                  <p className="text-sm text-muted-foreground">Card footer</p>
                </CardFooter>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Another Card</CardTitle>
                  <CardDescription>With different content</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>More card content here.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <p>Minimal card with just content.</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator variant="glow" className="bg-primary" />

          {/* Simple Color Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Simple Color Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Simple Color Variants",
                  code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* Default card */}
<Card>
  <CardHeader>
    <CardTitle>Default Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Standard card styling</p>
  </CardContent>
</Card>

{/* Primary variant */}
<Card className="bg-primary text-primary-foreground">
  <CardHeader>
    <CardTitle>Primary Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with primary background</p>
  </CardContent>
</Card>

{/* Secondary variant */}
<Card className="bg-secondary text-secondary-foreground">
  <CardHeader>
    <CardTitle>Secondary Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with secondary background</p>
  </CardContent>
</Card>

{/* Accent variant */}
<Card className="bg-accent text-accent-foreground">
  <CardHeader>
    <CardTitle>Accent Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with accent background</p>
  </CardContent>
</Card>

{/* Muted variant */}
<Card className="bg-muted text-muted-foreground">
  <CardHeader>
    <CardTitle>Muted Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with muted background</p>
  </CardContent>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Default Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Standard card styling</p>
                </CardContent>
              </Card>
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle>Primary Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with primary background</p>
                </CardContent>
              </Card>
              <Card className="bg-secondary text-secondary-foreground">
                <CardHeader>
                  <CardTitle>Secondary Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with secondary background</p>
                </CardContent>
              </Card>
              <Card className="bg-accent text-accent-foreground">
                <CardHeader>
                  <CardTitle>Accent Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with accent background</p>
                </CardContent>
              </Card>
              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle>Muted Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with muted background</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator variant="glow" className="bg-primary" />

          {/* Semantic Color Cards */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Semantic Color Cards</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Semantic Color Cards",
                  code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* Success card */}
<Card className="bg-success text-success-foreground">
  <CardHeader>
    <CardTitle>Success Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Operation completed successfully</p>
  </CardContent>
</Card>

{/* Warning card */}
<Card className="bg-warning text-warning-foreground">
  <CardHeader>
    <CardTitle>Warning Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Please review this information</p>
  </CardContent>
</Card>

{/* Destructive card */}
<Card className="bg-destructive text-destructive-foreground">
  <CardHeader>
    <CardTitle>Destructive Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Action cannot be undone</p>
  </CardContent>
</Card>

{/* Info card */}
<Card className="bg-info text-info-foreground">
  <CardHeader>
    <CardTitle>Info Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Additional information available</p>
  </CardContent>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Card className="bg-success text-success-foreground">
                <CardHeader>
                  <CardTitle>Success Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Operation completed successfully</p>
                </CardContent>
              </Card>
              <Card className="bg-warning text-warning-foreground">
                <CardHeader>
                  <CardTitle>Warning Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Please review this information</p>
                </CardContent>
              </Card>
              <Card className="bg-destructive text-destructive-foreground">
                <CardHeader>
                  <CardTitle>Destructive Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Action cannot be undone</p>
                </CardContent>
              </Card>
              <Card className="bg-info text-info-foreground">
                <CardHeader>
                  <CardTitle>Info Card</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Additional information available</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" variant="glow" className="bg-primary h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Border & Style Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Border & Style Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Border & Style Variants",
                  code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* Card with dashed border */}
<Card className="border-dashed">
  <CardHeader>
    <CardTitle>Dashed Border</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with dashed border style</p>
  </CardContent>
</Card>

{/* Card with no border */}
<Card className="border-0">
  <CardHeader>
    <CardTitle>No Border</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card without border</p>
  </CardContent>
</Card>

{/* Card with thicker border */}
<Card className="border-2">
  <CardHeader>
    <CardTitle>Thick Border</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with 2px border</p>
  </CardContent>
</Card>

{/* Card with colored border */}
<Card className="border-primary">
  <CardHeader>
    <CardTitle>Colored Border</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with primary colored border</p>
  </CardContent>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Card className="border-dashed">
                <CardHeader>
                  <CardTitle>Dashed Border</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with dashed border style</p>
                </CardContent>
              </Card>
              <Card className="border-0">
                <CardHeader>
                  <CardTitle>No Border</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card without border</p>
                </CardContent>
              </Card>
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Thick Border</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with 2px border</p>
                </CardContent>
              </Card>
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle>Colored Border</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with primary colored border</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator variant="glow" className="bg-primary" />

          {/* Shadow Variants */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Shadow Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Shadow Variants",
                  code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* No shadow */}
<Card className="shadow-none">
  <CardHeader>
    <CardTitle>No Shadow</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card without shadow</p>
  </CardContent>
</Card>

{/* Small shadow */}
<Card className="shadow-sm">
  <CardHeader>
    <CardTitle>Small Shadow</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with small shadow</p>
  </CardContent>
</Card>

{/* Medium shadow */}
<Card className="shadow-md">
  <CardHeader>
    <CardTitle>Medium Shadow</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with medium shadow</p>
  </CardContent>
</Card>

{/* Large shadow */}
<Card className="shadow-lg">
  <CardHeader>
    <CardTitle>Large Shadow</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with large shadow</p>
  </CardContent>
</Card>

{/* Extra large shadow */}
<Card className="shadow-xl">
  <CardHeader>
    <CardTitle>Extra Large Shadow</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with extra large shadow</p>
  </CardContent>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Card className="shadow-none">
                <CardHeader>
                  <CardTitle>No Shadow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card without shadow</p>
                </CardContent>
              </Card>
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle>Small Shadow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with small shadow</p>
                </CardContent>
              </Card>
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>Medium Shadow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with medium shadow</p>
                </CardContent>
              </Card>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Large Shadow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with large shadow</p>
                </CardContent>
              </Card>
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Extra Large Shadow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with extra large shadow</p>
                </CardContent>
              </Card>
            </div>
          </div>

          <Separator variant="glow" className="bg-primary" />

          {/* Glassmorphism Variants (iOS 16 Style) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Glassmorphism Variants</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Glassmorphism Variants",
                  code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* Basic glass using .glass utility */}
<Card className="glass">
  <CardHeader>
    <CardTitle>Basic Glass</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with basic glass effect</p>
  </CardContent>
</Card>

{/* Glass with stronger blur */}
<Card className="bg-background/80 backdrop-blur-xl border-border/50">
  <CardHeader>
    <CardTitle>Strong Blur</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with stronger backdrop blur</p>
  </CardContent>
</Card>

{/* Glass with border glow */}
<Card className="glass border-glow">
  <CardHeader>
    <CardTitle>Glass with Glow</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with glass effect and border glow</p>
  </CardContent>
</Card>

{/* Glass effect variant */}
<Card className="glass-effect">
  <CardHeader>
    <CardTitle>Glass Effect</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card using .glass-effect utility</p>
  </CardContent>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Card className="glass">
                <CardHeader>
                  <CardTitle>Basic Glass</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with basic glass effect</p>
                </CardContent>
              </Card>
              <Card className="bg-background/80 backdrop-blur-xl border-border/50">
                <CardHeader>
                  <CardTitle>Strong Blur</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with stronger backdrop blur</p>
                </CardContent>
              </Card>
              <Card className="glass border-glow">
                <CardHeader>
                  <CardTitle>Glass with Glow</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card with glass effect and border glow</p>
                </CardContent>
              </Card>
              <Card className="glass-effect">
                <CardHeader>
                  <CardTitle>Glass Effect</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>Card using .glass-effect utility</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Glassmorphism (iOS 16) */}
      <Separator variant="glow" className="bg-primary" />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Advanced Glassmorphism (iOS 16)</h2>
          <Button size="sm" variant="outline" onClick={() => {
            setCurrentCodeModal({
              title: "Advanced Glassmorphism (iOS 16)",
              code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* Frosted glass with higher opacity */}
<Card className="bg-card/70 backdrop-blur-2xl border border-border/30">
  <CardHeader>
    <CardTitle>Frosted Glass</CardTitle>
  </CardHeader>
  <CardContent>
    <p>iOS 16 style frosted glass effect</p>
  </CardContent>
</Card>

{/* Glass with gradient overlay */}
<Card className="bg-gradient-to-br from-background/90 to-background/60 backdrop-blur-xl border border-border/40">
  <CardHeader>
    <CardTitle>Gradient Glass</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Glass effect with gradient overlay</p>
  </CardContent>
</Card>

{/* Ultra blur iOS 16 style */}
<Card className="bg-background/60 backdrop-blur-3xl border border-border/20 shadow-lg">
  <CardHeader>
    <CardTitle>Ultra Blur</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Maximum blur intensity for iOS 16 style</p>
  </CardContent>
</Card>`
            });
            setCodeModalOpen(true);
          }}>
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Card className="bg-card/70 backdrop-blur-2xl border border-border/30">
            <CardHeader>
              <CardTitle>Frosted Glass</CardTitle>
            </CardHeader>
            <CardContent>
              <p>iOS 16 style frosted glass effect</p>
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-background/90 to-background/60 backdrop-blur-xl border border-border/40">
            <CardHeader>
              <CardTitle>Gradient Glass</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Glass effect with gradient overlay</p>
            </CardContent>
          </Card>
          <Card className="bg-background/60 backdrop-blur-3xl border border-border/20 shadow-lg">
            <CardHeader>
              <CardTitle>Ultra Blur</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Maximum blur intensity for iOS 16 style</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Interactive Card Variants */}
      <Separator variant="glow" className="bg-primary" />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Interactive Card Variants</h2>
          <Button size="sm" variant="outline" onClick={() => {
            setCurrentCodeModal({
              title: "Interactive Card Variants",
              code: `import { Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";

{/* Hover effects */}
<Card className="transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer">
  <CardHeader>
    <CardTitle>Hover Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with hover effects</p>
  </CardContent>
</Card>

{/* Clickable card */}
<Card className="transition-all hover:shadow-md active:scale-[0.98] cursor-pointer">
  <CardHeader>
    <CardTitle>Clickable Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with click interaction</p>
  </CardContent>
</Card>

{/* Focus state */}
<Card className="transition-all focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 outline-none">
  <CardHeader>
    <CardTitle>Focus Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with focus state</p>
  </CardContent>
</Card>

{/* Combined interactive */}
<Card className="transition-all hover:shadow-xl hover:border-primary focus-within:ring-2 focus-within:ring-primary cursor-pointer">
  <CardHeader>
    <CardTitle>Interactive Card</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card with hover and focus states</p>
  </CardContent>
</Card>`
            });
            setCodeModalOpen(true);
          }}>
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="transition-all hover:shadow-lg hover:scale-[1.02] cursor-pointer">
            <CardHeader>
              <CardTitle>Hover Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Card with hover effects</p>
            </CardContent>
          </Card>
          <Card className="transition-all hover:shadow-md active:scale-[0.98] cursor-pointer">
            <CardHeader>
              <CardTitle>Clickable Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Card with click interaction</p>
            </CardContent>
          </Card>
          <Card className="transition-all focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 outline-none">
            <CardHeader>
              <CardTitle>Focus Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Card with focus state</p>
            </CardContent>
          </Card>
          <Card className="transition-all hover:shadow-xl hover:border-primary focus-within:ring-2 focus-within:ring-primary cursor-pointer">
            <CardHeader>
              <CardTitle>Interactive Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Card with hover and focus states</p>
            </CardContent>
          </Card>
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

