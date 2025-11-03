import { useState } from "react";
import {
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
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
  CardContent
} from "@ctesibius/meccs-ui";
import { Code, Copy, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, AlignJustify, Moon, Sun } from "lucide-react";
import { toast } from "sonner";

export const ToggleShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Basic Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Default Variant */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Default Variant</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Default Toggle",
                    code: `import { Toggle } from "@ctesibius/meccs-ui";

<Toggle>Toggle</Toggle>
<Toggle>Active Toggle</Toggle>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Toggle>Toggle</Toggle>
                <Toggle defaultPressed>Toggled</Toggle>
              </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Outline Variant */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Outline Variant</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Outline Toggle",
                    code: `import { Toggle } from "@ctesibius/meccs-ui";

<Toggle variant="outline">Outline Toggle</Toggle>
<Toggle variant="outline" defaultPressed>Toggled</Toggle>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Toggle variant="outline">Outline Toggle</Toggle>
                <Toggle variant="outline" defaultPressed>Toggled</Toggle>
              </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Toggle Sizes */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Toggle Sizes</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Toggle Sizes",
                    code: `import { Toggle } from "@ctesibius/meccs-ui";

<Toggle size="sm">Small</Toggle>
<Toggle size="default">Default</Toggle>
<Toggle size="lg">Large</Toggle>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-3">
                <Toggle size="sm">Small</Toggle>
                <Toggle size="default">Default</Toggle>
                <Toggle size="lg">Large</Toggle>
              </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Icon Toggles */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Icon Toggles</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Icon Toggles",
                    code: `import { Toggle } from "@ctesibius/meccs-ui";
import { Bold, Italic, Underline } from "lucide-react";

<Toggle variant="outline" aria-label="Toggle bold">
  <Bold className="h-4 w-4" />
</Toggle>
<Toggle variant="outline" aria-label="Toggle italic">
  <Italic className="h-4 w-4" />
</Toggle>
<Toggle variant="outline" aria-label="Toggle underline">
  <Underline className="h-4 w-4" />
</Toggle>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Toggle variant="outline" aria-label="Toggle bold">
                  <Bold className="h-4 w-4" />
                </Toggle>
                <Toggle variant="outline" aria-label="Toggle italic">
                  <Italic className="h-4 w-4" />
                </Toggle>
                <Toggle variant="outline" aria-label="Toggle underline">
                  <Underline className="h-4 w-4" />
                </Toggle>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Toggle Group - Single Selection */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Toggle Group (Single)</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Toggle Group Single Selection",
                    code: `import { ToggleGroup, ToggleGroupItem } from "@ctesibius/meccs-ui";

<ToggleGroup type="single" defaultValue="center">
  <ToggleGroupItem value="left">
    <AlignLeft className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="center">
    <AlignCenter className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="right">
    <AlignRight className="h-4 w-4" />
  </ToggleGroupItem>
</ToggleGroup>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <ToggleGroup type="single" defaultValue="center">
                  <ToggleGroupItem value="left">
                    <AlignLeft className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="center">
                    <AlignCenter className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="right">
                    <AlignRight className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="justify">
                    <AlignJustify className="h-4 w-4" />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Toggle Group - Multiple Selection */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Toggle Group (Multiple)</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Toggle Group Multiple Selection",
                    code: `import { ToggleGroup, ToggleGroupItem } from "@ctesibius/meccs-ui";

<ToggleGroup type="multiple" defaultValue={["bold"]}>
  <ToggleGroupItem value="bold">
    <Bold className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="italic">
    <Italic className="h-4 w-4" />
  </ToggleGroupItem>
  <ToggleGroupItem value="underline">
    <Underline className="h-4 w-4" />
  </ToggleGroupItem>
</ToggleGroup>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <ToggleGroup type="multiple" defaultValue={["bold"]}>
                  <ToggleGroupItem value="bold">
                    <Bold className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="italic">
                    <Italic className="h-4 w-4" />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="underline">
                    <Underline className="h-4 w-4" />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Toggle Group with Text */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Toggle Group with Text</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Toggle Group with Text",
                    code: `import { ToggleGroup, ToggleGroupItem } from "@ctesibius/meccs-ui";

<ToggleGroup type="single" defaultValue="week">
  <ToggleGroupItem value="day">Day</ToggleGroupItem>
  <ToggleGroupItem value="week">Week</ToggleGroupItem>
  <ToggleGroupItem value="month">Month</ToggleGroupItem>
</ToggleGroup>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-3">
                <ToggleGroup type="single" defaultValue="week">
                  <ToggleGroupItem value="day">Day</ToggleGroupItem>
                  <ToggleGroupItem value="week">Week</ToggleGroupItem>
                  <ToggleGroupItem value="month">Month</ToggleGroupItem>
                </ToggleGroup>
              </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Theme Toggle Example */}
          <Card className="glass">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Theme Toggle</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setCurrentCodeModal({
                    title: "Theme Toggle",
                    code: `import { Toggle } from "@ctesibius/meccs-ui";
import { Moon, Sun } from "lucide-react";

<Toggle variant="outline" defaultPressed aria-label="Toggle theme">
  <Sun className="h-4 w-4" />
  <span className="ml-2">Light Mode</span>
</Toggle>

// Or with Moon/Sun icons
<Toggle variant="outline" aria-label="Dark mode">
  <Moon className="h-4 w-4" />
  <span className="ml-2">Dark Mode</span>
</Toggle>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-4 w-4 mr-2" />
                  View Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                <Toggle variant="outline" defaultPressed aria-label="Toggle theme">
                  <Sun className="h-4 w-4" />
                  <span className="ml-2">Light</span>
                </Toggle>
                <Toggle variant="outline" aria-label="Dark mode">
                  <Moon className="h-4 w-4" />
                  <span className="ml-2">Dark</span>
                </Toggle>
              </div>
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

