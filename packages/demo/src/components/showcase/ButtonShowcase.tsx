import { useState } from "react";
import { Button, Separator, Dialog, DialogContent, DialogHeader, DialogTitle, ScrollArea, Card, CardHeader, CardTitle, CardContent } from "@ctesibius/meccs-ui";
import { Code, Copy, ChevronRight, Settings, Bell, MoreHorizontal, Mail, Printer, Share, Download, Upload, Save, Plus } from "lucide-react";
import { toast } from "sonner";

export const ButtonShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Primary Actions */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Primary Actions</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Primary Actions",
                  code: `<Button>Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="success">Success</Button>
<Button variant="warning">Warning</Button>
<Button variant="info">Info</Button>`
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
              <Button>Default</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="success">Success</Button>
              <Button variant="warning">Warning</Button>
              <Button variant="info">Info</Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Icon Buttons */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Icon Buttons</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Icon Buttons",
                  code: `<Button leftIcon={<Plus className="h-4 w-4" />}>Add Item</Button>
<Button rightIcon={<ChevronRight className="h-4 w-4" />}>Next</Button>
<Button size="icon"><Settings className="h-4 w-4" /></Button>
<Button variant="secondary" size="icon"><Bell className="h-4 w-4" /></Button>
<Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            </CardHeader>
            <CardContent>
            <div className="flex flex-wrap gap-3 items-center">
              <Button leftIcon={<Plus className="h-4 w-4" />}>Add Item</Button>
              <Button rightIcon={<ChevronRight className="h-4 w-4" />}>Next</Button>
              <Button size="icon"><Settings className="h-4 w-4" /></Button>
              <Button variant="secondary" size="icon"><Bell className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Sizes */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Sizes</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Button Sizes",
                  code: `<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>`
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
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Specialized */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Specialized</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Specialized Actions",
                  code: `<Button leftIcon={<Mail className="h-4 w-4" />}>Email</Button>
<Button leftIcon={<Printer className="h-4 w-4" />}>Print</Button>
<Button leftIcon={<Share className="h-4 w-4" />}>Share</Button>
<Button leftIcon={<Download className="h-4 w-4" />}>Download</Button>
<Button leftIcon={<Upload className="h-4 w-4" />}>Upload</Button>
<Button leftIcon={<Save className="h-4 w-4" />}>Save</Button>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            </CardHeader>
            <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button leftIcon={<Mail className="h-4 w-4" />}>Email</Button>
              <Button leftIcon={<Printer className="h-4 w-4" />}>Print</Button>
              <Button leftIcon={<Share className="h-4 w-4" />}>Share</Button>
              <Button leftIcon={<Download className="h-4 w-4" />}>Download</Button>
              <Button leftIcon={<Upload className="h-4 w-4" />}>Upload</Button>
              <Button leftIcon={<Save className="h-4 w-4" />}>Save</Button>
            </div>
            </CardContent>
          </Card>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" variant="thick" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Secondary Actions */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Secondary Actions</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Secondary Actions",
                  code: `<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`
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
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Round Buttons */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Round Buttons</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Round Buttons",
                  code: `<Button className="rounded-full">Round Default</Button>
<Button variant="secondary" className="rounded-full">Round Secondary</Button>
<Button variant="outline" className="rounded-full">Round Outline</Button>
<Button variant="ghost" className="rounded-full">Round Ghost</Button>
<Button size="icon" className="rounded-full"><Settings className="h-4 w-4" /></Button>`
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
              <Button className="rounded-full">Round Default</Button>
              <Button variant="secondary" className="rounded-full">Round Secondary</Button>
              <Button variant="outline" className="rounded-full">Round Outline</Button>
              <Button variant="ghost" className="rounded-full">Round Ghost</Button>
              <Button size="icon" className="rounded-full"><Settings className="h-4 w-4" /></Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Loading States */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Loading States</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Loading States",
                  code: `<Button isLoading>Loading...</Button>
<Button variant="secondary" isLoading>Processing</Button>
<Button variant="outline" isLoading>Submitting</Button>`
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
              <Button isLoading>Loading...</Button>
              <Button variant="secondary" isLoading>Processing</Button>
              <Button variant="outline" isLoading>Submitting</Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Social/Auth */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Social & Auth</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Social & Auth",
                  code: `<Button variant="secondary" leftIcon={<span className="text-sm font-bold">G</span>}>Login with Google</Button>
<Button variant="secondary" leftIcon={<span className="text-sm font-bold">f</span>}>Login with Facebook</Button>
<Button variant="secondary" leftIcon={<span className="text-sm font-bold">X</span>}>Login with X</Button>
<Button variant="secondary" leftIcon={<span className="text-sm font-bold">O</span>}>Login with GitHub</Button>`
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
              <Button variant="secondary" leftIcon={<span className="text-sm font-bold">G</span>}>Login with Google</Button>
              <Button variant="secondary" leftIcon={<span className="text-sm font-bold">f</span>}>Login with Facebook</Button>
              <Button variant="secondary" leftIcon={<span className="text-sm font-bold">X</span>}>Login with X</Button>
              <Button variant="secondary" leftIcon={<span className="text-sm font-bold">O</span>}>Login with GitHub</Button>
            </div>
            </CardContent>
          </Card>

          <Separator variant="thick" />

          {/* Segmented Control */}
          <Card className="glass">
            <CardHeader>
            <div className="flex items-center justify-between">
                <CardTitle>Segmented Control</CardTitle>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Segmented Control",
                  code: `<div className="inline-flex gap-0.5 p-0.5 bg-muted rounded-lg">
  <Button size="sm" active activeVariant="primary">Left</Button>
  <Button size="sm">Center</Button>
  <Button size="sm">Right</Button>
</div>

// Alternative variants
<Button size="sm" active activeVariant="accent">Option 1</Button>
<Button size="sm">Option 2</Button>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            </CardHeader>
            <CardContent>
            <div className="inline-flex gap-0.5 p-0.5 bg-muted rounded-lg">
              <Button size="sm" active activeVariant="primary">Left</Button>
              <Button size="sm">Center</Button>
              <Button size="sm">Right</Button>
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

