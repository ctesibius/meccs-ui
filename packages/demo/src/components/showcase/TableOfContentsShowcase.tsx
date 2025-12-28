import { useState } from "react";
import { TableOfContents, TOCItem, Button, Card, CardHeader, CardTitle, CardContent, Dialog, DialogContent, DialogHeader, DialogTitle, ScrollArea } from "@ctesibius/meccs-ui";
import { Code } from "lucide-react";

export const TableOfContentsShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Manual TOC items example
  const manualItems: TOCItem[] = [
    {
      id: "introduction",
      label: "Introduction",
      level: 1,
    },
    {
      id: "getting-started",
      label: "Getting Started",
      level: 1,
      children: [
        {
          id: "installation",
          label: "Installation",
          level: 2,
        },
        {
          id: "configuration",
          label: "Configuration",
          level: 2,
        },
      ],
    },
    {
      id: "features",
      label: "Features",
      level: 1,
      children: [
        {
          id: "auto-detection",
          label: "Auto Detection",
          level: 2,
        },
        {
          id: "scroll-spy",
          label: "Scroll Spy",
          level: 2,
        },
        {
          id: "customization",
          label: "Customization",
          level: 2,
          children: [
            {
              id: "styling",
              label: "Styling",
              level: 3,
            },
            {
              id: "behavior",
              label: "Behavior",
              level: 3,
            },
          ],
        },
      ],
    },
    {
      id: "api-reference",
      label: "API Reference",
      level: 1,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Manual Items Example */}
      <Card className="shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Manual Items</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Table of Contents with Manual Items",
                  code: `import { TableOfContents, TOCItem } from "@ctesibius/meccs-ui";

const items: TOCItem[] = [
  {
    id: "introduction",
    label: "Introduction",
    level: 1,
  },
  {
    id: "getting-started",
    label: "Getting Started",
    level: 1,
    children: [
      {
        id: "installation",
        label: "Installation",
        level: 2,
      },
    ],
  },
];

<TableOfContents items={items} />`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">TOC Component</h3>
              <div className="border border-border rounded-lg p-4 bg-card">
                <TableOfContents
                  items={manualItems}
                  activeId={activeId}
                  onActiveChange={setActiveId}
                  className="h-64"
                />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Content Sections</h3>
              <div className="space-y-8">
                {manualItems.map((item) => (
                  <div key={item.id} id={item.id} className="scroll-mt-20">
                    <h2 className="text-2xl font-bold mb-4">{item.label}</h2>
                    <p className="text-muted-foreground">
                      This is the content for {item.label.toLowerCase()}. Scroll to see the TOC update.
                    </p>
                    {item.children?.map((child) => (
                      <div key={child.id} id={child.id} className="scroll-mt-20 mt-6">
                        <h3 className="text-xl font-semibold mb-3">{child.label}</h3>
                        <p className="text-muted-foreground">
                          Content for {child.label.toLowerCase()}.
                        </p>
                        {child.children?.map((grandchild) => (
                          <div key={grandchild.id} id={grandchild.id} className="scroll-mt-20 mt-4">
                            <h4 className="text-lg font-medium mb-2">{grandchild.label}</h4>
                            <p className="text-muted-foreground text-sm">
                              Content for {grandchild.label.toLowerCase()}.
                            </p>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-Detect Example */}
      <Card className="shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Auto-Detect Headings</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Table of Contents with Auto-Detection",
                  code: `import { TableOfContents } from "@ctesibius/meccs-ui";

<TableOfContents
  autoDetect={true}
  headingSelector="h1, h2, h3"
  enableScrollSpy={true}
/>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-sm font-medium">TOC Component (Auto-Detect)</h3>
              <div className="border border-border rounded-lg p-4 bg-card">
                <TableOfContents
                  autoDetect={true}
                  headingSelector="h1, h2, h3"
                  enableScrollSpy={true}
                  className="h-64"
                />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Content with Headings</h3>
              <div className="space-y-8">
                <section id="interactive-isometric-grid" className="scroll-mt-20">
                  <h1>Interactive isometric grid</h1>
                  <p className="text-muted-foreground mt-4">
                    This section demonstrates auto-detection of headings. The TOC will automatically
                    detect and list all h1, h2, and h3 headings on this page.
                  </p>
                </section>

                <section id="installation" className="scroll-mt-20">
                  <h2>Installation</h2>
                  <p className="text-muted-foreground mt-4">
                    Install the component using your preferred package manager.
                  </p>
                </section>

                <section id="usage" className="scroll-mt-20">
                  <h2>Usage</h2>
                  <p className="text-muted-foreground mt-4">
                    Use the component in your application.
                  </p>
                  <section id="basic-usage" className="scroll-mt-20 mt-6">
                    <h3>Basic Usage</h3>
                    <p className="text-muted-foreground mt-2 text-sm">
                      Basic usage example.
                    </p>
                  </section>
                  <section id="advanced-usage" className="scroll-mt-20 mt-6">
                    <h3>Advanced Usage</h3>
                    <p className="text-muted-foreground mt-2 text-sm">
                      Advanced usage example.
                    </p>
                  </section>
                </section>

                <section id="features" className="scroll-mt-20">
                  <h2>Features</h2>
                  <p className="text-muted-foreground mt-4">
                    Key features of the component.
                  </p>
                </section>

                <section id="api-reference" className="scroll-mt-20">
                  <h2>API Reference</h2>
                  <p className="text-muted-foreground mt-4">
                    Complete API documentation.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Controlled Active State Example */}
      <Card className="shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Controlled Active State</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setCurrentCodeModal({
                  title: "Table of Contents with Controlled Active State",
                  code: `import { TableOfContents, TOCItem } from "@ctesibius/meccs-ui";
import { useState } from "react";

const [activeId, setActiveId] = useState<string | null>("installation");

<TableOfContents
  items={items}
  activeId={activeId}
  onActiveChange={setActiveId}
  enableScrollSpy={false}
/>`
                });
                setCodeModalOpen(true);
              }}
            >
              <Code className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Use the controlled <code className="px-1 py-0.5 bg-muted rounded">activeId</code> prop
              to manually control which section is highlighted. This overrides scroll spy.
            </p>
            <div className="border border-border rounded-lg p-4 bg-card">
              <TableOfContents
                items={manualItems}
                activeId="features"
                enableScrollSpy={false}
                className="h-48"
              />
            </div>
          </div>
        </CardContent>
      </Card>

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

