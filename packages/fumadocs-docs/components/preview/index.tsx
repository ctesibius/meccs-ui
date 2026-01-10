import { type ReactNode } from 'react';
import { Button } from '@nqlib/nqui';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Slider,
  Label,
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from '@nqlib/nqui';
import { Download, ArrowRight } from 'lucide-react';
import { Wrapper } from './wrapper';
import { CalendarPreviewContent } from './calendar-preview';

export function button(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <div className="flex gap-4 flex-wrap items-center">
          <Button>Click me</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>

        <div className="mt-4 flex gap-2 items-center">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>

        <div className="mt-4 flex gap-2">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button variant="outline">
            Continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </Wrapper>
  );
}

export function card(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card description goes here</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Card content goes here</p>
            </CardContent>
            <CardFooter>
              <Button>Action</Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Another Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p>More card content</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Wrapper>
  );
}

export function calendar(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <CalendarPreviewContent />
      </div>
    </Wrapper>
  );
}

export function input(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <div className="space-y-3">
          <Input placeholder="Enter text..." />
          <Input type="email" placeholder="Email input" />
          <Input type="password" placeholder="Password input" />
          <Input disabled placeholder="Disabled input" />
        </div>
      </div>
    </Wrapper>
  );
}

export function textarea(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <Textarea placeholder="Enter your message..." className="min-h-24" />
      </div>
    </Wrapper>
  );
}

export function select(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="option1">Option 1</SelectItem>
            <SelectItem value="option2">Option 2</SelectItem>
            <SelectItem value="option3">Option 3</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </Wrapper>
  );
}

export function checkbox(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="preview-checkbox" defaultChecked />
            <Label htmlFor="preview-checkbox" className="text-sm">Square checkbox</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox variant="round" id="preview-checkbox-round" />
            <Label htmlFor="preview-checkbox-round" className="text-sm">Round checkbox</Label>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}

export function radioGroup(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <RadioGroup defaultValue="option1">
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>
    </Wrapper>
  );
}

export function switchComponent(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <div className="flex items-center space-x-2">
          <Switch id="preview-switch" defaultChecked />
          <Label htmlFor="preview-switch" className="text-sm">Enable notifications</Label>
        </div>
      </div>
    </Wrapper>
  );
}

export function slider(): ReactNode {
  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <Slider defaultValue={[50]} max={100} />
      </div>
    </Wrapper>
  );
}

export function combobox(): ReactNode {
  const frameworks = [
    { value: "react", label: "React" },
    { value: "vue", label: "Vue" },
    { value: "angular", label: "Angular" },
    { value: "svelte", label: "Svelte" },
    { value: "nextjs", label: "Next.js" },
  ];

  return (
    <Wrapper>
      <div className="rounded-lg bg-background p-4 prose-no-margin">
        <div className="space-y-3">
          <Combobox>
            <ComboboxInput
              placeholder="Search framework..."
              showTrigger
              showClear
            />
            <ComboboxContent>
              <ComboboxList>
                <ComboboxEmpty>No framework found.</ComboboxEmpty>
                {frameworks.map((framework) => (
                  <ComboboxItem key={framework.value} value={framework.value}>
                    {framework.label}
                  </ComboboxItem>
                ))}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </div>
      </div>
    </Wrapper>
  );
}