import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
  Separator,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@meccs-ui/core';

const UtilityTest = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Utility Test</h1>
        <p className="text-muted-foreground">
          Test utility components
        </p>
      </div>

      {/* Resizable Panels */}
      <Card>
        <CardHeader>
          <CardTitle>Resizable Panels</CardTitle>
          <CardDescription>Drag to resize panels</CardDescription>
        </CardHeader>
        <CardContent>
          <ResizablePanelGroup direction="horizontal" className="min-h-[200px] rounded-lg border">
            <ResizablePanel defaultSize={50} minSize={30}>
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Panel 1</span>
              </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={50} minSize={30}>
              <div className="flex h-full items-center justify-center p-6">
                <span className="font-semibold">Panel 2</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </CardContent>
      </Card>

      {/* Separator */}
      <Card>
        <CardHeader>
          <CardTitle>Separator</CardTitle>
          <CardDescription>Visual dividers</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p>Content above separator</p>
            <Separator className="my-4" />
            <p>Content below separator</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Other Utility Components</CardTitle>
          <CardDescription>
            AspectRatio, ScrollArea, and other utility components are available in the library.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};

export default UtilityTest;

