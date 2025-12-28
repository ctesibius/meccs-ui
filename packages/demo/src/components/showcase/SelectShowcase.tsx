import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Button, Card, Dialog, DialogContent, ScrollArea, SelectLabel, SelectGroup } from "@ctesibius/meccs-ui";
import { Code, Copy } from "lucide-react";
import { toast } from "sonner";

const selectCodes = {
  basic: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui";

<Select defaultValue="option1">
  <SelectTrigger>
    <SelectValue placeholder="Select an option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
    <SelectItem value="option3">Option 3</SelectItem>
  </SelectContent>
</Select>`,

  withPlaceholder: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui";

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Select an option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>`,

  withGroups: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectGroup, SelectLabel } from "@ctesibius/meccs-ui";

<Select defaultValue="fruit1">
  <SelectTrigger>
    <SelectValue placeholder="Select..." />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="fruit1">Apple</SelectItem>
      <SelectItem value="fruit2">Banana</SelectItem>
      <SelectItem value="fruit3">Orange</SelectItem>
    </SelectGroup>
    <SelectGroup>
      <SelectLabel>Vegetables</SelectLabel>
      <SelectItem value="veg1">Carrot</SelectItem>
      <SelectItem value="veg2">Lettuce</SelectItem>
      <SelectItem value="veg3">Tomato</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,

  disabled: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui";

<Select defaultValue="option1" disabled>
  <SelectTrigger>
    <SelectValue placeholder="Select an option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>`,
};

const SelectVariant = ({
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

export const SelectShowcase = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Variant 1: Basic Select */}
      <SelectVariant title="Basic Select" code={selectCodes.basic}>
        <Select defaultValue="option1">
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
            <SelectItem value="option2">Option 2</SelectItem>
            <SelectItem value="option3">Option 3</SelectItem>
          </SelectContent>
        </Select>
      </SelectVariant>

      {/* Variant 2: With Placeholder */}
      <SelectVariant title="With Placeholder" code={selectCodes.withPlaceholder}>
        <Select>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
            <SelectItem value="option2">Option 2</SelectItem>
            <SelectItem value="option3">Option 3</SelectItem>
          </SelectContent>
        </Select>
      </SelectVariant>

      {/* Variant 3: With Groups */}
      <SelectVariant title="With Groups" code={selectCodes.withGroups}>
        <Select defaultValue="fruit1">
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select..." />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Fruits</SelectLabel>
              <SelectItem value="fruit1">Apple</SelectItem>
              <SelectItem value="fruit2">Banana</SelectItem>
              <SelectItem value="fruit3">Orange</SelectItem>
            </SelectGroup>
            <SelectGroup>
              <SelectLabel>Vegetables</SelectLabel>
              <SelectItem value="veg1">Carrot</SelectItem>
              <SelectItem value="veg2">Lettuce</SelectItem>
              <SelectItem value="veg3">Tomato</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </SelectVariant>

      {/* Variant 4: Disabled */}
      <SelectVariant title="Disabled" code={selectCodes.disabled}>
        <Select defaultValue="option1" disabled>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
            <SelectItem value="option2">Option 2</SelectItem>
          </SelectContent>
        </Select>
      </SelectVariant>
    </div>
  );
};






