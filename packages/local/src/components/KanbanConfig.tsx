import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ctesibius/meccs-ui/components/ui/dialog";
import { Button } from "@ctesibius/meccs-ui/components/ui/button";
import { Label } from "@ctesibius/meccs-ui/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ctesibius/meccs-ui/components/ui/select";
import { Checkbox } from "@ctesibius/meccs-ui/components/ui/checkbox";
import { Separator } from "@ctesibius/meccs-ui/components/ui/separator";
import { Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KanbanConfigState {
  grouping: "status" | "assignee" | "priority" | "custom";
  customGroupingField?: string;
  visibleColumns: string[];
  columnColors: Record<string, string>;
  sorting: "none" | "order" | "date" | "priority" | "title";
  filters: {
    assignees: string[];
    priorities: string[];
    tags: string[];
  };
}

const defaultConfig: KanbanConfigState = {
  grouping: "status",
  visibleColumns: ["todo", "in-progress", "review", "done"],
  columnColors: {},
  sorting: "order",
  filters: {
    assignees: [],
    priorities: [],
    tags: [],
  },
};

interface KanbanConfigProps {
  config: KanbanConfigState;
  onConfigChange: (config: KanbanConfigState) => void;
  availableAssignees: Array<{ id: string; name: string }>;
  availablePriorities: string[];
  availableTags: string[];
  availableColumns: Array<{ id: string; value: string; title: string }>;
}

export const KanbanConfig: React.FC<KanbanConfigProps> = ({
  config,
  onConfigChange,
  availableAssignees,
  availablePriorities,
  availableTags,
  availableColumns,
}) => {
  const [open, setOpen] = React.useState(false);
  const [localConfig, setLocalConfig] = React.useState<KanbanConfigState>(config);

  React.useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleConfigChange = (updates: Partial<KanbanConfigState>) => {
    const newConfig = { ...localConfig, ...updates };
    setLocalConfig(newConfig);
  };

  const handleApply = () => {
    onConfigChange(localConfig);
    setOpen(false);
  };

  const handleReset = () => {
    setLocalConfig(defaultConfig);
  };

  const toggleColumnVisibility = (columnValue: string) => {
    const newVisibleColumns = localConfig.visibleColumns.includes(columnValue)
      ? localConfig.visibleColumns.filter((v) => v !== columnValue)
      : [...localConfig.visibleColumns, columnValue];
    handleConfigChange({ visibleColumns: newVisibleColumns });
  };

  const toggleFilter = (
    filterType: "assignees" | "priorities" | "tags",
    value: string
  ) => {
    const currentFilters = localConfig.filters[filterType];
    const newFilters = currentFilters.includes(value)
      ? currentFilters.filter((v) => v !== value)
      : [...currentFilters, value];
    handleConfigChange({
      filters: { ...localConfig.filters, [filterType]: newFilters },
    });
  };

  const colorPresets = [
    { label: "Muted", value: "bg-muted" },
    { label: "Primary", value: "bg-primary/10" },
    { label: "Warning", value: "bg-warning/10" },
    { label: "Success", value: "bg-success/10" },
    { label: "Info", value: "bg-info/10" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4 mr-2" />
          Configure
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Kanban Configuration</DialogTitle>
          <DialogDescription>
            Customize how your Kanban board is displayed and organized.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Grouping */}
          <div className="space-y-2">
            <Label>Group By</Label>
            <Select
              value={localConfig.grouping}
              onValueChange={(value) =>
                handleConfigChange({
                  grouping: value as KanbanConfigState["grouping"],
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="status">Status</SelectItem>
                <SelectItem value="assignee">Assignee</SelectItem>
                <SelectItem value="priority">Priority</SelectItem>
                <SelectItem value="custom">Custom Field</SelectItem>
              </SelectContent>
            </Select>
            {localConfig.grouping === "custom" && (
              <div className="mt-2">
                <Label>Custom Field Name</Label>
                <input
                  type="text"
                  className="w-full px-3 py-2 rounded-md border border-input bg-background"
                  placeholder="e.g., category, type"
                  value={localConfig.customGroupingField || ""}
                  onChange={(e) =>
                    handleConfigChange({ customGroupingField: e.target.value })
                  }
                />
              </div>
            )}
          </div>

          <Separator />

          {/* Column Visibility */}
          <div className="space-y-2">
            <Label>Visible Columns</Label>
            <div className="space-y-2">
              {availableColumns.map((column) => (
                <div key={column.id} className="flex items-center space-x-2">
                  <Checkbox
                    checked={localConfig.visibleColumns.includes(column.value)}
                    onCheckedChange={() => toggleColumnVisibility(column.value)}
                  />
                  <Label className="font-normal">{column.title}</Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Column Colors */}
          <div className="space-y-2">
            <Label>Column Colors</Label>
            <div className="space-y-3">
              {availableColumns.map((column) => (
                <div key={column.id} className="flex items-center justify-between">
                  <Label className="font-normal">{column.title}</Label>
                  <Select
                    value={localConfig.columnColors[column.value] || "bg-muted"}
                    onValueChange={(value) =>
                      handleConfigChange({
                        columnColors: {
                          ...localConfig.columnColors,
                          [column.value]: value,
                        },
                      })
                    }
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {colorPresets.map((preset) => (
                        <SelectItem key={preset.value} value={preset.value}>
                          {preset.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Sorting */}
          <div className="space-y-2">
            <Label>Sort Within Columns</Label>
            <Select
              value={localConfig.sorting}
              onValueChange={(value) =>
                handleConfigChange({
                  sorting: value as KanbanConfigState["sorting"],
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">No Sorting</SelectItem>
                <SelectItem value="order">Custom Order</SelectItem>
                <SelectItem value="date">Due Date</SelectItem>
                <SelectItem value="priority">Priority</SelectItem>
                <SelectItem value="title">Title</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Filters */}
          <div className="space-y-4">
            <Label>Filters</Label>

            {/* Assignee Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Assignees</Label>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {availableAssignees.map((assignee) => (
                  <div key={assignee.id} className="flex items-center space-x-2">
                    <Checkbox
                      checked={localConfig.filters.assignees.includes(assignee.id)}
                      onCheckedChange={() => toggleFilter("assignees", assignee.id)}
                    />
                    <Label className="font-normal">{assignee.name}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Priorities</Label>
              <div className="space-y-2">
                {availablePriorities.map((priority) => (
                  <div key={priority} className="flex items-center space-x-2">
                    <Checkbox
                      checked={localConfig.filters.priorities.includes(priority)}
                      onCheckedChange={() => toggleFilter("priorities", priority)}
                    />
                    <Label className="font-normal capitalize">{priority}</Label>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags Filter */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Tags</Label>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {availableTags.map((tag) => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      checked={localConfig.filters.tags.includes(tag)}
                      onCheckedChange={() => toggleFilter("tags", tag)}
                    />
                    <Label className="font-normal">{tag}</Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={handleReset}>
            Reset
          </Button>
          <Button onClick={handleApply}>Apply</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

