# Genius Revenue Intelligence Platform - Component Research

## Installation Commands:
```bash
npx shadcn@latest add @shadcn/card @shadcn/progress @shadcn/badge @shadcn/button @shadcn/alert @shadcn/separator @shadcn/tabs @shadcn/form @shadcn/input @shadcn/textarea @shadcn/table @shadcn/avatar @shadcn/sidebar @shadcn/collapsible @shadcn/command @shadcn/dialog @shadcn/label @shadcn/chart
```

## Component Research:

### Component: Card
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** None  
**Key Props:** className, children  
**Usage:** Content containers for phases, candidate profiles, and dashboard sections

### Component: Progress
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-progress  
**Key Props:** value, max, className  
**Usage:** Phase completion indicators, campaign health meters, skill ratings

### Component: Badge
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-slot  
**Key Props:** variant, className, children  
**Usage:** Phase status indicators, candidate ratings, success probability indicators

### Component: Button
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-slot  
**Key Props:** variant, size, onClick, disabled, children  
**Usage:** Phase action buttons, rating actions, AI actions, navigation items

### Component: Alert
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** None  
**Key Props:** variant, className, children  
**Usage:** Phase notifications, AI recommendations, error messages, success messages

### Component: Separator
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-separator  
**Key Props:** orientation, className  
**Usage:** Visual phase dividers, section dividers in sidebar

### Component: Tabs
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-tabs  
**Key Props:** defaultValue, value, onValueChange, children  
**Usage:** Phase navigation, candidate view modes, campaign sections

### Component: Form
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-label, @radix-ui/react-slot, @hookform/resolvers, zod, react-hook-form  
**Key Props:** onSubmit, children  
**Usage:** Rating and feedback forms, authentication forms, phase action forms

### Component: Input
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** None  
**Key Props:** type, placeholder, value, onChange, required, disabled  
**Usage:** Custom question fields, email/password fields, search fields

### Component: Textarea
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** None  
**Key Props:** placeholder, value, onChange, rows, disabled  
**Usage:** Notes and feedback, message input, long-form content

### Component: Table
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** None  
**Key Props:** children  
**Usage:** Candidate comparison view, campaign status grid, data tables

**Best Example:** data-table-demo
```tsx
"use client"

import * as React from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

import { Button } from "@/registry/new-york-v4/ui/button"
import { Checkbox } from "@/registry/new-york-v4/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/new-york-v4/ui/dropdown-menu"
import { Input } from "@/registry/new-york-v4/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/new-york-v4/ui/table"

const data: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com",
  },
  // ... more data
]

export type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <div className="capitalize">{row.getValue("status")}</div>
    ),
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
          <ArrowUpDown />
        </Button>
      )
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"))
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
      return <div className="text-right font-medium">{formatted}</div>
    },
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(payment.id)}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View customer</DropdownMenuItem>
            <DropdownMenuItem>View payment details</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  })

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter emails..."
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                )
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="overflow-hidden rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="text-muted-foreground flex-1 text-sm">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
```

### Component: Avatar
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-avatar  
**Key Props:** src, alt, fallback, className  
**Usage:** Candidate profile images, operator profile, team member presence

### Component: Sidebar
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-slot, class-variance-authority, lucide-react  
**Key Props:** children, className  
**Usage:** Main navigation container for operator dashboard

**Best Example:** sidebar-demo
```tsx
"use client"

import {
  CalendarIcon,
  HomeIcon,
  InboxIcon,
  SearchIcon,
  SettingsIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/new-york-v4/ui/sidebar"

// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: HomeIcon,
  },
  {
    title: "Inbox",
    url: "#",
    icon: InboxIcon,
  },
  {
    title: "Calendar",
    url: "#",
    icon: CalendarIcon,
  },
  {
    title: "Search",
    url: "#",
    icon: SearchIcon,
  },
  {
    title: "Settings",
    url: "#",
    icon: SettingsIcon,
  },
]

export default function AppSidebar() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <a href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center justify-between px-4">
          <SidebarTrigger />
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

### Component: Collapsible
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-collapsible  
**Key Props:** open, onOpenChange, children  
**Usage:** Expandable sections in sidebar navigation

### Component: Command
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** cmdk  
**Key Props:** className, children  
**Usage:** Universal AI assistant command palette

**Best Example:** command-demo
```tsx
import {
  Calculator,
  Calendar,
  CreditCard,
  Settings,
  Smile,
  User,
} from "lucide-react"

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/new-york-v4/ui/command"

export default function CommandDemo() {
  return (
    <Command className="rounded-lg border shadow-md md:min-w-[450px]">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <Calendar />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem>
            <Smile />
            <span>Search Emoji</span>
          </CommandItem>
          <CommandItem disabled>
            <Calculator />
            <span>Calculator</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <User />
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <CreditCard />
            <span>Billing</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
```

### Component: Dialog
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-dialog  
**Key Props:** open, onOpenChange, children  
**Usage:** Confirmation dialogs, command palette modal, messaging interface

### Component: Label
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** @radix-ui/react-label  
**Key Props:** htmlFor, children, className  
**Usage:** Field labels for forms

### Component: Chart
**Type:** registry:ui  
**Files:** 1 file(s)  
**Dependencies:** recharts@2.15.4, lucide-react  
**Key Props:** data, children  
**Usage:** Revenue and analytics charts, data visualization

## Implementation Notes:

1. **Form Validation**: Use react-hook-form with zod for form validation
2. **Data Tables**: Use @tanstack/react-table for advanced table functionality
3. **Command Palette**: Use cmdk for search and command functionality
4. **Charts**: Use recharts for data visualization
5. **Icons**: Use lucide-react for consistent iconography
6. **Responsive Design**: All components support responsive design out of the box
7. **Accessibility**: All components are built with accessibility in mind using Radix UI primitives

## Dependencies to Install:
```bash
npm install @radix-ui/react-progress @radix-ui/react-separator @radix-ui/react-tabs @radix-ui/react-avatar @radix-ui/react-collapsible @radix-ui/react-dialog @radix-ui/react-label @hookform/resolvers zod react-hook-form cmdk recharts@2.15.4 @tanstack/react-table
```
