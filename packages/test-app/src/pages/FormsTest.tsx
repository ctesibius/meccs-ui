import { useState } from 'react';
import {
  Button,
  Input,
  Label,
  Textarea,
  Checkbox,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@meccs-ui/core';

const FormsTest = () => {
  const [checked, setChecked] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [text, setText] = useState('');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Forms Test</h1>
        <p className="text-muted-foreground">
          Test all form components from the library
        </p>
      </div>

      {/* Input Components */}
      <Card>
        <CardHeader>
          <CardTitle>Input Components</CardTitle>
          <CardDescription>Text inputs with various sizes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="input-default">Default Input</Label>
            <Input id="input-default" placeholder="Enter text..." value={text} onChange={(e) => setText(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="input-sm">Small Input</Label>
            <Input id="input-sm" placeholder="Small input..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="input-lg">Large Input</Label>
            <Input id="input-lg" placeholder="Large input..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="input-disabled">Disabled Input</Label>
            <Input id="input-disabled" disabled placeholder="Disabled..." />
          </div>
        </CardContent>
      </Card>

      {/* Textarea */}
      <Card>
        <CardHeader>
          <CardTitle>Textarea</CardTitle>
          <CardDescription>Multi-line text input</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea placeholder="Type your message here..." rows={4} />
        </CardContent>
      </Card>

      {/* Checkbox */}
      <Card>
        <CardHeader>
          <CardTitle>Checkbox</CardTitle>
          <CardDescription>Single and multiple selection</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="checkbox1" checked={checked} onCheckedChange={setChecked} />
            <Label htmlFor="checkbox1">Accept terms and conditions</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="checkbox2" />
            <Label htmlFor="checkbox2">Subscribe to newsletter</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="checkbox3" disabled />
            <Label htmlFor="checkbox3">Disabled checkbox</Label>
          </div>
        </CardContent>
      </Card>

      {/* Radio Group */}
      <Card>
        <CardHeader>
          <CardTitle>Radio Group</CardTitle>
          <CardDescription>Single selection from group</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={radioValue} onValueChange={setRadioValue}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option1" id="radio1" />
              <Label htmlFor="radio1">Option 1</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option2" id="radio2" />
              <Label htmlFor="radio2">Option 2</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option3" id="radio3" />
              <Label htmlFor="radio3">Option 3</Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Switch */}
      <Card>
        <CardHeader>
          <CardTitle>Switch</CardTitle>
          <CardDescription>Toggle switch component</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="switch1">Enable notifications</Label>
            <Switch id="switch1" checked={switchChecked} onCheckedChange={setSwitchChecked} />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="switch2">Dark mode (disabled)</Label>
            <Switch id="switch2" disabled />
          </div>
        </CardContent>
      </Card>

      {/* Button Variants */}
      <Card>
        <CardHeader>
          <CardTitle>Button Variants</CardTitle>
          <CardDescription>Various button styles and sizes</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <Button variant="default">Default</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FormsTest;

