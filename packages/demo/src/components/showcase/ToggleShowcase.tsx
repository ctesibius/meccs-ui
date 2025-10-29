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
  Button
} from "@meccs-ui/core";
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
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Default Variant</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Default Toggle",
                  code: `import { Toggle } from "@meccs-ui/core";

<Toggle>Toggle</Toggle>
<Toggle>Active Toggle</Toggle>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Toggle>Toggle</Toggle>
              <Toggle defaultPressed>Toggled</Toggle>
            </div>
          </div>

          <Separator />

          {/* Outline Variant */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Outline Variant</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Outline Toggle",
                  code: `import { Toggle } from "@meccs-ui/core";

<Toggle variant="outline">Outline Toggle</Toggle>
<Toggle variant="outline" defaultPressed>Toggled</Toggle>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-wrap gap-3">
              <Toggle variant="outline">Outline Toggle</Toggle>
              <Toggle variant="outline" defaultPressed>Toggled</Toggle>
            </div>
          </div>

          <Separator />

          {/* Toggle Sizes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Toggle Sizes</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Toggle Sizes",
                  code: `import { Toggle } from "@meccs-ui/core";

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
            <div className="flex flex-wrap items-center gap-3">
              <Toggle size="sm">Small</Toggle>
              <Toggle size="default">Default</Toggle>
              <Toggle size="lg">Large</Toggle>
            </div>
          </div>

          <Separator />

          {/* Icon Toggles */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Icon Toggles</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Icon Toggles",
                  code: `import { Toggle } from "@meccs-ui/core";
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
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Toggle Group - Single Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Toggle Group (Single)</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Toggle Group Single Selection",
                  code: `import { ToggleGroup, ToggleGroupItem } from "@meccs-ui/core";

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
          </div>

          <Separator />

          {/* Toggle Group - Multiple Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Toggle Group (Multiple)</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Toggle Group Multiple Selection",
                  code: `import { ToggleGroup, ToggleGroupItem } from "@meccs-ui/core";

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
          </div>

          <Separator />

          {/* Toggle Group with Text */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Toggle Group with Text</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Toggle Group with Text",
                  code: `import { ToggleGroup, ToggleGroupItem } from "@meccs-ui/core";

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
            <div className="flex gap-3">
              <ToggleGroup type="single" defaultValue="week">
                <ToggleGroupItem value="day">Day</ToggleGroupItem>
                <ToggleGroupItem value="week">Week</ToggleGroupItem>
                <ToggleGroupItem value="month">Month</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>

          <Separator />

          {/* Theme Toggle Example */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Theme Toggle</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Theme Toggle",
                  code: `import { Toggle } from "@meccs-ui/core";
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

