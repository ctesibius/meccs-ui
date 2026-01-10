'use client';

import { Textarea } from '@nqlib/nqui';

export function BasicTextarea() {
  return (
    <Textarea placeholder="Enter your message..." />
  );
}

export function TextareaSizes() {
  return (
    <div className="space-y-3">
      <Textarea className="min-h-20" placeholder="Small textarea" />
      <Textarea className="min-h-32" placeholder="Medium textarea" />
      <Textarea className="min-h-48" placeholder="Large textarea" />
    </div>
  );
}

export function TextareaStates() {
  return (
    <div className="space-y-3">
      <Textarea placeholder="Default textarea" />
      <Textarea disabled placeholder="Disabled textarea" />
      <Textarea defaultValue="Read-only content" readOnly />
    </div>
  );
}

export function TextareaWithValue() {
  return (
    <Textarea
      defaultValue="This is a textarea with some default content. You can edit this text."
      className="min-h-24"
    />
  );
}
