import { useState } from "react";
import {
  Input,
  Label,
  Button,
  Separator,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea
} from "@meccs-ui/core";
import { Code, Copy, Search, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

export const InputShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Input Sizes */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Input Sizes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input Sizes</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input Sizes",
                  code: `import { Input } from "@meccs-ui/core";

<Input placeholder="Small input" className="h-8 text-sm" />
<Input placeholder="Default input" />
<Input placeholder="Large input" className="h-11 text-base" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-3 max-w-md">
              <Input placeholder="Small input" className="h-8 text-sm" />
              <Input placeholder="Default input" />
              <Input placeholder="Large input" className="h-11 text-base" />
            </div>
          </div>

          <Separator />

          {/* Input Types */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input Types</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input Types",
                  code: `import { Input } from "@meccs-ui/core";

<Input type="email" placeholder="Email" />
<Input type="password" placeholder="Password" />
<Input type="number" placeholder="Number" />
<Input type="url" placeholder="URL" />
<Input type="tel" placeholder="Phone" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-3 max-w-md">
              <Input type="email" placeholder="Email" />
              <Input type="password" placeholder="Password" />
              <Input type="number" placeholder="Number" />
              <Input type="url" placeholder="URL" />
              <Input type="tel" placeholder="Phone" />
            </div>
          </div>

          <Separator />

          {/* Input States */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input States</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input States",
                  code: `import { Input } from "@meccs-ui/core";

<Input placeholder="Normal state" />
<Input placeholder="Disabled" disabled />
<Input placeholder="With value" defaultValue="Some value" />
<Input placeholder="Read only" readOnly value="Read only value" />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-3 max-w-md">
              <Input placeholder="Normal state" />
              <Input placeholder="Disabled" disabled />
              <Input placeholder="With value" defaultValue="Some value" />
              <Input placeholder="Read only" readOnly value="Read only" />
            </div>
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Input with Label */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input with Label</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input with Label",
                  code: `import { Input, Label } from "@meccs-ui/core";

<div className="flex flex-col gap-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="you@example.com" />
</div>

<div className="flex flex-col gap-2">
  <Label htmlFor="password">Password</Label>
  <Input id="password" type="password" />
</div>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4 max-w-md">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email-demo">Email</Label>
                <Input id="email-demo" type="email" placeholder="you@example.com" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password-demo">Password</Label>
                <Input id="password-demo" type="password" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Input with Icons */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input with Icons</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input with Icons",
                  code: `import { Input } from "@meccs-ui/core";
import { Search, Mail } from "lucide-react";

<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
  <Input placeholder="Search..." className="pl-10" />
</div>

<div className="relative">
  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
  <Input type="email" placeholder="Email" className="pl-10" />
</div>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-3 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
                <Input placeholder="Search..." className="pl-10" />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
                <Input type="email" placeholder="Email" className="pl-10" />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 dark:text-gray-400 pointer-events-none z-10" />
                <Input type="password" placeholder="Password" className="pl-10" />
              </div>
            </div>
          </div>

          <Separator />

          {/* Input with Button */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input with Button</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input with Button",
                  code: `import { Input, Button } from "@meccs-ui/core";

<div className="flex gap-2">
  <Input placeholder="Enter email" className="flex-1" />
  <Button>Subscribe</Button>
</div>

<div className="flex gap-2">
  <Input placeholder="Search..." className="flex-1" />
  <Button variant="outline">Search</Button>
</div>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-3 max-w-md">
              <div className="flex gap-2">
                <Input placeholder="Enter email" className="flex-1" />
                <Button>Subscribe</Button>
              </div>
              <div className="flex gap-2">
                <Input placeholder="Search..." className="flex-1" />
                <Button variant="outline">Search</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Search Input</h2>
            <Button size="sm" variant="outline" onClick={() => {
              setCurrentCodeModal({
                title: "Search Input",
                code: `import { Input } from "@meccs-ui/core";

<Input
  type="search"
  placeholder="Search..."
  aria-label="Search"
/>`
              });
              setCodeModalOpen(true);
            }}>
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Input
            type="search"
            placeholder="Search..."
            aria-label="Search"
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Date Input</h2>
            <Button size="sm" variant="outline" onClick={() => {
              setCurrentCodeModal({
                title: "Date Input",
                code: `import { Input } from "@meccs-ui/core";

<Input
  type="date"
  aria-label="Date"
/>`
              });
              setCodeModalOpen(true);
            }}>
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Input
            type="date"
            aria-label="Date"
          />
        </div>
      </div>

      {/* File Input */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">File Input</h2>
          <Button size="sm" variant="outline" onClick={() => {
            setCurrentCodeModal({
              title: "File Input",
              code: `import { Input } from "@meccs-ui/core";

<Input
  type="file"
  aria-label="Upload file"
/>`
            });
            setCodeModalOpen(true);
          }}>
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <div className="max-w-md">
          <Input
            type="file"
            aria-label="Upload file"
          />
        </div>
      </div>

      {/* Advanced Inputs */}
      <Separator />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Advanced Inputs</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Input with Error State */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Input with Error</Label>
              <span className="text-xs text-destructive">Email is invalid</span>
            </div>
            <Input
              type="email"
              defaultValue="invalid@gmail.com"
              aria-invalid="true"
              className="border-destructive focus-visible:ring-destructive/20"
            />
          </div>

          {/* Input with Helper Text */}
          <div className="space-y-2">
            <Label>Input with Helper Text</Label>
            <Input
              type="email"
              placeholder="Email"
            />
            <p className="text-xs text-muted-foreground">
              We'll never share your email with anyone else.
            </p>
          </div>

          {/* Input with Character Count */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Character Count</Label>
              <span className="text-xs text-muted-foreground">0/50</span>
            </div>
            <Input
              placeholder="Email"
              maxLength={50}
            />
          </div>

          {/* Required Input */}
          <div className="space-y-2">
            <Label>
              Required Field <span className="text-destructive">*</span>
            </Label>
            <Input
              type="email"
              placeholder="Email"
              required
            />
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

