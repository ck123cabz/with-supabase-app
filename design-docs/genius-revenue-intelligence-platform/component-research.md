# ShadCN Component Research Document
## Genius Revenue Intelligence Platform v2.0

## Installation Commands

### Quick Install All Core Components
```bash
npx shadcn@latest add form input button card alert badge sidebar dialog tabs select table progress calendar label checkbox dropdown-menu avatar separator breadcrumb
```

### Install Additional Dependencies
```bash
# For data tables with advanced features
pnpm add @tanstack/react-table

# For the sidebar blocks
npx shadcn@latest add collapsible

# For complete dashboard
npx shadcn@latest add dashboard-01
```

---

## Component Details & Implementation

### Component: Form
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-label, @radix-ui/react-slot, @hookform/resolvers, zod, react-hook-form

**Implementation:**
Forms with validation using React Hook Form and Zod schema validation.

**Best Example - Form with Validation:**
```tsx
"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const FormSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
})

export default function InputForm() {
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: "",
    },
  })

  function onSubmit(data: z.infer<typeof FormSchema>) {
    // Handle form submission
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="shadcn" {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}
```

**Key Props:** 
- `form`: Form control object from useForm
- `onSubmit`: Form submission handler
- `resolver`: Zod schema resolver for validation

---

### Component: Input
**Type:** registry:ui  
**Dependencies:** None

**Implementation:**
Basic input field with various types and states.

**Best Example - Email/Password:**
```tsx
<Input type="email" placeholder="Email" />
<Input type="password" placeholder="Password" />
<Input type="text" placeholder="Name" disabled />
<Input type="file" />
```

**Key Props:**
- `type`: text, email, password, number, file, etc.
- `placeholder`: Placeholder text
- `disabled`: Disabled state
- `required`: Required field

---

### Component: Button
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-slot

**Implementation:**
Versatile button component with multiple variants.

**Best Example - Button Variants:**
```tsx
<Button>Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// With loading state
<Button disabled>
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Please wait
</Button>
```

**Key Props:**
- `variant`: default, destructive, outline, secondary, ghost, link
- `size`: default, sm, lg, icon
- `asChild`: Render as child component
- `disabled`: Disabled state

---

### Component: Card
**Type:** registry:ui  
**Dependencies:** None

**Implementation:**
Container component with header, content, and footer sections.

**Best Example - Card with Form:**
```tsx
<Card className="w-[350px]">
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one-click.</CardDescription>
  </CardHeader>
  <CardContent>
    <form>
      <div className="grid w-full items-center gap-6">
        <div className="flex flex-col gap-3">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Name of your project" />
        </div>
        <div className="flex flex-col gap-3">
          <Label htmlFor="framework">Framework</Label>
          <Select>
            <SelectTrigger id="framework">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectItem value="next">Next.js</SelectItem>
              <SelectItem value="sveltekit">SvelteKit</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </form>
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button variant="outline">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>
```

**Key Props:**
- `className`: Custom styling
- Children components: CardHeader, CardTitle, CardDescription, CardContent, CardFooter

---

### Component: Alert
**Type:** registry:ui  
**Dependencies:** None

**Implementation:**
Alert notification component for messages and warnings.

**Best Example:**
```tsx
<Alert>
  <Terminal className="h-4 w-4" />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components to your app using the cli.
  </AlertDescription>
</Alert>

<Alert variant="destructive">
  <AlertCircle className="h-4 w-4" />
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    Your session has expired. Please log in again.
  </AlertDescription>
</Alert>
```

**Key Props:**
- `variant`: default, destructive
- Children components: AlertTitle, AlertDescription

---

### Component: Badge
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-slot

**Implementation:**
Small status indicator components.

**Best Example:**
```tsx
<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>

// Status indicators
<Badge className="bg-green-500">Active</Badge>
<Badge className="bg-yellow-500">Pending</Badge>
<Badge className="bg-red-500">Failed</Badge>
```

