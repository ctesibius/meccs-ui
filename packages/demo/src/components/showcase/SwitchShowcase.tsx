import { useState } from "react";
import {
  Switch,
  Label,
  Card,
  Separator,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea,
  Button
} from "@ctesibius/meccs-ui";
import { Code, Copy, Moon, Sun, Bell, User } from "lucide-react";
import { toast } from "sonner";

export const SwitchShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  return (
    <div className="space-y-8">
      {/* Basic Switches */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        {/* Column 1 */}
        <div className="space-y-8">
          {/* Basic Switch */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Basic Switch</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Basic Switch",
                  code: `import { Switch } from "@ctesibius/meccs-ui";

<Switch />
<Switch defaultChecked />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Switch />
              <Switch defaultChecked />
            </div>
          </div>

          <Separator />

          {/* Switch with Label */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Switch with Label</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Switch with Label",
                  code: `import { Switch, Label } from "@ctesibius/meccs-ui";

<Label className="flex items-center gap-3">
  <Switch id="switch-1" />
  <span>Enable notifications</span>
</Label>

<Label className="flex items-center gap-3">
  <Switch id="switch-2" defaultChecked />
  <span>Enable dark mode</span>
</Label>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Label className="flex items-center gap-3 cursor-pointer">
                <Switch id="switch-1" />
                <span>Enable notifications</span>
              </Label>
              <Label className="flex items-center gap-3 cursor-pointer">
                <Switch id="switch-2" defaultChecked />
                <span>Enable dark mode</span>
              </Label>
              <Label className="flex items-center gap-3 cursor-pointer">
                <Switch id="switch-3" defaultChecked />
                <span>Auto-save</span>
              </Label>
            </div>
          </div>

          <Separator />

          {/* Switch States */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Switch States</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Switch States",
                  code: `import { Switch } from "@ctesibius/meccs-ui";

<Switch />
<Switch defaultChecked />
<Switch disabled />
<Switch defaultChecked disabled />`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Unchecked</div>
                <Switch />
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Checked</div>
                <Switch defaultChecked />
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Disabled</div>
                <Switch disabled />
              </div>
              <div className="space-y-2">
                <div className="text-sm text-muted-foreground">Checked Disabled</div>
                <Switch defaultChecked disabled />
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="hidden lg:flex items-center justify-center">
          <Separator orientation="vertical" className="h-full" />
        </div>

        {/* Column 2 */}
        <div className="space-y-8">
          {/* Switch with Icons */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Switch with Icons</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Switch with Icons",
                  code: `import { Switch, Label } from "@ctesibius/meccs-ui";
import { Sun, Moon } from "lucide-react";

<Label className="flex items-center gap-3">
  <Sun className="h-4 w-4" />
  <Switch id="theme-switch" />
  <Moon className="h-4 w-4" />
</Label>

<Label className="flex items-center gap-3">
  <Bell className="h-4 w-4" />
  <Switch id="notif-switch" defaultChecked />
  <span>Notifications</span>
</Label>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="flex flex-col gap-4">
              <Label className="flex items-center gap-3 cursor-pointer">
                <Sun className="h-4 w-4" />
                <Switch id="theme-switch" />
                <Moon className="h-4 w-4" />
              </Label>
              <Label className="flex items-center gap-3 cursor-pointer">
                <Bell className="h-4 w-4" />
                <Switch id="notif-switch" defaultChecked />
                <span>Push notifications</span>
              </Label>
              <Label className="flex items-center gap-3 cursor-pointer">
                <User className="h-4 w-4" />
                <Switch id="profile-switch" defaultChecked />
                <span>Public profile</span>
              </Label>
            </div>
          </div>

          <Separator />

          {/* Switch in Card */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Switch in Card</h2>
              <Button size="sm" variant="outline" onClick={() => {
                setCurrentCodeModal({
                  title: "Switch in Card",
                  code: `import { Switch, Label, Card } from "@ctesibius/meccs-ui";

<Card className="p-4">
  <div className="flex items-center justify-between">
    <div>
      <div className="font-medium">Email Notifications</div>
      <div className="text-sm text-muted-foreground">Receive updates via email</div>
    </div>
    <Switch defaultChecked />
  </div>
</Card>`
                });
                setCodeModalOpen(true);
              }}>
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <div className="space-y-3">
              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Email Notifications</div>
                    <div className="text-sm text-muted-foreground">Receive updates via email</div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Marketing Emails</div>
                    <div className="text-sm text-muted-foreground">Receive marketing and promotional emails</div>
                  </div>
                  <Switch />
                </div>
              </Card>

              <Card className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Security Alerts</div>
                    <div className="text-sm text-muted-foreground">Important security notifications</div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </Card>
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

