'use client';

import { Slider } from '@nqlib/nqui';
import { useState } from 'react';

export function BasicSlider() {
  const [value, setValue] = useState([50]);

  return (
    <Slider
      value={value}
      onValueChange={setValue}
      max={100}
      step={1}
    />
  );
}

export function SliderRange() {
  const [value, setValue] = useState([25, 75]);

  return (
    <Slider
      value={value}
      onValueChange={setValue}
      max={100}
      step={1}
    />
  );
}

export function SliderWithSteps() {
  const [value, setValue] = useState([50]);

  return (
    <div className="space-y-4">
      <Slider
        value={value}
        onValueChange={setValue}
        max={100}
        step={10}
      />
      <p className="text-sm text-muted-foreground">
        Value: {value[0]} (step: 10)
      </p>
    </div>
  );
}

export function SliderStates() {
  return (
    <div className="space-y-4">
      <div>
        <Slider defaultValue={[50]} max={100} />
        <p className="text-xs text-muted-foreground mt-2">Default slider</p>
      </div>
      <div>
        <Slider defaultValue={[50]} max={100} disabled />
        <p className="text-xs text-muted-foreground mt-2">Disabled slider</p>
      </div>
    </div>
  );
}
