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
  ScrollArea,
  Card,
  CardContent
} from "@ctesibius/meccs-ui";
import { Code, Copy, Search, Mail, Lock, User, Phone, Calendar, MapPin, DollarSign, Eye } from "lucide-react";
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
                  code: `import { Input } from "@ctesibius/meccs-ui";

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
            <Card>
              <CardContent className="flex flex-col gap-3 pt-6">
                <Input placeholder="Small input" className="h-8 text-sm" />
                <Input placeholder="Default input" />
                <Input placeholder="Large input" className="h-11 text-base" />
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Input Types */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input Types</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input Types",
                  code: `import { Input } from "@ctesibius/meccs-ui";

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
            <Card>
              <CardContent className="flex flex-col gap-3 pt-6">
                <Input type="email" placeholder="Email" />
                <Input type="password" placeholder="Password" />
                <Input type="number" placeholder="Number" />
                <Input type="url" placeholder="URL" />
                <Input type="tel" placeholder="Phone" />
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Input States */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input States</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input States",
                  code: `import { Input } from "@ctesibius/meccs-ui";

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
            <Card>
              <CardContent className="flex flex-col gap-3 pt-6">
                <Input placeholder="Normal state" />
                <Input placeholder="Disabled" disabled />
                <Input placeholder="With value" defaultValue="Some value" />
                <Input placeholder="Read only" readOnly value="Read only" />
              </CardContent>
            </Card>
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
                  code: `import { Input, Label } from "@ctesibius/meccs-ui";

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
            <Card>
              <CardContent className="flex flex-col gap-4 pt-6">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="email-demo">Email</Label>
                  <Input id="email-demo" type="email" placeholder="you@example.com" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="password-demo">Password</Label>
                  <Input id="password-demo" type="password" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Input with Icons */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input with Icons</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input with Icons",
                  code: `import { Input } from "@ctesibius/meccs-ui";
import { Search, Mail, Lock, User, Phone } from "lucide-react";

// Left icon
<div className="relative">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
  <Input placeholder="Search..." className="pl-10" />
</div>

// Left icon with email type
<div className="relative">
  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
  <Input type="email" placeholder="Email" className="pl-10" />
</div>

// Right icon (password toggle)
<div className="relative">
  <Input type="password" placeholder="Password" className="pr-10" />
  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
</div>

// Both left and right icons
<div className="relative">
  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
  <Input placeholder="Username" className="pl-10 pr-10" />
  <Phone className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
</div>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <Card>
              <CardContent className="flex flex-col gap-3 pt-6">
                {/* Left Icons */}
                <div className="relative group">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input placeholder="Search..." className="pl-10" />
                </div>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input type="email" placeholder="Email" className="pl-10" />
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input type="password" placeholder="Password" className="pl-10" />
                </div>
                <div className="relative group">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input placeholder="Username" className="pl-10" />
                </div>
                <div className="relative group">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input type="tel" placeholder="Phone number" className="pl-10" />
                </div>
                <div className="relative group">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input placeholder="Address" className="pl-10" />
                </div>
                <div className="relative group">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input type="number" placeholder="Amount" className="pl-10" />
                </div>

                {/* Right Icons */}
                <div className="relative group">
                  <Input type="password" placeholder="Password with toggle" className="pr-10" />
                  <Eye className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                </div>

                {/* Both Icons */}
                <div className="relative group">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                  <Input type="date" placeholder="Date" className="pl-10 pr-10" />
                  <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10 transition-all duration-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] group-has-[:focus-visible]:text-primary group-has-[:focus-visible]:drop-shadow-[0_0_8px_color-mix(in_oklch,var(--primary)_40%,transparent),0_2px_4px_rgba(0,0,0,0.2)] group-has-[:focus-visible]:scale-110" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Input with Button */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input with Button</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Input with Button",
                  code: `import { Input, Button } from "@ctesibius/meccs-ui";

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
            <Card>
              <CardContent className="flex flex-col gap-3 pt-6">
                <div className="flex gap-2">
                  <Input placeholder="Enter email" className="flex-1" />
                  <Button>Subscribe</Button>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="Search..." className="flex-1" />
                  <Button variant="outline">Search</Button>
                </div>
              </CardContent>
            </Card>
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
                code: `import { Input } from "@ctesibius/meccs-ui";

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
          <Card>
            <CardContent className="pt-6">
              <Input
                type="search"
                placeholder="Search..."
                aria-label="Search"
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Date Input</h2>
            <Button size="sm" variant="outline" onClick={() => {
              setCurrentCodeModal({
                title: "Date Input",
                code: `import { Input } from "@ctesibius/meccs-ui";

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
          <Card>
            <CardContent className="pt-6">
              <Input
                type="date"
                aria-label="Date"
              />
            </CardContent>
          </Card>
        </div>
      </div>

      {/* File Input */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">File Input</h2>
          <Button size="sm" variant="outline" onClick={() => {
            setCurrentCodeModal({
              title: "File Input",
              code: `import { Input } from "@ctesibius/meccs-ui";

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
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <Input
              type="file"
              aria-label="Upload file"
            />
          </CardContent>
        </Card>
      </div>

      {/* Advanced Inputs */}
      <Separator />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Advanced Inputs</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Input with Error State */}
          <Card>
            <CardContent className="space-y-2 pt-6">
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
            </CardContent>
          </Card>

          {/* Input with Helper Text */}
          <Card>
            <CardContent className="space-y-2 pt-6">
              <Label>Input with Helper Text</Label>
              <Input
                type="email"
                placeholder="Email"
              />
              <p className="text-xs text-muted-foreground">
                We'll never share your email with anyone else.
              </p>
            </CardContent>
          </Card>

          {/* Input with Character Count */}
          <Card>
            <CardContent className="space-y-2 pt-6">
              <div className="flex items-center justify-between">
                <Label>Character Count</Label>
                <span className="text-xs text-muted-foreground">0/50</span>
              </div>
              <Input
                placeholder="Email"
                maxLength={50}
              />
            </CardContent>
          </Card>

          {/* Required Input */}
          <Card>
            <CardContent className="space-y-2 pt-6">
              <Label>
                Required Field <span className="text-destructive">*</span>
              </Label>
              <Input
                type="email"
                placeholder="Email"
                required
              />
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

