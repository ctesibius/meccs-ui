import { useState, useEffect, useMemo, useRef } from "react";
import {
  Table,
  TableRoot,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
  Button,
  Separator,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  ScrollArea,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Checkbox,
} from "@ctesibius/meccs-ui";
import { Code, ArrowUpDown, ArrowUp, ArrowDown, Search, Filter, Check } from "lucide-react";
import { toast } from "sonner";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

interface WorkspaceData {
  workspace: string;
  owner: string;
  status: "Live" | "Inactive" | "Downtime";
  costs: string;
  region: string;
  capacity: string;
  lastEdited: string;
}

const mockData: WorkspaceData[] = [
  {
    workspace: "sales_by_day_api",
    owner: "John Doe",
    status: "Live",
    costs: "$3,509.00",
    region: "US-West 1",
    capacity: "99%",
    lastEdited: "23/09/2023 13:00",
  },
  {
    workspace: "marketing_campaign",
    owner: "Jane Smith",
    status: "Live",
    costs: "$5,720.00",
    region: "US-East 2",
    capacity: "80%",
    lastEdited: "22/09/2023 10:45",
  },
  {
    workspace: "sales_campaign",
    owner: "Jane Smith",
    status: "Live",
    costs: "$5,720.00",
    region: "US-East 2",
    capacity: "80%",
    lastEdited: "22/09/2023 10:45",
  },
  {
    workspace: "development_env",
    owner: "Mike Johnson",
    status: "Inactive",
    costs: "$4,200.00",
    region: "EU-West 1",
    capacity: "60%",
    lastEdited: "21/09/2023 14:30",
  },
  {
    workspace: "new_workspace_1",
    owner: "Alice Brown",
    status: "Inactive",
    costs: "$2,100.00",
    region: "US-West 2",
    capacity: "75%",
    lastEdited: "24/09/2023 09:15",
  },
  {
    workspace: "test_environment",
    owner: "David Clark",
    status: "Downtime",
    costs: "$800.00",
    region: "EU-Central 1",
    capacity: "40%",
    lastEdited: "25/09/2023 16:20",
  },
  {
    workspace: "analytics_dashboard",
    owner: "Sarah Wilson",
    status: "Live",
    costs: "$6,500.00",
    region: "US-West 1",
    capacity: "90%",
    lastEdited: "26/09/2023 11:30",
  },
  {
    workspace: "research_project",
    owner: "Michael Adams",
    status: "Live",
    costs: "$3,900.00",
    region: "US-East 1",
    capacity: "70%",
    lastEdited: "27/09/2023 08:45",
  },
  {
    workspace: "training_environment",
    owner: "Laura White",
    status: "Live",
    costs: "$2,500.00",
    region: "EU-North 1",
    capacity: "55%",
    lastEdited: "28/09/2023 12:15",
  },
];

