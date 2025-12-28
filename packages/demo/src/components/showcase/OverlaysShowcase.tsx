import { useState } from "react";
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  ScrollArea,
  Separator,
  Popover,
  PopoverTrigger,
  PopoverContent,
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
  Input,
  Label,
  Textarea,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuShortcut,
} from "@ctesibius/meccs-ui";
import { Code, Copy, Settings, Info, AlertTriangle, Trash2, Save, X, User, Mail, LogOut, FileText, Folder, Archive, Edit, Copy as CopyIcon, Layers, Zap, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

export const OverlaysShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  const openCodeModal = (title: string, code: string) => {
    setCurrentCodeModal({ title, code });
    setCodeModalOpen(true);
  };

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("Code copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      {/* Popover Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Popover</h2>
        </div>

        {/* Basic Popover */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Basic Popover</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Basic Popover",
                  `import { Popover, PopoverTrigger, PopoverContent, Button } from "@ctesibius/meccs-ui";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Open Popover</Button>
  </PopoverTrigger>
  <PopoverContent>
    <div className="p-2">
      <p className="text-sm">This is a basic popover with some content.</p>
    </div>
  </PopoverContent>
</Popover>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Open Popover</Button>
                </PopoverTrigger>
                <PopoverContent>
                  <div className="p-2">
                    <p className="text-sm">This is a basic popover with some content.</p>
                  </div>
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Popover Placements */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Popover Placements</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Popover Placements",
                  `import { Popover, PopoverTrigger, PopoverContent, Button } from "@ctesibius/meccs-ui";

{/* Top */}
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Top</Button>
  </PopoverTrigger>
  <PopoverContent side="top">
    <p>Popover on top</p>
  </PopoverContent>
</Popover>

{/* Right */}
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Right</Button>
  </PopoverTrigger>
  <PopoverContent side="right">
    <p>Popover on right</p>
  </PopoverContent>
</Popover>

{/* Bottom */}
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Bottom</Button>
  </PopoverTrigger>
  <PopoverContent side="bottom">
    <p>Popover on bottom</p>
  </PopoverContent>
</Popover>

{/* Left */}
<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Left</Button>
  </PopoverTrigger>
  <PopoverContent side="left">
    <p>Popover on left</p>
  </PopoverContent>
</Popover>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Top</Button>
                  </PopoverTrigger>
                  <PopoverContent side="top">
                    <p className="text-sm">Popover on top</p>
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Right</Button>
                  </PopoverTrigger>
                  <PopoverContent side="right">
                    <p className="text-sm">Popover on right</p>
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Bottom</Button>
                  </PopoverTrigger>
                  <PopoverContent side="bottom">
                    <p className="text-sm">Popover on bottom</p>
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Left</Button>
                  </PopoverTrigger>
                  <PopoverContent side="left">
                    <p className="text-sm">Popover on left</p>
                  </PopoverContent>
                </Popover>
              </div>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Popover with Form */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Popover with Form</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Popover with Form",
                  `import { Popover, PopoverTrigger, PopoverContent, Input, Label, Button } from "@ctesibius/meccs-ui";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Settings</Button>
  </PopoverTrigger>
  <PopoverContent className="w-80">
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Enter name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="Enter email" />
      </div>
      <Button className="w-full">Save</Button>
    </div>
  </PopoverContent>
</Popover>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="popover-name">Name</Label>
                      <Input id="popover-name" placeholder="Enter name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="popover-email">Email</Label>
                      <Input id="popover-email" type="email" placeholder="Enter email" />
                    </div>
                    <Button className="w-full">Save</Button>
                  </div>
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Popover without Arrow */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Popover without Arrow</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Popover without Arrow",
                  `import { Popover, PopoverTrigger, PopoverContent, Button } from "@ctesibius/meccs-ui";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Info</Button>
  </PopoverTrigger>
  <PopoverContent showArrow={false}>
    <div className="p-2">
      <p className="text-sm">This popover has no arrow indicator.</p>
    </div>
  </PopoverContent>
</Popover>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">
                    <Info className="h-4 w-4 mr-2" />
                    Info
                  </Button>
                </PopoverTrigger>
                <PopoverContent showArrow={false}>
                  <div className="p-2">
                    <p className="text-sm">This popover has no arrow indicator.</p>
                  </div>
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Popover with Nested Menu */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Popover with Nested Menu</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Popover with Nested Menu",
                  `import { Popover, PopoverTrigger, PopoverContent, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuSeparator, Button } from "@ctesibius/meccs-ui";
import { Settings, User, Mail, LogOut } from "lucide-react";

<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">
      <Settings className="h-4 w-4 mr-2" />
      Open Menu
    </Button>
  </PopoverTrigger>
  <PopoverContent className="w-64 p-0" align="start">
    <DropdownMenu>
      <DropdownMenuContent className="border-0 shadow-none p-1 w-full">
        <DropdownMenuItem>
          <User className="h-4 w-4 mr-2 opacity-60" />
          Profile
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Mail className="h-4 w-4 mr-2 opacity-60" />
          Messages
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Settings className="h-4 w-4 mr-2 opacity-60" />
            Settings
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Account</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuItem>Privacy</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="h-4 w-4 mr-2 opacity-60" />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  </PopoverContent>
</Popover>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Basic Nested Menu
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-0" align="start">
                    <DropdownMenu>
                      <DropdownMenuContent className="border-0 shadow-none p-1 w-full">
                        <DropdownMenuItem>
                          <User className="h-4 w-4 mr-2 opacity-60" />
                          Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="h-4 w-4 mr-2 opacity-60" />
                          Messages
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <Settings className="h-4 w-4 mr-2 opacity-60" />
                            Settings
                          </DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem>Account</DropdownMenuItem>
                            <DropdownMenuItem>Preferences</DropdownMenuItem>
                            <DropdownMenuItem>Privacy</DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <LogOut className="h-4 w-4 mr-2 opacity-60" />
                          Logout
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </PopoverContent>
                </Popover>

                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Multi-Level Menu
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 p-0" align="start">
                    <DropdownMenu>
                      <DropdownMenuContent className="border-0 shadow-none p-1 w-full">
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2 opacity-60" />
                          Edit
                          <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <CopyIcon className="h-4 w-4 mr-2 opacity-60" />
                          Copy
                          <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <Folder className="h-4 w-4 mr-2 opacity-60" />
                            Move To
                          </DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem>
                              <Folder className="h-4 w-4 mr-2 opacity-60" />
                              Documents
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Folder className="h-4 w-4 mr-2 opacity-60" />
                              Downloads
                            </DropdownMenuItem>
                            <DropdownMenuSub>
                              <DropdownMenuSubTrigger>
                                <Layers className="h-4 w-4 mr-2 opacity-60" />
                                Projects
                              </DropdownMenuSubTrigger>
                              <DropdownMenuSubContent>
                                <DropdownMenuItem>Project A</DropdownMenuItem>
                                <DropdownMenuItem>Project B</DropdownMenuItem>
                                <DropdownMenuItem>Project C</DropdownMenuItem>
                              </DropdownMenuSubContent>
                            </DropdownMenuSub>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                          <Archive className="h-4 w-4 mr-2 opacity-60" />
                          Archive
                        </DropdownMenuItem>
                        <DropdownMenuItem variant="destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </PopoverContent>
                </Popover>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator variant="thick" />

      {/* Dialog Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Dialog</h2>
        </div>

        {/* Basic Dialog */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Basic Dialog</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Basic Dialog",
                  `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, Button } from "@ctesibius/meccs-ui";

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>
        This is a dialog description. It provides context for the dialog content.
      </DialogDescription>
    </DialogHeader>
    <div className="py-4">
      <p>Dialog content goes here.</p>
    </div>
  </DialogContent>
</Dialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Dialog Title</DialogTitle>
                    <DialogDescription>
                      This is a dialog description. It provides context for the dialog content.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <p>Dialog content goes here.</p>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Dialog with Form */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Dialog with Form</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Dialog with Form",
                  `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter, Input, Label, Button } from "@ctesibius/meccs-ui";

<Dialog>
  <DialogTrigger asChild>
    <Button>Edit Profile</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit Profile</DialogTitle>
    </DialogHeader>
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" placeholder="Enter your name" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="Enter your email" />
      </div>
    </div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Save Changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Edit Profile</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Profile</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="dialog-name">Name</Label>
                      <Input id="dialog-name" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dialog-email">Email</Label>
                      <Input id="dialog-email" type="email" placeholder="Enter your email" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Save Changes</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Dialog Sizes */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Dialog Sizes</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Dialog Sizes",
                  `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, Button } from "@ctesibius/meccs-ui";

{/* Small Dialog */}
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Small Dialog</Button>
  </DialogTrigger>
  <DialogContent className="max-w-sm">
    <DialogHeader>
      <DialogTitle>Small Dialog</DialogTitle>
    </DialogHeader>
    <p>This is a small dialog.</p>
  </DialogContent>
</Dialog>

{/* Medium Dialog (default) */}
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Medium Dialog</Button>
  </DialogTrigger>
  <DialogContent className="max-w-lg">
    <DialogHeader>
      <DialogTitle>Medium Dialog</DialogTitle>
    </DialogHeader>
    <p>This is a medium dialog.</p>
  </DialogContent>
</Dialog>

{/* Large Dialog */}
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Large Dialog</Button>
  </DialogTrigger>
  <DialogContent className="max-w-3xl">
    <DialogHeader>
      <DialogTitle>Large Dialog</DialogTitle>
    </DialogHeader>
    <p>This is a large dialog with more content.</p>
  </DialogContent>
</Dialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Small Dialog</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-sm">
                    <DialogHeader>
                      <DialogTitle>Small Dialog</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm">This is a small dialog.</p>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Medium Dialog</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Medium Dialog</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm">This is a medium dialog (default size).</p>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">Large Dialog</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl">
                    <DialogHeader>
                      <DialogTitle>Large Dialog</DialogTitle>
                    </DialogHeader>
                    <p className="text-sm">This is a large dialog with more content.</p>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Dialog with Rich Content */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Dialog with Rich Content</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Dialog with Rich Content",
                  `import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, Textarea, Label, DialogFooter, Button } from "@ctesibius/meccs-ui";

<Dialog>
  <DialogTrigger asChild>
    <Button>Create Post</Button>
  </DialogTrigger>
  <DialogContent className="max-w-2xl">
    <DialogHeader>
      <DialogTitle>Create New Post</DialogTitle>
      <DialogDescription>
        Share your thoughts with the community.
      </DialogDescription>
    </DialogHeader>
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" placeholder="Enter post title" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="content">Content</Label>
        <Textarea id="content" placeholder="Write your post..." rows={6} />
      </div>
    </div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Publish</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Create Post</Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create New Post</DialogTitle>
                    <DialogDescription>
                      Share your thoughts with the community.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="post-title">Title</Label>
                      <Input id="post-title" placeholder="Enter post title" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="post-content">Content</Label>
                      <Textarea id="post-content" placeholder="Write your post..." rows={6} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Publish</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator variant="thick" />

      {/* AlertDialog Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">AlertDialog</h2>
        </div>

        {/* Basic AlertDialog */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Basic AlertDialog</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Basic AlertDialog",
                  `import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel, Button } from "@ctesibius/meccs-ui";

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Open Alert</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone. This will permanently delete your account.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline">Open Alert</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete your account.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Continue</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Destructive AlertDialog */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Destructive Action</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Destructive AlertDialog",
                  `import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel, Button } from "@ctesibius/meccs-ui";
import { Trash2 } from "lucide-react";

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete Account</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle className="flex items-center gap-2">
        <AlertTriangle className="h-5 w-5 text-destructive" />
        Delete Account
      </AlertDialogTitle>
      <AlertDialogDescription>
        This will permanently delete your account and all associated data.
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Account
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                      Delete Account
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete your account and all associated data.
                      This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* Informational AlertDialog */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Informational Alert</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "Informational AlertDialog",
                  `import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, Button } from "@ctesibius/meccs-ui";
