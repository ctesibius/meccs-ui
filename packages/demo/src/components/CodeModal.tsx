import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@ctesibius/meccs-ui";
import { Copy, X } from "lucide-react";
import { Button } from "@ctesibius/meccs-ui";
import { useState } from "react";

interface CodeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  code: string;
}

export function CodeModal({ open, onOpenChange, title, code }: CodeModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="relative">
          <pre className="bg-muted p-4 rounded-md overflow-x-auto">
            <code className="text-sm">{code}</code>
          </pre>
          <Button
            size="icon"
            variant="outline"
            className="absolute top-2 right-2"
            onClick={handleCopy}
          >
            <Copy className="h-4 w-4" />
          </Button>
          {copied && (
            <div className="absolute top-2 right-12 bg-primary text-primary-foreground px-2 py-1 rounded text-xs">
              Copied!
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

