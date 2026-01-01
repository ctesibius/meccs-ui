import * as React from "react";
import { Bug } from "lucide-react";
import { Button } from "@ctesibius/meccs-ui";
import { AlignmentDebugger, ElementAlignmentDebugger } from "@ctesibius/meccs-ui";

/**
 * DebugToggle - Toggle button for alignment debugging tools
 * Only shows in development mode
 */
export function DebugToggle() {
  const [enabled, setEnabled] = React.useState(false);
  const isDev = process.env.NODE_ENV === "development" ||
                window.location.hostname === "localhost" ||
                window.location.hostname === "127.0.0.1";

  if (!isDev) return null;

  return (
    <>
      <Button
        variant={enabled ? "default" : "outline"}
        size="icon"
        onClick={() => setEnabled(!enabled)}
        className="fixed bottom-4 right-4 z-[10000] shadow-lg"
        aria-label="Toggle alignment debugger"
        title="Toggle alignment debugger (Dev only)"
      >
        <Bug className="h-4 w-4" />
      </Button>

      <AlignmentDebugger enabled={enabled} />
      <ElementAlignmentDebugger
        enabled={enabled}
        targetSelector="[data-theme-toggle='true'], [role='radiogroup'] label, [data-sidebar='menu-item'] > label"
        showLabels={true}
        showCenterLines={true}
      />
    </>
  );
}