// IndeterminateCheckbox component for row selection
const IndeterminateCheckbox = ({
  indeterminate,
  className,
  checked,
  onChange,
  ...rest
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  indeterminate?: boolean;
}) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof indeterminate === "boolean" && ref.current) {
      ref.current.indeterminate = !checked && indeterminate;
    }
  }, [indeterminate, checked]);

  return (
    <div className="relative">
      <input
        ref={ref}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
        {...rest}
      />
      <div
        className={`peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
          checked || indeterminate
            ? "bg-primary text-primary-foreground"
            : "bg-background"
        } ${className || ""}`}
        data-state={checked ? "checked" : indeterminate ? "indeterminate" : "unchecked"}
      >
        {(checked || indeterminate) && (
          <div className="flex items-center justify-center text-current">
            {indeterminate && !checked ? (
              <div className="h-0.5 w-2.5 bg-primary-foreground" />
            ) : (
              <Check className="h-4 w-4" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

type SortField = "workspace" | "owner" | "status" | "costs" | "region" | "capacity" | "lastEdited";
type SortDirection = "asc" | "desc";

// Actionable Table Example Component
const ActionableTableExample = () => {
  const [rowSelection, setRowSelection] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Pre-select the 1st and 3rd row for demo purpose
    setRowSelection({ "1": true, "3": true });
  }, []);

  const workspacesColumns = useMemo(
    () => [
      {
        id: "select",
        header: ({ table }: { table: any }) => (
          <IndeterminateCheckbox
            checked={table.getIsAllRowsSelected()}
            indeterminate={table.getIsSomeRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }: { row: any }) => (
          <IndeterminateCheckbox
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            indeterminate={row.getIsSomeSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
        enableSorting: false,
      },
      {
        header: "Workspace",
        accessorKey: "workspace",
        enableSorting: true,
      },
      {
        header: "Owner",
        accessorKey: "owner",
        enableSorting: true,
      },
      {
        header: "Status",
        accessorKey: "status",
        enableSorting: false,
        cell: ({ row }: { row: any }) => {
          const status = row.original.status as WorkspaceData["status"];
          const variants: Record<WorkspaceData["status"], "default" | "secondary" | "destructive"> = {
            Live: "default",
            Inactive: "secondary",
            Downtime: "destructive",
          };
          return <Badge variant={variants[status]}>{status}</Badge>;
        },
      },
      {
        header: "Region",
        accessorKey: "region",
        enableSorting: false,
      },
      {
        header: "Capacity",
        accessorKey: "capacity",
        enableSorting: false,
      },
      {
        header: "Costs",
        accessorKey: "costs",
        enableSorting: false,
        cell: ({ row }: { row: any }) => (
          <span className="text-right block">{row.original.costs}</span>
        ),
      },
      {
        header: "Last edited",
        accessorKey: "lastEdited",
        enableSorting: false,
        cell: ({ row }: { row: any }) => (
          <span className="text-right block">{row.original.lastEdited}</span>
        ),
      },
    ],
    []
  );

  const table = useReactTable({
    data: mockData,
    columns: workspacesColumns,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    state: {
      rowSelection,
    },
  });

  const selectedCount = Object.keys(rowSelection).length;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Workspaces</CardTitle>
            <CardDescription>
              {selectedCount > 0
                ? `${selectedCount} ${selectedCount === 1 ? "workspace" : "workspaces"} selected`
                : "Select workspaces to perform bulk actions"}
            </CardDescription>
          </div>
          {selectedCount > 0 && (
            <div className="flex gap-2">
              <Button size="sm" variant="outline">
                Export Selected
              </Button>
              <Button size="sm" variant="destructive">
                Delete Selected
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <TableRoot>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={
                        header.id === "costs" || header.id === "lastEdited"
                          ? "text-right"
                          : ""
                      }
                    >
                      {header.column.getCanSort() && header.id !== "select" ? (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0 font-semibold hover:bg-transparent"
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {header.column.getIsSorted() === "asc" ? (
                            <ArrowUp className="ml-1 h-4 w-4" />
                          ) : header.column.getIsSorted() === "desc" ? (
                            <ArrowDown className="ml-1 h-4 w-4" />
                          ) : (
                            <ArrowUpDown className="ml-1 h-4 w-4 opacity-50" />
                          )}
                        </Button>
                      ) : (
                        flexRender(header.column.columnDef.header, header.getContext())
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  onClick={() => row.toggleSelected(!row.getIsSelected())}
                  className={`cursor-pointer select-none ${
                    row.getIsSelected() ? "bg-muted/50" : ""
                  }`}
                >
                  {row.getVisibleCells().map((cell, index) => (
                    <TableCell
                      key={cell.id}
                      className={`relative ${
                        cell.column.id === "costs" || cell.column.id === "lastEdited"
                          ? "text-right"
                          : ""
                      }`}
                    >
                      {index === 0 && row.getIsSelected() && (
                        <div className="absolute inset-y-0 left-0 w-0.5 bg-primary" />
                      )}
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableRoot>
      </CardContent>
    </Card>
  );
};

export const TableShowcase = () => {
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [currentCodeModal, setCurrentCodeModal] = useState<{ title: string; code: string } | null>(null);

  // Filtering state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");
  const [selectedOwner, setSelectedOwner] = useState<string>("");

  // Sorting state
  const [sortField, setSortField] = useState<SortField | "">("");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  // Get unique owners for filter dropdown
  const uniqueOwners = Array.from(new Set(mockData.map((item) => item.owner)));

  // Filter data
  const filterData = (item: WorkspaceData) => {
    const matchesSearch =
      !searchQuery ||
      item.workspace.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.region.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      !selectedStatus || selectedStatus === "All" || item.status === selectedStatus;

    const matchesOwner =
      !selectedOwner || selectedOwner === "All" || item.owner === selectedOwner;

    return matchesSearch && matchesStatus && matchesOwner;
  };

  // Sort data
  const sortedAndFilteredData = [...mockData]
    .filter(filterData)
    .sort((a, b) => {
      if (!sortField) return 0;

      let aValue: string | number = a[sortField];
      let bValue: string | number = b[sortField];

      // Handle costs (remove $ and commas, parse as number)
      if (sortField === "costs") {
        aValue = parseFloat(aValue.replace(/[$,]/g, ""));
        bValue = parseFloat(bValue.replace(/[$,]/g, ""));
      }

      // Handle capacity (remove %)
      if (sortField === "capacity") {
        aValue = parseFloat(aValue.replace("%", ""));
        bValue = parseFloat(bValue.replace("%", ""));
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4 ml-1" />;
    return sortDirection === "asc" ? (
      <ArrowUp className="h-4 w-4 ml-1" />
    ) : (
      <ArrowDown className="h-4 w-4 ml-1" />
    );
  };

  const getStatusBadge = (status: WorkspaceData["status"]) => {
    const variants: Record<WorkspaceData["status"], "default" | "secondary" | "destructive"> = {
      Live: "default",
      Inactive: "secondary",
      Downtime: "destructive",
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="space-y-8">
      {/* Basic Table */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-stretch">
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Basic Table</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCurrentCodeModal({
                    title: "Basic Table",
                    code: `import { Table, TableRoot, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@ctesibius/meccs-ui";

<TableRoot>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Role</TableHead>
        <TableHead className="text-right">Actions</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell className="font-medium">John Doe</TableCell>
        <TableCell>Active</TableCell>
        <TableCell>Admin</TableCell>
        <TableCell className="text-right">...</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableRoot>`,
                  });
                  setCodeModalOpen(true);
                }}
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <TableRoot>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="text-right">Email</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">John Doe</TableCell>
                        <TableCell>Active</TableCell>
                        <TableCell>Admin</TableCell>
                        <TableCell className="text-right">john@example.com</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Jane Smith</TableCell>
                        <TableCell>Active</TableCell>
                        <TableCell>User</TableCell>
                        <TableCell className="text-right">jane@example.com</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Mike Johnson</TableCell>
                        <TableCell>Inactive</TableCell>
                        <TableCell>User</TableCell>
                        <TableCell className="text-right">mike@example.com</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableRoot>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Striped Rows */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Striped Rows</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCurrentCodeModal({
                    title: "Striped Rows",
                    code: `import { Table, TableRoot, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@ctesibius/meccs-ui";

<TableRoot>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow className="even:bg-muted/50">
        <TableCell>Item 1</TableCell>
        <TableCell>Active</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableRoot>`,
                  });
                  setCodeModalOpen(true);
                }}
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <TableRoot>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Workspace</TableHead>
                        <TableHead>Owner</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Costs</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockData.slice(0, 4).map((item, index) => (
                        <TableRow key={item.workspace} className={index % 2 === 1 ? "bg-muted/30" : ""}>
                          <TableCell className="font-medium">{item.workspace}</TableCell>
                          <TableCell>{item.owner}</TableCell>
                          <TableCell>{getStatusBadge(item.status)}</TableCell>
                          <TableCell className="text-right">{item.costs}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableRoot>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* With Footer */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Table with Footer</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCurrentCodeModal({
                    title: "Table with Footer",
                    code: `import { Table, TableRoot, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell } from "@ctesibius/meccs-ui";

<TableRoot>
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Item</TableHead>
        <TableHead className="text-right">Amount</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>Item 1</TableCell>
        <TableCell className="text-right">$100</TableCell>
      </TableRow>
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableHead>Total</TableHead>
        <TableHead className="text-right">$100</TableHead>
      </TableRow>
    </TableFooter>
  </Table>
</TableRoot>`,
                  });
                  setCodeModalOpen(true);
                }}
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <TableRoot>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Item</TableHead>
                        <TableHead>Quantity</TableHead>
                        <TableHead className="text-right">Price</TableHead>
                        <TableHead className="text-right">Total</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">Product A</TableCell>
                        <TableCell>2</TableCell>
                        <TableCell className="text-right">$50.00</TableCell>
                        <TableCell className="text-right">$100.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Product B</TableCell>
                        <TableCell>1</TableCell>
                        <TableCell className="text-right">$75.00</TableCell>
                        <TableCell className="text-right">$75.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">Product C</TableCell>
                        <TableCell>3</TableCell>
                        <TableCell className="text-right">$25.00</TableCell>
                        <TableCell className="text-right">$75.00</TableCell>
                      </TableRow>
                    </TableBody>
                    <TableFooter>
                      <TableRow>
                        <TableHead colSpan={3}>Total</TableHead>
                        <TableHead className="text-right">$250.00</TableHead>
                      </TableRow>
                    </TableFooter>
                  </Table>
                </TableRoot>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Middle Separator */}
        <Separator orientation="vertical" className="hidden lg:block" />

        {/* Column 2 */}
        <div className="space-y-8">
          {/* With Caption */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Table with Caption</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCurrentCodeModal({
                    title: "Table with Caption",
                    code: `import { Table, TableRoot, TableHeader, TableBody, TableCaption, TableHead, TableRow, TableCell } from "@ctesibius/meccs-ui";

<TableRoot>
  <Table>
    <TableCaption>A list of recent invoices</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Invoice</TableHead>
        <TableHead>Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow>
        <TableCell>INV-001</TableCell>
        <TableCell>Paid</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableRoot>`,
                  });
                  setCodeModalOpen(true);
                }}
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <TableRoot>
                  <Table>
                    <TableCaption>A list of recent transactions</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">TXN-001</TableCell>
                        <TableCell>$299.00</TableCell>
                        <TableCell>Completed</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">TXN-002</TableCell>
                        <TableCell>$149.00</TableCell>
                        <TableCell>Pending</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">TXN-003</TableCell>
                        <TableCell>$499.00</TableCell>
                        <TableCell>Completed</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TableRoot>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Scrollable Table */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Scrollable Table</h2>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCurrentCodeModal({
                    title: "Scrollable Table",
                    code: `import { Table, TableRoot, TableHeader, TableBody, TableHead, TableRow, TableCell } from "@ctesibius/meccs-ui";

<TableRoot className="max-h-96">
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead className="sticky top-0 bg-background z-10">Name</TableHead>
        <TableHead className="sticky top-0 bg-background z-10">Status</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {/* Long list of rows */}
    </TableBody>
  </Table>
</TableRoot>`,
                  });
                  setCodeModalOpen(true);
                }}
              >
                <Code className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
            <Card>
              <CardContent className="p-0">
                <TableRoot className="max-h-64">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="sticky top-0 bg-background z-10">Workspace</TableHead>
                        <TableHead className="sticky top-0 bg-background z-10">Owner</TableHead>
                        <TableHead className="sticky top-0 bg-background z-10">Region</TableHead>
                        <TableHead className="sticky top-0 bg-background z-10 text-right">Costs</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockData.map((item) => (
                        <TableRow key={item.workspace}>
                          <TableCell className="font-medium">{item.workspace}</TableCell>
                          <TableCell>{item.owner}</TableCell>
                          <TableCell>{item.region}</TableCell>
                          <TableCell className="text-right">{item.costs}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableRoot>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Separator />

      {/* Actionable Table with Row Selection */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Actionable Table with Row Selection</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Select rows, sort columns, and interact with data using TanStack Table
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setCurrentCodeModal({
                title: "Actionable Table with Row Selection",
                code: `import { useState, useEffect, useMemo, useRef } from "react";
import {
  Table,
  TableRoot,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Checkbox,
} from "@ctesibius/meccs-ui";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

const IndeterminateCheckbox = ({ indeterminate, ...rest }) => {
  const ref = useRef(null);
  useEffect(() => {
    if (typeof indeterminate === "boolean" && ref.current) {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
  }, [ref, indeterminate, rest.checked]);
  return <Checkbox ref={ref} {...rest} />;
};

const [rowSelection, setRowSelection] = useState({});

const columns = useMemo(() => [
  {
    id: "select",
    header: ({ table }) => (
      <IndeterminateCheckbox
        checked={table.getIsAllRowsSelected()}
        indeterminate={table.getIsSomeRowsSelected()}
        onChange={table.getToggleAllRowsSelectedHandler()}
      />
    ),
    cell: ({ row }) => (
      <IndeterminateCheckbox
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        indeterminate={row.getIsSomeSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  },
  { header: "Workspace", accessorKey: "workspace", enableSorting: true },
  { header: "Owner", accessorKey: "owner", enableSorting: true },
  // ... more columns
], []);

const table = useReactTable({
  data,
  columns,
  enableRowSelection: true,
  onRowSelectionChange: setRowSelection,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  state: { rowSelection },
});

return (
  <TableRoot>
    <Table>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>
      <TableBody>
        {table.getRowModel().rows.map((row) => (
          <TableRow
            key={row.id}
            onClick={() => row.toggleSelected(!row.getIsSelected())}
            className={row.getIsSelected() ? "bg-muted/50" : ""}
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableRoot>
);`,
              });
              setCodeModalOpen(true);
            }}
          >
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <ActionableTableExample />
      </div>

      <Separator />

      {/* Advanced: Filtering and Sorting */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Table with Filtering & Sorting</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Search, filter by status/owner, and sort by any column
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setCurrentCodeModal({
                title: "Table with Filtering & Sorting",
                code: `import { useState } from "react";
import {
  Table,
  TableRoot,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@ctesibius/meccs-ui";

const [searchQuery, setSearchQuery] = useState("");
const [selectedStatus, setSelectedStatus] = useState("");
const [sortField, setSortField] = useState("");
const [sortDirection, setSortDirection] = useState("asc");

// Filter and sort logic
const filteredData = data
  .filter((item) => {
    const matchesSearch = !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !selectedStatus ||
      selectedStatus === "All" || item.status === selectedStatus;
    return matchesSearch && matchesStatus;
  })
  .sort((a, b) => {
    // Sorting logic
  });

return (
  <div className="space-y-4">
    {/* Filters */}
    <div className="flex gap-2">
      <Input
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <Select value={selectedStatus} onValueChange={setSelectedStatus}>
        <SelectTrigger>
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="All">All</SelectItem>
          <SelectItem value="Active">Active</SelectItem>
        </SelectContent>
      </Select>
    </div>

    {/* Table */}
    <TableRoot>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleSort("name")}
              >
                Name {getSortIcon("name")}
              </Button>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredData.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableRoot>
  </div>
);`,
              });
              setCodeModalOpen(true);
            }}
          >
            <Code className="h-4 w-4 mr-2" />
            View Code
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Workspaces</CardTitle>
            <CardDescription>
              Overview of all registered workspaces. Use filters and sorting to find specific workspaces.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search workspaces, owners, regions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="All Statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Statuses</SelectItem>
                  <SelectItem value="Live">Live</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Downtime">Downtime</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedOwner} onValueChange={setSelectedOwner}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="All Owners" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Owners</SelectItem>
                  {uniqueOwners.map((owner) => (
                    <SelectItem key={owner} value={owner}>
                      {owner}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Table */}
            <TableRoot>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("workspace")}
                      >
                        Workspace
                        {getSortIcon("workspace")}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("owner")}
                      >
                        Owner
                        {getSortIcon("owner")}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("status")}
                      >
                        Status
                        {getSortIcon("status")}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("region")}
                      >
                        Region
                        {getSortIcon("region")}
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("capacity")}
                      >
                        Capacity
                        {getSortIcon("capacity")}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("costs")}
                      >
                        Costs
                        {getSortIcon("costs")}
                      </Button>
                    </TableHead>
                    <TableHead className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 font-semibold"
                        onClick={() => handleSort("lastEdited")}
                      >
                        Last Edited
                        {getSortIcon("lastEdited")}
                      </Button>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedAndFilteredData.length > 0 ? (
                    sortedAndFilteredData.map((item) => (
                      <TableRow key={item.workspace}>
                        <TableCell className="font-medium">{item.workspace}</TableCell>
                        <TableCell>{item.owner}</TableCell>
                        <TableCell>{getStatusBadge(item.status)}</TableCell>
                        <TableCell>{item.region}</TableCell>
                        <TableCell>{item.capacity}</TableCell>
                        <TableCell className="text-right">{item.costs}</TableCell>
                        <TableCell className="text-right">{item.lastEdited}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                        No results found. Try adjusting your filters.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableRoot>
          </CardContent>
        </Card>
      </div>

      {/* Code Modal */}
      <Dialog open={codeModalOpen} onOpenChange={setCodeModalOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>{currentCodeModal?.title || "Code Example"}</DialogTitle>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] rounded-md border p-4">
            <pre className="text-sm">
              <code>{currentCodeModal?.code || ""}</code>
            </pre>
          </ScrollArea>
          <div className="flex justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => {
                if (currentCodeModal?.code) {
                  navigator.clipboard.writeText(currentCodeModal.code);
                  toast.success("Code copied to clipboard!");
                }
              }}
            >
              <Code className="h-4 w-4 mr-2" />
              Copy Code
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

