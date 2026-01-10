'use client';

import { RadioGroup, RadioGroupItem } from '@nqlib/nqui';
import { useState } from 'react';
import { Home, Mail, Settings } from 'lucide-react';

export function BasicRadioGroup() {
  const [value, setValue] = useState('option1');

  return (
    <RadioGroup value={value} onValueChange={setValue}>
      <RadioGroupItem value="option1">Option 1</RadioGroupItem>
      <RadioGroupItem value="option2">Option 2</RadioGroupItem>
      <RadioGroupItem value="option3">Option 3</RadioGroupItem>
    </RadioGroup>
  );
}

export function RadioGroupVariants() {
  const [animated, setAnimated] = useState('option1');
  const [sliding, setSliding] = useState('left');
  const [barLeft, setBarLeft] = useState('small');
  const [barRight, setBarRight] = useState('basic');

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h4 className="text-sm font-semibold">Animated Variant (Default)</h4>
        <RadioGroup variant="animated" value={animated} onValueChange={setAnimated}>
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold">Sliding Variant (with Icons)</h4>
        <RadioGroup variant="sliding" value={sliding} onValueChange={setSliding}>
          <RadioGroupItem value="home">
            <Home className="h-4 w-4" />
          </RadioGroupItem>
          <RadioGroupItem value="mail">
            <Mail className="h-4 w-4" />
          </RadioGroupItem>
          <RadioGroupItem value="settings">
            <Settings className="h-4 w-4" />
          </RadioGroupItem>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold">Sliding Variant (with Text)</h4>
        <RadioGroup variant="sliding" value={animated} onValueChange={setAnimated}>
          <RadioGroupItem value="option1">Option 1</RadioGroupItem>
          <RadioGroupItem value="option2">Option 2</RadioGroupItem>
          <RadioGroupItem value="option3">Option 3</RadioGroupItem>
        </RadioGroup>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold">Bar Left Variant</h4>
        <div className="border border-border rounded-lg p-4 bg-sidebar">
          <RadioGroup variant="bar-left" value={barLeft} onValueChange={setBarLeft}>
            <RadioGroupItem value="small">Small</RadioGroupItem>
            <RadioGroupItem value="medium">Medium</RadioGroupItem>
            <RadioGroupItem value="large">Large</RadioGroupItem>
          </RadioGroup>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-semibold">Bar Right Variant</h4>
        <div className="border border-border rounded-lg p-4 bg-sidebar">
          <RadioGroup variant="bar-right" value={barRight} onValueChange={setBarRight}>
            <RadioGroupItem value="basic">Basic Plan</RadioGroupItem>
            <RadioGroupItem value="pro">Pro Plan</RadioGroupItem>
            <RadioGroupItem value="enterprise">Enterprise Plan</RadioGroupItem>
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}

export function RadioGroupStates() {
  return (
    <div className="space-y-3">
      <RadioGroup defaultValue="option1">
        <RadioGroupItem value="option1">Selected option</RadioGroupItem>
        <RadioGroupItem value="option2">Option 2</RadioGroupItem>
      </RadioGroup>
      <RadioGroup disabled defaultValue="option1">
        <RadioGroupItem value="option1">Disabled group</RadioGroupItem>
        <RadioGroupItem value="option2">Option 2</RadioGroupItem>
      </RadioGroup>
    </div>
  );
}
