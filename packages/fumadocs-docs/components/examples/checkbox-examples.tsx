'use client';

import { Checkbox } from '@nqlib/nqui';
import { useState } from 'react';

export function BasicCheckbox() {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      id="basic"
      checked={checked}
      onCheckedChange={(checked) => setChecked(checked === true)}
    >
      Accept terms and conditions
    </Checkbox>
  );
}

export function CheckboxVariants() {
  const [squareChecked, setSquareChecked] = useState(false);
  const [roundChecked, setRoundChecked] = useState(false);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Square Variant (Default)</h4>
        <Checkbox
          variant="square"
          id="square"
          checked={squareChecked}
          onCheckedChange={(checked) => setSquareChecked(checked === true)}
        >
          <span className="text-sm">
            Square checkbox ({squareChecked ? 'Checked' : 'Unchecked'})
          </span>
        </Checkbox>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-medium">Round Variant</h4>
        <div className="flex items-center gap-2">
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
      <Checkbox id="default" defaultChecked>
        <span className="text-sm">Default checked</span>
      </Checkbox>
      <Checkbox id="unchecked">
        <span className="text-sm">Unchecked</span>
      </Checkbox>
      <Checkbox id="disabled" disabled>
        <span className="text-sm text-muted-foreground">Disabled</span>
      </Checkbox>
      <Checkbox id="disabled-checked" disabled defaultChecked>
        <span className="text-sm text-muted-foreground">Disabled checked</span>
      </Checkbox>
    </div>
  );
}
