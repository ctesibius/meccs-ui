import { Collapsible, CollapsibleIcon, CollapsibleTrigger } from "@ctesibius/meccs-ui/components/ui/collapsible";
import { useSidebar } from "@ctesibius/meccs-ui/components/ui/sidebar";

// Welcome Header Component with animated burger icon
const WelcomeHeader = () => {
  const { open, toggleSidebar } = useSidebar();

  return (
    <Collapsible open={open} onOpenChange={(isOpen) => {
      if (isOpen !== open) {
        toggleSidebar();
      }
    }}>
      <CollapsibleTrigger className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity w-full text-left">
        <CollapsibleIcon className="text-foreground shrink-0" />
        <h1 className="text-2xl font-bold">Welcome to Your Dashboard</h1>
      </CollapsibleTrigger>
    </Collapsible>
  );
};

export const DashboardPage = () => {
  return (
    <div className="p-6">
      <WelcomeHeader />
      <p className="text-muted-foreground mb-6">
        This is a simple example using WorkspaceDashboardBlock. Click the border on the right edge of the
        sidebar to expand/collapse it.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Card 1</h2>
          <p className="text-sm text-muted-foreground">Your content here</p>
        </div>
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Card 2</h2>
          <p className="text-sm text-muted-foreground">Your content here</p>
        </div>
        <div className="p-4 border rounded-lg">
          <h2 className="font-semibold mb-2">Card 3</h2>
          <p className="text-sm text-muted-foreground">Your content here</p>
        </div>
      </div>
    </div>
  );
};

