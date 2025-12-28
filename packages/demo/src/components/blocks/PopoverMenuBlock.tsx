import { useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuShortcut,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@ctesibius/meccs-ui";
import {
  Settings,
  User,
  Mail,
  LogOut,
  ChevronRight,
  FileText,
  Folder,
  Archive,
  Trash2,
  Share2,
  Edit,
  Copy,
  MoreHorizontal,
  Layers,
  Zap,
} from "lucide-react";

export function PopoverMenuBlock() {
  return (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-2xl font-semibold mb-2">Popover with Nested Menus</h2>
        <p className="text-muted-foreground">
          A popover containing a menu list with items that have arrows leading to nested submenus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Example 1: Basic Popover with Nested Menu */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Nested Menu</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-6">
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
            </Popover>
          </CardContent>
        </Card>

        {/* Example 2: File Menu with Multiple Nested Levels */}
        <Card>
          <CardHeader>
            <CardTitle>Multi-Level Nested Menu</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-6">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  File Menu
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
                      <Copy className="h-4 w-4 mr-2 opacity-60" />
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
          </CardContent>
        </Card>

        {/* Example 3: Action Menu with Rich Nested Options */}
        <Card>
          <CardHeader>
            <CardTitle>Action Menu with Submenus</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-6">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  <MoreHorizontal className="h-4 w-4 mr-2" />
                  Actions
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-72 p-0" align="start">
                <DropdownMenu>
                  <DropdownMenuContent className="border-0 shadow-none p-1 w-full">
                    <DropdownMenuLabel>File Actions</DropdownMenuLabel>
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2 opacity-60" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Copy className="h-4 w-4 mr-2 opacity-60" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuLabel>Share</DropdownMenuLabel>
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <Share2 className="h-4 w-4 mr-2 opacity-60" />
                        Share With
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>Email</DropdownMenuItem>
                        <DropdownMenuItem>Link</DropdownMenuItem>
                        <DropdownMenuItem>Social Media</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Export</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSeparator />
                    <DropdownMenuSub>
                      <DropdownMenuSubTrigger>
                        <Zap className="h-4 w-4 mr-2 opacity-60" />
                        Advanced
                      </DropdownMenuSubTrigger>
                      <DropdownMenuSubContent>
                        <DropdownMenuItem>Permissions</DropdownMenuItem>
                        <DropdownMenuItem>Version History</DropdownMenuItem>
                        <DropdownMenuSub>
                          <DropdownMenuSubTrigger>
                            <Settings className="h-4 w-4 mr-2 opacity-60" />
                            More Options
                          </DropdownMenuSubTrigger>
                          <DropdownMenuSubContent>
                            <DropdownMenuItem>Option 1</DropdownMenuItem>
                            <DropdownMenuItem>Option 2</DropdownMenuItem>
                            <DropdownMenuItem>Option 3</DropdownMenuItem>
                          </DropdownMenuSubContent>
                        </DropdownMenuSub>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>

        {/* Example 4: User Menu with Settings Submenu */}
        <Card>
          <CardHeader>
            <CardTitle>User Menu with Settings</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-6">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <User className="h-4 w-4" />
                  John Doe
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56 p-0" align="start">
                <DropdownMenu>
                  <DropdownMenuContent className="border-0 shadow-none p-1 w-full">
                    <DropdownMenuItem>
                      <User className="h-4 w-4 mr-2 opacity-60" />
                      My Profile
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
                        <DropdownMenuItem>Account Settings</DropdownMenuItem>
                        <DropdownMenuItem>Privacy</DropdownMenuItem>
                        <DropdownMenuItem>Notifications</DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>Billing</DropdownMenuItem>
                      </DropdownMenuSubContent>
                    </DropdownMenuSub>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <LogOut className="h-4 w-4 mr-2 opacity-60" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </PopoverContent>
            </Popover>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Usage Notes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            • The Popover component wraps a DropdownMenu to create a popover with menu functionality
          </p>
          <p>
            • Use <code className="bg-muted px-1 rounded">DropdownMenuSub</code>,{" "}
            <code className="bg-muted px-1 rounded">DropdownMenuSubTrigger</code>, and{" "}
            <code className="bg-muted px-1 rounded">DropdownMenuSubContent</code> to create nested menus
          </p>
          <p>
            • The <code className="bg-muted px-1 rounded">ChevronRight</code> icon is automatically added to submenu triggers
          </p>
          <p>
            • You can nest multiple levels of submenus for complex menu structures
          </p>
          <p className="text-warning mt-4">
            ⚠️ Note: The submenu positioning may need enhancement to properly position nested menus relative to their triggers.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

