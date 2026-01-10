'use client';

import { Checkbox } from '@nqlib/nqui';
import { useState } from 'react';

export function BasicCheckbox() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex items-center space-x-2">
      <Checkbox
        id="basic"
        checked={checked}
        onCheckedChange={(checked) => setChecked(checked === true)}
      />
      <label htmlFor="basic" className="text-sm font-medium">
        Accept terms and conditions
      </label>
    </div>
  );
}

export function CheckboxVariants() {
  const [squareChecked, setSquareChecked] = useState(false);
  const [roundChecked, setRoundChecked] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Square Variant (Default)</h4>
        <div className="flex items-center space-x-2">
          <Checkbox
            variant="square"
            id="square"
            checked={squareChecked}
            onCheckedChange={(checked) => setSquareChecked(checked === true)}
          />
          <label htmlFor="square" className="text-sm">
            Square checkbox ({squareChecked ? 'Checked' : 'Unchecked'})
          </label>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-medium">Round Variant</h4>
        <div className="flex items-center space-x-2">
          <Checkbox
            variant="round"
            id="round"
            checked={roundChecked}
            onCheckedChange={(checked) => setRoundChecked(checked === true)}
          />
          <label htmlFor="round" className="text-sm">
            Round checkbox ({roundChecked ? 'Checked' : 'Unchecked'})
          </label>
        </div>
      </div>
    </div>
  );
}

export function CheckboxStates() {
  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Checkbox id="default" defaultChecked />
        <label htmlFor="default" className="text-sm">Default checked</label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="unchecked" />
        <label htmlFor="unchecked" className="text-sm">Unchecked</label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="disabled" disabled />
        <label htmlFor="disabled" className="text-sm text-muted-foreground">Disabled</label>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <label htmlFor="disabled-checked" className="text-sm text-muted-foreground">Disabled checked</label>
      </div>
    </div>
  );
}
