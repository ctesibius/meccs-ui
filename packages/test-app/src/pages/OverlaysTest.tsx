import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@meccs-ui/core';

const OverlaysTest = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Overlays Test</h1>
        <p className="text-muted-foreground">
          Test dialog, modal, and overlay components
        </p>
      </div>

      {/* Dialog */}
      <Card>
        <CardHeader>
          <CardTitle>Dialog</CardTitle>
          <CardDescription>Modal dialog component</CardDescription>
        </CardHeader>
        <CardContent>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Example Dialog</DialogTitle>
                <DialogDescription>
                  This is an example dialog component from the MECCS UI library.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <p>You can place any content here. Dialogs are useful for:</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-sm text-muted-foreground">
                  <li>Confirming actions</li>
                  <li>Displaying forms</li>
                  <li>Showing detailed information</li>
                  <li>Capturing user input</li>
                </ul>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Other Overlay Components</CardTitle>
          <CardDescription>
            Sheet, Drawer, Popover, Tooltip, HoverCard, and Command are available in the library.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Import and use Sheet, Drawer, Popover, Tooltip, HoverCard, Command, AlertDialog,
            ContextMenu, and DropdownMenu from @meccs-ui/core.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default OverlaysTest;

