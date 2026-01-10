'use client';

import { Input } from '@nqlib/nqui';

export function BasicInput() {
  return (
    <Input placeholder="Enter text..." />
  );
}

export function InputTypes() {
  return (
    <div className="space-y-3">
      <Input type="text" placeholder="Text input" />
      <Input type="email" placeholder="Email input" />
      <Input type="password" placeholder="Password input" />
      <Input type="number" placeholder="Number input" />
    </div>
  );
}

export function InputStates() {
  return (
    <div className="space-y-3">
      <Input placeholder="Default input" />
      <Input disabled placeholder="Disabled input" />
      <Input defaultValue="Read-only value" readOnly />
    </div>
  );
}

export function InputSizes() {
  return (
    <div className="space-y-3">
      <Input className="h-8 text-sm" placeholder="Small input" />
      <Input className="h-10" placeholder="Default input" />
      <Input className="h-12 text-base" placeholder="Large input" />
    </div>
  );
}
