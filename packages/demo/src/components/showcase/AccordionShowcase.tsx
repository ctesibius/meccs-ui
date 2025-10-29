import { useState } from "react";
import { Button, Accordion, AccordionContent, AccordionItem, AccordionTrigger, Separator, Dialog, DialogContent, DialogHeader, DialogTitle, ScrollArea } from "@meccs-ui/core";
import { Code } from "lucide-react";
import { Settings, Shield } from "lucide-react";
import { toast } from "sonner";

export const AccordionShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Showcase with all variants */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Chevron Right */}
          <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">With Chevron</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Chevron",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Separator />
          <Accordion type="single" collapsible indicatorPosition="right">
            <AccordionItem value="item-1">
              <AccordionTrigger value="item-1">Is it accessible?</AccordionTrigger>
              <AccordionContent value="item-1">
                <p className="text-sm">Yes. It adheres to the WAI-ARIA design pattern.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger value="item-2">Is it styled?</AccordionTrigger>
              <AccordionContent value="item-2">
                <p className="text-sm">Yes. It comes with default styles that matches the other components.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Chevron Left */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">With Left Chevron</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Left Chevron",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible indicatorPosition="left">
  <AccordionItem value="item-1">
    <AccordionTrigger>How can I customize?</AccordionTrigger>
    <AccordionContent>
      You can customize themes, colors, and layouts.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Separator />
          <Accordion type="single" collapsible indicatorPosition="left">
            <AccordionItem value="left-1">
              <AccordionTrigger value="left-1">How can I customize?</AccordionTrigger>
              <AccordionContent value="left-1">
                You can customize themes, colors, and layouts.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="left-2">
              <AccordionTrigger value="left-2">Is it responsive?</AccordionTrigger>
              <AccordionContent value="left-2">
                Yes. It works perfectly on all screen sizes.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Plus-Minus Right */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">With Plus-Minus</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Plus-Minus",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible indicatorType="plus-minus">
  <AccordionItem value="item-1">
    <AccordionTrigger>What's included?</AccordionTrigger>
    <AccordionContent>
      A complete set of accessible components.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Accordion type="single" collapsible indicatorType="plus-minus">
            <AccordionItem value="plus-1">
              <AccordionTrigger value="plus-1">What's included?</AccordionTrigger>
              <AccordionContent value="plus-1">
                A complete set of accessible components.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="plus-2">
              <AccordionTrigger value="plus-2">Can I use it for free?</AccordionTrigger>
              <AccordionContent value="plus-2">
                Yes. It's open source and free to use.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Plus-Minus Left */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">With Left Plus-Minus</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Left Plus-Minus",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible indicatorType="plus-minus" indicatorPosition="left">
  <AccordionItem value="item-1">
    <AccordionTrigger>Setup steps</AccordionTrigger>
    <AccordionContent>
      Simple installation process.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Accordion type="single" collapsible indicatorType="plus-minus" indicatorPosition="left">
            <AccordionItem value="pm-left-1">
              <AccordionTrigger value="pm-left-1">Setup steps</AccordionTrigger>
              <AccordionContent value="pm-left-1">
                Simple installation process.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="pm-left-2">
              <AccordionTrigger value="pm-left-2">Documentation</AccordionTrigger>
              <AccordionContent value="pm-left-2">
                Comprehensive guides and examples.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* With Icon */}
          <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">With Icon</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Icons",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";
import { Settings, Shield } from "lucide-react";

<Accordion type="single" collapsible showIcon>
  <AccordionItem value="item-1">
    <AccordionTrigger icon={Settings}>Settings</AccordionTrigger>
    <AccordionContent>Configure your preferences.</AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Accordion type="single" collapsible showIcon>
            <AccordionItem value="icon-1">
              <AccordionTrigger value="icon-1" icon={Settings}>Settings</AccordionTrigger>
              <AccordionContent value="icon-1">
                Configure your application preferences.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="icon-2">
              <AccordionTrigger value="icon-2" icon={Shield}>Security</AccordionTrigger>
              <AccordionContent value="icon-2">
                Manage security and privacy settings.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* With Sub-header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">With Sub-header</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Sub-header",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger subHeader="Manage your connected services">
      Connected Accounts
    </AccordionTrigger>
    <AccordionContent>
      Link and manage your social accounts.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Accordion type="single" collapsible>
            <AccordionItem value="sub-1">
              <AccordionTrigger value="sub-1" subHeader="Manage your linked accounts">Connected Accounts</AccordionTrigger>
              <AccordionContent value="sub-1">
                Link and manage your social and work accounts.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="sub-2">
              <AccordionTrigger value="sub-2" subHeader="Configure alerts and updates">Notifications</AccordionTrigger>
              <AccordionContent value="sub-2">
                Set up your notification preferences.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Ghost Variant */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Ghost Variant</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Ghost Accordion",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible variant="ghost">
  <AccordionItem value="item-1">
    <AccordionTrigger>Minimal appearance</AccordionTrigger>
    <AccordionContent>
      The ghost variant has no hover background.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Accordion type="single" collapsible variant="ghost">
            <AccordionItem value="ghost-1">
              <AccordionTrigger value="ghost-1">Minimal appearance</AccordionTrigger>
              <AccordionContent value="ghost-1">
                The ghost variant has no hover background for a clean look.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="ghost-2">
              <AccordionTrigger value="ghost-2">Perfect for subtle UI</AccordionTrigger>
              <AccordionContent value="ghost-2">
                Great for sidebars and compact spaces.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Divider Variant */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Divider Variant</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Divider Accordion",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@meccs-ui/core";

<Accordion type="single" collapsible variant="divider">
  <AccordionItem value="item-1">
    <AccordionTrigger>Primary color accent</AccordionTrigger>
    <AccordionContent>
      Features a left border in your brand color.
    </AccordionContent>
  </AccordionItem>
</Accordion>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
          <Accordion type="single" collapsible variant="divider">
            <AccordionItem value="div-1">
              <AccordionTrigger value="div-1">Primary color accent</AccordionTrigger>
              <AccordionContent value="div-1">
                Features a left border in your brand color for emphasis.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="div-2">
              <AccordionTrigger value="div-2">Great for key content</AccordionTrigger>
              <AccordionContent value="div-2">
                Highlights important sections and calls attention.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
                    <Code className="h-4 w-4" />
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