import { Info } from "lucide-react";

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Show Info</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle className="flex items-center gap-2">
        <Info className="h-5 w-5 text-info" />
        Important Information
      </AlertDialogTitle>
      <AlertDialogDescription>
        Your subscription will expire in 7 days. Please renew to continue using our services.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction>Got it</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline">
                    <Info className="h-4 w-4 mr-2" />
                    Show Info
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center gap-2">
                      <Info className="h-5 w-5 text-info" />
                      Important Information
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Your subscription will expire in 7 days. Please renew to continue using our services.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogAction>Got it</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>

        <Separator />

        {/* AlertDialog without Cancel */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">AlertDialog without Cancel</h3>
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                openCodeModal(
                  "AlertDialog without Cancel",
                  `import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction, Button } from "@ctesibius/meccs-ui";

<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Confirm</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Success!</AlertDialogTitle>
      <AlertDialogDescription>
        Your changes have been saved successfully.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogAction>OK</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`
                )
              }
            >
              <Code className="h-4 w-4 mr-2" />
              View Code
            </Button>
          </div>
          <Card>
            <CardContent className="p-6 flex items-center justify-center">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline">Confirm</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Success!</AlertDialogTitle>
                    <AlertDialogDescription>
                      Your changes have been saved successfully.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogAction>OK</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Code Dialog */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>{currentCodeModal?.title || "Code Example"}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh]">
            <div className="relative">
              <Button
                size="sm"
                variant="outline"
                className="absolute top-2 right-2 z-10"
                onClick={() => currentCodeModal && copyToClipboard(currentCodeModal.code)}
              >
                <Copy className="h-4 w-4 mr-2" />
                Copy
              </Button>
              <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                <code>{currentCodeModal?.code || ""}</code>
              </pre>
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
};

