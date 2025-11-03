import { useState } from "react";
import { Button, Accordion, AccordionContent, AccordionItem, AccordionTrigger, Separator, Dialog, DialogContent, DialogHeader, DialogTitle, ScrollArea, Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";
import { Code } from "lucide-react";
import { Settings, Shield, FileText, Package } from "lucide-react";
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
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>With Chevron</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Chevron",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
          <Accordion type="single" collapsible indicatorPosition="right">
            <AccordionItem value="item-1" className="border-b border-border">
              <AccordionTrigger value="item-1">Is it accessible?</AccordionTrigger>
              <AccordionContent value="item-1">
                Yes. It adheres to the WAI-ARIA design pattern.
                <Accordion type="single" collapsible indicatorPosition="right" defaultValue="nested-1">
                  <AccordionItem value="nested-1">
                    <AccordionTrigger value="nested-1">What standards?</AccordionTrigger>
                    <AccordionContent value="nested-1">
                      Follows ARIA 1.1 guidelines for accordion patterns.
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="nested-2">
                    <AccordionTrigger value="nested-2">Keyboard navigation?</AccordionTrigger>
                    <AccordionContent value="nested-2">
                      Full keyboard support with arrow keys and Enter/Space.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-b border-border">
              <AccordionTrigger value="item-2">Is it styled?</AccordionTrigger>
              <AccordionContent value="item-2">
                Yes. It comes with default styles that matches the other components.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
            </CardContent>
          </Card>

        {/* Chevron Left */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>With Left Chevron</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Left Chevron",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible indicatorPosition="left">
                <AccordionItem value="left-1" className="border-b border-border">
                  <AccordionTrigger value="left-1">How can I customize?</AccordionTrigger>
                  <AccordionContent value="left-1">
                    You can customize themes, colors, and layouts.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="left-2" className="border-b border-border">
                  <AccordionTrigger value="left-2">Is it responsive?</AccordionTrigger>
                  <AccordionContent value="left-2">
                    Yes. It works perfectly on all screen sizes.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

        {/* Plus-Minus Right */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>With Plus-Minus</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Plus-Minus",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible indicatorType="plus-minus">
                <AccordionItem value="plus-1" className="border-b border-border">
                  <AccordionTrigger value="plus-1">What's included?</AccordionTrigger>
                  <AccordionContent value="plus-1">
                    A complete set of accessible components.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="plus-2" className="border-b border-border">
                  <AccordionTrigger value="plus-2">Can I use it for free?</AccordionTrigger>
                  <AccordionContent value="plus-2">
                    Yes. It's open source and free to use.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

        {/* Plus-Minus Left */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>With Left Plus-Minus</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Left Plus-Minus",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible indicatorType="plus-minus" indicatorPosition="left">
                <AccordionItem value="pm-left-1" className="border-b border-border">
                  <AccordionTrigger value="pm-left-1">Setup steps</AccordionTrigger>
                  <AccordionContent value="pm-left-1">
                    Simple installation process.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="pm-left-2" className="border-b border-border">
                  <AccordionTrigger value="pm-left-2">Documentation</AccordionTrigger>
                  <AccordionContent value="pm-left-2">
                    Comprehensive guides and examples.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* With Icon */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>With Icon</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Icons",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";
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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible showIcon>
                <AccordionItem value="icon-1" className="border-b border-border">
                  <AccordionTrigger value="icon-1" icon={Settings}>Settings</AccordionTrigger>
                  <AccordionContent value="icon-1">
                    Configure your application preferences.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="icon-2" className="border-b border-border">
                  <AccordionTrigger value="icon-2" icon={Shield}>Security</AccordionTrigger>
                  <AccordionContent value="icon-2">
                    Manage security and privacy settings.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

        {/* With Sub-header */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>With Sub-header</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Accordion with Sub-header",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible>
                <AccordionItem value="sub-1" className="border-b border-border">
                  <AccordionTrigger value="sub-1" subHeader="Manage your linked accounts">Connected Accounts</AccordionTrigger>
                  <AccordionContent value="sub-1">
                    Link and manage your social and work accounts.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="sub-2" className="border-b border-border">
                  <AccordionTrigger value="sub-2" subHeader="Configure alerts and updates">Notifications</AccordionTrigger>
                  <AccordionContent value="sub-2">
                    Set up your notification preferences.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

        {/* Ghost Variant */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>Ghost Variant</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Ghost Accordion",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible variant="ghost">
                <AccordionItem value="ghost-1">
                  <AccordionTrigger value="ghost-1">Minimal appearance</AccordionTrigger>
                  <AccordionContent value="ghost-1">
                    The ghost variant has no hover background for a clean look.
                    <Accordion type="single" collapsible variant="ghost" defaultValue="ghost-nested-1">
                      <AccordionItem value="ghost-nested-1">
                        <AccordionTrigger value="ghost-nested-1">Nested item</AccordionTrigger>
                        <AccordionContent value="ghost-nested-1">
                          Nested items indent automatically to show hierarchy.
                        </AccordionContent>
                      </AccordionItem>
                      <AccordionItem value="ghost-nested-2">
                        <AccordionTrigger value="ghost-nested-2">Another nested</AccordionTrigger>
                        <AccordionContent value="ghost-nested-2">
                          Indentation matches the trigger level.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="ghost-2">
                  <AccordionTrigger value="ghost-2">Perfect for subtle UI</AccordionTrigger>
                  <AccordionContent value="ghost-2">
                    Great for sidebars and compact spaces.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

        {/* Divider Variant */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>Divider Variant</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Divider Accordion",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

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
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible variant="divider">
                <AccordionItem value="div-1">
                  <AccordionTrigger value="div-1">Primary color accent</AccordionTrigger>
                  <AccordionContent value="div-1">
                    Features a left border in your brand color for emphasis.
                    <Accordion type="single" collapsible variant="divider" defaultValue="div-nested-1">
                      <AccordionItem value="div-nested-1">
                        <AccordionTrigger value="div-nested-1">Nested with divider</AccordionTrigger>
                        <AccordionContent value="div-nested-1">
                          Nested items inherit the divider variant and indent properly.
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="div-2">
                  <AccordionTrigger value="div-2">Great for key content</AccordionTrigger>
                  <AccordionContent value="div-2">
                    Highlights important sections and calls attention.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

        {/* Tree Variant */}
          <Card className="shadow-md">
            <CardHeader>
          <div className="flex items-center justify-between">
                <CardTitle>Tree Variant</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Tree Accordion - Automatic Indentation",
                  code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@ctesibius/meccs-ui";

// Tree variant automatically handles indentation for infinite nesting levels
// Just nest AccordionItem components - indentation and selected-state styling are built in!

<Accordion type="single" collapsible variant="tree" indicatorPosition="right" showIcon defaultValue="sales">
  <AccordionItem value="sales">
    <AccordionTrigger value="sales" icon={FileText}>Sales</AccordionTrigger>
    <AccordionContent value="sales">
      {/* Level 1 - automatically indented */}
      <Accordion type="single" collapsible variant="tree" defaultValue="quotes">
        <AccordionItem value="quotes">
          <AccordionTrigger value="quotes">Quotes</AccordionTrigger>
          <AccordionContent value="quotes">
            {/* Level 2 - automatically indented further */}
            <Accordion type="single" collapsible variant="tree" defaultValue="draft-quotes">
              <AccordionItem value="draft-quotes">
                <AccordionTrigger value="draft-quotes">Draft Quotes</AccordionTrigger>
                <AccordionContent value="draft-quotes">
                  {/* Level 3 - automatically indented even further */}
                  <Accordion type="single" collapsible variant="tree" defaultValue="new-drafts">
                    <AccordionItem value="new-drafts">
                      <AccordionTrigger value="new-drafts">New Drafts</AccordionTrigger>
                      <AccordionContent value="new-drafts">
                        <p>Content here - indentation handled automatically!</p>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="orders">
          <AccordionTrigger value="orders">Orders</AccordionTrigger>
          <AccordionContent value="orders">
            <p>View and manage orders.</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </AccordionContent>
  </AccordionItem>
</Accordion>

// Indentation formula: 36px base + (level - 1) × 24px
// Works for infinite nesting levels!`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
            </CardHeader>
            <CardContent>
          <Accordion type="single" collapsible variant="tree" indicatorPosition="right" showIcon defaultValue="tree-sales">
            <AccordionItem value="tree-sales">
              <AccordionTrigger value="tree-sales" icon={FileText}>Sales</AccordionTrigger>
              <AccordionContent value="tree-sales">
                <Accordion type="single" collapsible variant="tree" indicatorPosition="right" defaultValue="tree-quotes">
                  <AccordionItem value="tree-quotes">
                    <AccordionTrigger value="tree-quotes">Quotes</AccordionTrigger>
                    <AccordionContent value="tree-quotes">
                      <Accordion type="single" collapsible variant="tree" indicatorPosition="right" defaultValue="tree-quotes-draft">
                        <AccordionItem value="tree-quotes-draft">
                          <AccordionTrigger value="tree-quotes-draft">Draft Quotes</AccordionTrigger>
                          <AccordionContent value="tree-quotes-draft">
                            <Accordion type="single" collapsible variant="tree" indicatorPosition="right" defaultValue="tree-quotes-draft-new">
                              <AccordionItem value="tree-quotes-draft-new">
                                <AccordionTrigger value="tree-quotes-draft-new">New Drafts</AccordionTrigger>
                                <AccordionContent value="tree-quotes-draft-new">
                                  <p className="text-sm">Recently created draft quotes.</p>
                                </AccordionContent>
                              </AccordionItem>
                              <AccordionItem value="tree-quotes-draft-in-progress">
                                <AccordionTrigger value="tree-quotes-draft-in-progress">In Progress</AccordionTrigger>
                                <AccordionContent value="tree-quotes-draft-in-progress">
                                  <p className="text-sm">Draft quotes currently being edited.</p>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="tree-quotes-sent">
                          <AccordionTrigger value="tree-quotes-sent">Sent Quotes</AccordionTrigger>
                          <AccordionContent value="tree-quotes-sent">
                            <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                              <AccordionItem value="tree-quotes-sent-pending">
                                <AccordionTrigger value="tree-quotes-sent-pending">Pending Response</AccordionTrigger>
                                <AccordionContent value="tree-quotes-sent-pending">
                                  <p className="text-sm">Quotes awaiting customer response.</p>
                                </AccordionContent>
                              </AccordionItem>
                              <AccordionItem value="tree-quotes-sent-followup">
                                <AccordionTrigger value="tree-quotes-sent-followup">Follow-up Required</AccordionTrigger>
                                <AccordionContent value="tree-quotes-sent-followup">
                                  <p className="text-sm">Quotes that need follow-up action.</p>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="tree-orders">
                    <AccordionTrigger value="tree-orders">Orders</AccordionTrigger>
                    <AccordionContent value="tree-orders">
                      <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                        <AccordionItem value="tree-orders-active">
                          <AccordionTrigger value="tree-orders-active">Active Orders</AccordionTrigger>
                          <AccordionContent value="tree-orders-active">
                            <p className="text-sm">Orders currently in processing.</p>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="tree-orders-completed">
                          <AccordionTrigger value="tree-orders-completed">Completed Orders</AccordionTrigger>
                          <AccordionContent value="tree-orders-completed">
                            <p className="text-sm">Successfully fulfilled orders.</p>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="tree-products">
              <AccordionTrigger value="tree-products" icon={Package}>Products</AccordionTrigger>
              <AccordionContent value="tree-products">
                <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                  <AccordionItem value="tree-items">
                    <AccordionTrigger value="tree-items">Items</AccordionTrigger>
                    <AccordionContent value="tree-items">
                      <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                        <AccordionItem value="tree-items-active">
                          <AccordionTrigger value="tree-items-active">Active Items</AccordionTrigger>
                          <AccordionContent value="tree-items-active">
                            <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                              <AccordionItem value="tree-items-active-featured">
                                <AccordionTrigger value="tree-items-active-featured">Featured Items</AccordionTrigger>
                                <AccordionContent value="tree-items-active-featured">
                                  <p className="text-sm">Prominently featured product items.</p>
                                </AccordionContent>
                              </AccordionItem>
                              <AccordionItem value="tree-items-active-regular">
                                <AccordionTrigger value="tree-items-active-regular">Regular Items</AccordionTrigger>
                                <AccordionContent value="tree-items-active-regular">
                                  <p className="text-sm">Standard active product items.</p>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="tree-items-archived">
                          <AccordionTrigger value="tree-items-archived">Archived Items</AccordionTrigger>
                          <AccordionContent value="tree-items-archived">
                            <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                              <AccordionItem value="tree-items-archived-old">
                                <AccordionTrigger value="tree-items-archived-old">Old Items</AccordionTrigger>
                                <AccordionContent value="tree-items-archived-old">
                                  <p className="text-sm">Items archived due to age.</p>
                                </AccordionContent>
                              </AccordionItem>
                              <AccordionItem value="tree-items-archived-discontinued">
                                <AccordionTrigger value="tree-items-archived-discontinued">Discontinued</AccordionTrigger>
                                <AccordionContent value="tree-items-archived-discontinued">
                                  <p className="text-sm">Items no longer in production.</p>
                                </AccordionContent>
                              </AccordionItem>
                            </Accordion>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="tree-variants">
                    <AccordionTrigger value="tree-variants">Variants</AccordionTrigger>
                    <AccordionContent value="tree-variants">
                      <Accordion type="single" collapsible variant="tree" indicatorPosition="right">
                        <AccordionItem value="tree-variants-size">
                          <AccordionTrigger value="tree-variants-size">Size Variants</AccordionTrigger>
                          <AccordionContent value="tree-variants-size">
                            <p className="text-sm">Product variants by size.</p>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="tree-variants-color">
                          <AccordionTrigger value="tree-variants-color">Color Variants</AccordionTrigger>
                          <AccordionContent value="tree-variants-color">
                            <p className="text-sm">Product variants by color.</p>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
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