**Key Props:**
- `variant`: default, secondary, destructive, outline
- `className`: Custom styling for colors

---

### Component: Sidebar
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-slot, class-variance-authority, lucide-react

**Implementation:**
Modern collapsible sidebar with navigation.

**Best Example - Collapsible Icon Sidebar (sidebar-07):**
```tsx
<SidebarProvider>
  <AppSidebar />
  <SidebarInset>
    <header className="flex h-16 shrink-0 items-center gap-2">
      <SidebarTrigger className="-ml-1" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </header>
    <div className="flex flex-1 flex-col gap-4 p-4">
      {/* Main content */}
    </div>
  </SidebarInset>
</SidebarProvider>
```

**Key Features:**
- Collapsible to icon-only mode
- Team switcher
- Navigation with submenus
- User profile dropdown
- Mobile responsive

---

### Component: Dialog
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-dialog

**Implementation:**
Modal dialog for confirmations and detailed views.

**Best Example:**
```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Edit Profile</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Make changes to your profile here. Click save when you're done.
      </DialogDescription>
    </DialogHeader>
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Name
        </Label>
        <Input id="name" value="Pedro Duarte" className="col-span-3" />
      </div>
    </div>
    <DialogFooter>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

**Key Props:**
- `open`: Controlled open state
- `onOpenChange`: Open state change handler
- Children components: DialogTrigger, DialogContent, DialogHeader, DialogFooter

---

### Component: Tabs
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-tabs

**Implementation:**
Tab navigation for organizing content.

**Best Example:**
```tsx
<Tabs defaultValue="account" className="w-[400px]">
  <TabsList className="grid w-full grid-cols-2">
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>
          Make changes to your account here. Click save when you're done.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <Label htmlFor="name">Name</Label>
          <Input id="name" defaultValue="Pedro Duarte" />
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  </TabsContent>
  <TabsContent value="password">
    {/* Password content */}
  </TabsContent>
</Tabs>
```

**Key Props:**
- `defaultValue`: Default active tab
- `value`: Controlled active tab
- `onValueChange`: Tab change handler

---

### Component: Select
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-select

**Implementation:**
Dropdown select component.

**Best Example:**
```tsx
<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectLabel>Fruits</SelectLabel>
      <SelectItem value="apple">Apple</SelectItem>
      <SelectItem value="banana">Banana</SelectItem>
      <SelectItem value="blueberry">Blueberry</SelectItem>
      <SelectItem value="grapes">Grapes</SelectItem>
      <SelectItem value="pineapple">Pineapple</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>
```

**Key Props:**
- `value`: Selected value
- `onValueChange`: Value change handler
- `disabled`: Disabled state
- `placeholder`: Placeholder text

---

### Component: Table
**Type:** registry:ui  
**Dependencies:** None (for advanced tables: @tanstack/react-table)

**Implementation:**
Basic table component with header and body.

**Best Example - Data Table with Sorting/Filtering:**
```tsx
// Using @tanstack/react-table
const table = useReactTable({
  data,
  columns,
  onSortingChange: setSorting,
  onColumnFiltersChange: setColumnFilters,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
})

return (
  <div>
    <div className="flex items-center py-4">
      <Input
        placeholder="Filter emails..."
        value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
        onChange={(event) =>
          table.getColumn("email")?.setFilterValue(event.target.value)
        }
        className="max-w-sm"
      />
    </div>
    <div className="rounded-md border">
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
            <TableRow key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
)
```

**Key Features:**
- Sorting
- Filtering
- Pagination
- Row selection
- Column visibility

---

### Component: Progress
**Type:** registry:ui  
**Dependencies:** @radix-ui/react-progress

**Implementation:**
Progress indicator component.

**Best Example:**
```tsx
const [progress, setProgress] = React.useState(13)

React.useEffect(() => {
  const timer = setTimeout(() => setProgress(66), 500)
  return () => clearTimeout(timer)
}, [])

