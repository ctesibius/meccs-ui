'use client';

import { Switch } from '@nqlib/nqui';
import { Label } from '@nqlib/nqui';
import { useState } from 'react';

export function BasicSwitch() {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="flex items-center space-x-2">
      <Switch
        id="basic-switch"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
      <Label htmlFor="basic-switch" className="text-sm font-medium">
        Enable notifications
      </Label>
    </div>
  );
}

export function SwitchStates() {
  return (
    <div className="space-y-3">
      <div className="flex items-center space-x-2">
        <Switch id="enabled" defaultChecked />
        <Label htmlFor="enabled" className="text-sm">Enabled</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="disabled" />
        <Label htmlFor="disabled" className="text-sm">Disabled</Label>
      </div>
      <div className="flex items-center space-x-2">
        <Switch id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="text-sm text-muted-foreground">Disabled checked</Label>
      </div>
    </div>
  );
}

export function SwitchWithLabel() {
  const [airplaneMode, setAirplaneMode] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [bluetooth, setBluetooth] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label htmlFor="airplane" className="text-sm font-medium">
          Airplane Mode
        </Label>
        <Switch
          id="airplane"
          checked={airplaneMode}
          onCheckedChange={setAirplaneMode}
        />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="wifi" className="text-sm font-medium">
          Wi-Fi
        </Label>
        <Switch
          id="wifi"
          checked={wifi}
          onCheckedChange={setWifi}
        />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="bluetooth" className="text-sm font-medium">
          Bluetooth
        </Label>
        <Switch
          id="bluetooth"
          checked={bluetooth}
          onCheckedChange={setBluetooth}
        />
      </div>
    </div>
  );
}
