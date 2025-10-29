import { useState, useEffect } from 'react';
import { useIsMobile } from '@meccs-ui/core';
import { toast } from 'sonner';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Button
} from '@meccs-ui/core';

const HooksTest = () => {
  const isMobile = useIsMobile();

  const [hookResult, setHookResult] = useState('');

  useEffect(() => {
    setHookResult(`Detected device: ${isMobile ? 'Mobile' : 'Desktop'}`);
  }, [isMobile]);

  const showHookToast = () => {
    toast('Hook Toast', {
      description: 'This toast was triggered from the hooks test.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Hooks Test</h1>
        <p className="text-muted-foreground">
          Test custom React hooks from the library
        </p>
      </div>

      {/* useMobile */}
      <Card>
        <CardHeader>
          <CardTitle>useMobile Hook</CardTitle>
          <CardDescription>Detect if device is mobile</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-lg">{hookResult}</p>
        </CardContent>
      </Card>

      {/* useToast */}
      <Card>
        <CardHeader>
          <CardTitle>useToast Hook</CardTitle>
          <CardDescription>Toast notifications via hook</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={showHookToast}>Show Toast via Hook</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Additional Hooks</CardTitle>
          <CardDescription>
            The library includes many more hooks:
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
            <li>useClickOutside - Detect clicks outside element</li>
            <li>useControlled - Manage controlled/uncontrolled state</li>
            <li>useFocusTrap - Trap focus within element</li>
            <li>useKeyboard - Handle keyboard events</li>
            <li>usePortal - Portal rendering</li>
            <li>usePosition - Calculate element position</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default HooksTest;