return <Progress value={progress} className="w-[60%]" />
```

**Key Props:**
- `value`: Progress value (0-100)
- `max`: Maximum value (default 100)
- `className`: Custom styling

---

### Component: Calendar
**Type:** registry:ui  
**Dependencies:** react-day-picker, date-fns

**Implementation:**
Date picker calendar component.

**Best Example - Date Range Picker:**
```tsx
const [date, setDate] = React.useState<DateRange | undefined>({
  from: new Date(2022, 0, 20),
  to: addDays(new Date(2022, 0, 20), 20),
})

return (
  <Calendar
    initialFocus
    mode="range"
    defaultMonth={date?.from}
    selected={date}
    onSelect={setDate}
    numberOfMonths={2}
  />
)
```

**Key Props:**
- `mode`: single, range, multiple
- `selected`: Selected date(s)
- `onSelect`: Date selection handler
- `disabled`: Disabled dates
- `numberOfMonths`: Number of months to display

---

## Complex UI Patterns

### Authentication Form Pattern
```tsx
// Complete login form with validation
const LoginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
})

export function LoginForm() {
  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: z.infer<typeof LoginSchema>) {
    // Handle login
  }

  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Enter your credentials to access your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
```

### Campaign Dashboard Pattern
```tsx
// Campaign status table with real-time updates
export function CampaignTable({ campaigns }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Campaigns</CardTitle>
        <CardDescription>
          Monitor all campaigns in real-time
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Client</TableHead>
              <TableHead>Phase</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Response Time</TableHead>
              <TableHead>AI Recommendation</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {campaigns.map((campaign) => (
              <TableRow key={campaign.id}>
                <TableCell>{campaign.client}</TableCell>
                <TableCell>
                  <Badge variant="outline">Phase {campaign.phase}</Badge>
                </TableCell>
                <TableCell>
                  <Badge 
                    className={cn(
                      campaign.status === 'active' && "bg-green-500",
                      campaign.status === 'warning' && "bg-yellow-500",
                      campaign.status === 'critical' && "bg-red-500"
                    )}
                  >
                    {campaign.status}
                  </Badge>
                </TableCell>
                <TableCell>{campaign.responseTime}</TableCell>
                <TableCell>
                  <Alert>
                    <AlertDescription>
                      {campaign.aiRecommendation}
                    </AlertDescription>
                  </Alert>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
```

### Phase Management Pattern
```tsx
// Phase progression component
export function PhaseProgress({ currentPhase, phases }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {phases.map((phase, index) => (
          <div key={phase.id} className="flex items-center space-x-4">
            <Badge 
              variant={
                index < currentPhase ? "default" : 
                index === currentPhase ? "secondary" : 
                "outline"
              }
            >
              Phase {index + 1}
            </Badge>
            <div className="flex-1">
              <p className="text-sm font-medium">{phase.name}</p>
              <Progress 
                value={index < currentPhase ? 100 : index === currentPhase ? phase.progress : 0} 
                className="h-2"
              />
            </div>
            {index === currentPhase && (
              <Button size="sm">Unlock Next</Button>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
```

## Integration Notes

### Supabase Integration
- Forms should use server actions for database operations
- Real-time updates via Supabase subscriptions
- Row-level security for multi-tenant data

### AI Integration Points
- Alert components for AI recommendations
- Badge components for confidence scores
- Button components for one-click AI actions
- Progress components for AI processing status

### Mobile Responsiveness
- All components support responsive design
- Sidebar collapses on mobile
- Tables scroll horizontally on small screens
- Dialogs adapt to full-screen on mobile

## Performance Considerations
- Use React.memo for expensive components
- Implement virtual scrolling for large tables
- Lazy load calendar and complex components
- Optimize re-renders with proper state management

## Accessibility
- All components support keyboard navigation
- ARIA labels included by default
- Focus management in dialogs and modals
- Screen reader announcements for dynamic content

---

This research provides complete implementation details for all components required by the Genius Revenue Intelligence Platform v2.0.