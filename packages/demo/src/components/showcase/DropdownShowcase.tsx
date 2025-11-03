import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  Button,
  Card,
  Dialog,
  DialogContent,
  ScrollArea,
} from "@ctesibius/meccs-ui";
import {
  CopyPlus,
  Bolt,
  Layers2,
  Files,
  Trash2,
  Edit,
  Archive,
  Share2,
  Heart,
  LogOut,
  User,
  Mail,
  Settings,
} from "lucide-react";
import { Code, Copy } from "lucide-react";
import { toast } from "sonner";

const dropdownCodes = {
  basic: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";
import { ChevronDown } from "lucide-react";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
    <DropdownMenuItem>Logout</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,

  sameWidth: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";
import { ChevronDown } from "lucide-react";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Same width as trigger</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="min-w-[var(--radix-dropdown-menu-trigger-width)]">
    <DropdownMenuItem>Option 1</DropdownMenuItem>
    <DropdownMenuItem>Option 2</DropdownMenuItem>
    <DropdownMenuItem>Option 3</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,

  withIcons: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";
import { User, Mail, LogOut } from "lucide-react";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Menu with Icons</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>
      <User size={16} className="opacity-60" />
      Profile
    </DropdownMenuItem>
    <DropdownMenuItem>
      <Mail size={16} className="opacity-60" />
      Messages
    </DropdownMenuItem>
    <DropdownMenuItem>
      <LogOut size={16} className="opacity-60" />
      Logout
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,

  grouped: `import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Grouped Items</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuItem>Option 1</DropdownMenuItem>
      <DropdownMenuItem>Option 2</DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuGroup>
      <DropdownMenuItem>Option 3</DropdownMenuItem>
      <DropdownMenuItem>Option 4</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,

  labeledGrouped: `import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";
import { CopyPlus, Bolt, Layers2, Files, Trash2 } from "lucide-react";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Labeled Grouped Items</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>File</DropdownMenuLabel>
    <DropdownMenuGroup>
      <DropdownMenuItem>
        <CopyPlus size={16} className="opacity-60" />
        Copy
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Bolt size={16} className="opacity-60" />
        Edit
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuLabel>Actions</DropdownMenuLabel>
    <DropdownMenuGroup>
      <DropdownMenuItem>
        <Layers2 size={16} className="opacity-60" />
        Group
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Files size={16} className="opacity-60" />
        Clone
      </DropdownMenuItem>
      <DropdownMenuItem variant="destructive">
        <Trash2 size={16} />
        Delete
      </DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,

  checkboxes: `import { useState } from "react";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";

function Example() {
  const [checked, setChecked] = useState(false);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Checkbox Items</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked={checked} onCheckedChange={setChecked}>
          Option 1
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked={!checked} onCheckedChange={(val) => setChecked(!val)}>
          Option 2
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}`,

  radio: `import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Radio Items</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuRadioGroup value="option1">
      <DropdownMenuRadioItem value="option1">Option 1</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="option2">Option 2</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="option3">Option 3</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>`,

  richMenu: `import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import { Button } from "@ctesibius/meccs-ui";

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Rich Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuItem>
        Edit
        <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        Duplicate
        <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>
        Archive
        <DropdownMenuShortcut>⌘A</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>More</DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          <DropdownMenuItem>Move to project</DropdownMenuItem>
          <DropdownMenuItem>Move to folder</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Advanced options</DropdownMenuItem>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,
};

const DropdownVariant = ({
  title,
  code,
  children,
}: {
  title: string;
  code: string;
  children: React.ReactNode;
}) => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCodeModalOpen(true)}
        >
          <Code className="h-4 w-4 mr-2" />
          View Code
        </Button>
      </div>
      <Card className="p-6 flex justify-center">{children}</Card>

      {/* Code Modal */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">{title}</h2>
            <Button
              size="icon"
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(code);
                toast.success(`${title} code copied!`);
              }}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </div>
          <ScrollArea className="h-[60vh]">
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code className="text-sm">{code}</code>
            </pre>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export const DropdownShowcase = () => {
  const [checkbox1, setCheckbox1] = useState(false);
  const [checkbox2, setCheckbox2] = useState(true);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Variant 1: Basic Dropdown */}
      <DropdownVariant title="Basic Dropdown" code={dropdownCodes.basic}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Open</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 2: Same Width as Trigger */}
      <DropdownVariant title="Same Width as Trigger" code={dropdownCodes.sameWidth}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Same width as trigger</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="min-w-[var(--radix-dropdown-menu-trigger-width)]">
            <DropdownMenuItem>Option 1</DropdownMenuItem>
            <DropdownMenuItem>Option 2</DropdownMenuItem>
            <DropdownMenuItem>Option 3</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 3: Menu with Icons */}
      <DropdownVariant title="Menu with Icons" code={dropdownCodes.withIcons}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Menu with Icons</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <User size={16} className="opacity-60" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Mail size={16} className="opacity-60" />
              Messages
            </DropdownMenuItem>
            <DropdownMenuItem>
              <LogOut size={16} className="opacity-60" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 4: Grouped Items */}
      <DropdownVariant title="Grouped Items" code={dropdownCodes.grouped}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Grouped Items</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>Option 1</DropdownMenuItem>
              <DropdownMenuItem>Option 2</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>Option 3</DropdownMenuItem>
              <DropdownMenuItem>Option 4</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 5: Labeled Grouped Items */}
      <DropdownVariant
        title="Labeled Grouped Items"
        code={dropdownCodes.labeledGrouped}
      >
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Labeled Grouped</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>File</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <CopyPlus size={16} className="opacity-60" />
                Copy
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bolt size={16} className="opacity-60" />
                Edit
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Layers2 size={16} className="opacity-60" />
                Group
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Files size={16} className="opacity-60" />
                Clone
              </DropdownMenuItem>
              <DropdownMenuItem variant="destructive">
                <Trash2 size={16} />
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 6: Checkbox Items */}
      <DropdownVariant title="Checkbox Items" code={dropdownCodes.checkboxes}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Checkbox Items</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuCheckboxItem
              checked={checkbox1}
              onCheckedChange={setCheckbox1}
            >
              Option 1
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={checkbox2}
              onCheckedChange={setCheckbox2}
            >
              Option 2
            </DropdownMenuCheckboxItem>
            <div className="relative flex cursor-default select-none items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none transition-colors opacity-50 pointer-events-none">
              Option 3 (disabled)
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 7: Radio Items */}
      <DropdownVariant title="Radio Items" code={dropdownCodes.radio}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Radio Items</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <div>
              <DropdownMenuRadioItem value="option1">
                Option 1
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="option2">
                Option 2
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="option3">
                Option 3
              </DropdownMenuRadioItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>

      {/* Variant 8: Rich Menu with Sub-menus */}
      <DropdownVariant title="Rich Menu" code={dropdownCodes.richMenu}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Rich Menu</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Edit size={16} className="opacity-60" />
                Edit
                <DropdownMenuShortcut>⌘E</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CopyPlus size={16} className="opacity-60" />
                Duplicate
                <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Archive size={16} className="opacity-60" />
                Archive
                <DropdownMenuShortcut>⌘A</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <Settings size={16} className="opacity-60" />
                  More
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Move to project</DropdownMenuItem>
                  <DropdownMenuItem>Move to folder</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Advanced options</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Share2 size={16} className="opacity-60" />
                Share
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Heart size={16} className="opacity-60" />
                Add to favorites
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2 size={16} />
              Delete
              <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </DropdownVariant>
    </div>
  );
};

