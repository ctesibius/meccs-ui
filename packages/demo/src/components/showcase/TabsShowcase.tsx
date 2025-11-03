import { useState } from "react";
import { Button, Tabs, TabsList, TabsTrigger, TabsContent, Card, CardHeader, CardTitle, CardContent, Dialog, DialogContent, DialogHeader, DialogTitle, ScrollArea, Separator } from "@ctesibius/meccs-ui";
import { Code, Copy } from "lucide-react";
import { toast } from "sonner";

export const TabsShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Tabs Component */}
      <Card className="shadow-md">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Tabs Component</CardTitle>
            <Button size="sm" variant="outline" onClick={() => {
              setCurrentCodeModal({
                title: "Tabs Component",
                code: `<Tabs defaultValue="tab1" className="w-full">
  <TabsList className="grid w-full grid-cols-3">
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
              });
              setCodeModalOpen(true);
            }}>
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="tab1" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tab1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab2">Tab 2</TabsTrigger>
              <TabsTrigger value="tab3">Tab 3</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1" className="mt-4">
              <Card className="p-4">
                <p>Content for Tab 1</p>
              </Card>
            </TabsContent>
            <TabsContent value="tab2" className="mt-4">
              <Card className="p-4">
                <p>Content for Tab 2</p>
              </Card>
            </TabsContent>
            <TabsContent value="tab3" className="mt-4">
              <Card className="p-4">
                <p>Content for Tab 3</p>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Tab Variants */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-6">
          {/* Default Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Default</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Default Variant",
                    code: `<Tabs defaultValue="tab1" variant="default">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="default">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Underline Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Underline</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Underline Variant",
                    code: `<Tabs defaultValue="tab1" variant="underline">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="underline">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Enclosed Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Enclosed</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Enclosed Variant",
                    code: `<Tabs defaultValue="tab1" variant="enclosed">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="enclosed">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Soft Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Soft</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Soft Variant",
                    code: `<Tabs defaultValue="tab1" variant="soft">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="soft">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Solid Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Solid</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Solid Variant",
                    code: `<Tabs defaultValue="tab1" variant="solid">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="solid">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-6">
          {/* Line Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Line</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Line Variant",
                    code: `<Tabs defaultValue="tab1" variant="line">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="line">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Boxed Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Boxed</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Boxed Variant",
                    code: `<Tabs defaultValue="tab1" variant="boxed">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="boxed">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
            </CardContent>
          </Card>

          {/* Segmented Variant */}
          <Card className="shadow-md">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Segmented</CardTitle>
                <Button size="sm" variant="ghost" onClick={() => {
                  setCurrentCodeModal({
                    title: "Segmented Variant",
                    code: `<Tabs defaultValue="tab1" variant="segmented">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
  <TabsContent value="tab3">Content 3</TabsContent>
</Tabs>`
                  });
                  setCodeModalOpen(true);
                }}>
                  <Code className="h-3 w-3 mr-1" />
                  Code
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="tab1" variant="segmented">
                <TabsList>
                  <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                  <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                  <TabsTrigger value="tab3">Tab 3</TabsTrigger>
                </TabsList>
              </Tabs>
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

