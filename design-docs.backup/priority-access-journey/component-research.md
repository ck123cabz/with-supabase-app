# ShadCN Component Research - AI-Powered Revenue Intelligence Engine

## Installation Commands

```bash
# Install all required components at once
npx shadcn@latest add @shadcn/form @shadcn/input @shadcn/input-otp @shadcn/button @shadcn/select @shadcn/textarea @shadcn/checkbox @shadcn/radio-group @shadcn/label @shadcn/sidebar @shadcn/navigation-menu @shadcn/command @shadcn/tabs @shadcn/breadcrumb @shadcn/separator @shadcn/scroll-area @shadcn/card @shadcn/table @shadcn/badge @shadcn/progress @shadcn/avatar @shadcn/skeleton @shadcn/dialog @shadcn/alert-dialog @shadcn/alert @shadcn/dropdown-menu @shadcn/popover @shadcn/tooltip @shadcn/hover-card @shadcn/calendar @shadcn/slider @shadcn/switch @shadcn/toggle @shadcn/accordion @shadcn/collapsible @shadcn/sonner
```

## Component Analysis & Implementation Guide

### **1. Form & Input Components**

#### **Component: Form**
- **Dependencies**: `@radix-ui/react-label`, `@radix-ui/react-slot`, `@hookform/resolvers`, `zod`, `react-hook-form`
- **Key Props**: Uses React Hook Form with Zod validation
- **Best Example**: `input-form` pattern with comprehensive validation
```tsx
// Core pattern from input-form example
const FormSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
})

const form = useForm<z.infer<typeof FormSchema>>({
  resolver: zodResolver(FormSchema),
  defaultValues: { username: "" },
})
```

#### **Component: Input**
- **Dependencies**: None (primitive component)
- **Key Props**: `placeholder`, `type`, standard input attributes
- **Best Example**: Email/text input with form integration
```tsx
<FormField
  control={form.control}
  name="username"
  render={({ field }) => (
    <FormItem>
      <FormLabel>Username</FormLabel>
      <FormControl>
        <Input placeholder="shadcn" {...field} />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
```

#### **Component: Input-OTP**
- **Dependencies**: `input-otp`
- **Key Props**: `maxLength` for OTP length control
- **Best Example**: 6-digit verification code input
```tsx
<InputOTP maxLength={6} {...field}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

#### **Component: Button**
- **Dependencies**: `@radix-ui/react-slot`
- **Key Props**: `variant` (primary, secondary, ghost, outline), `size`, `asChild`
- **Best Example**: Form submission and actions

#### **Component: Select**
- **Dependencies**: `@radix-ui/react-select`
- **Key Props**: `value`, `onValueChange`, comprehensive dropdown functionality
- **Best Example**: Framework selection in card-with-form
```tsx
<Select>
  <SelectTrigger id="framework" className="w-full">
    <SelectValue placeholder="Select" />
  </SelectTrigger>
  <SelectContent position="popper">
    <SelectItem value="next">Next.js</SelectItem>
    <SelectItem value="sveltekit">SvelteKit</SelectItem>
  </SelectContent>
</Select>
```

#### **Component: Textarea**
- **Dependencies**: None (primitive component)
- **Key Props**: Standard textarea attributes
- **Best Example**: Multi-line input for comments and context

#### **Component: Checkbox**
- **Dependencies**: `@radix-ui/react-checkbox`
- **Key Props**: `checked`, `onCheckedChange`, supports indeterminate state
- **Best Example**: Data table row selection with indeterminate header state

#### **Component: Radio-Group**
- **Dependencies**: `@radix-ui/react-radio-group`
- **Key Props**: Exclusive selection patterns
- **Best Example**: Interview preference selection

#### **Component: Label**
- **Dependencies**: `@radix-ui/react-label`
- **Key Props**: Accessible form field labeling
- **Best Example**: Consistent form field association

---

### **2. Navigation & Layout Components**

#### **Component: Sidebar**
- **Dependencies**: `@radix-ui/react-slot`, `class-variance-authority`, `lucide-react`
- **Key Props**: `collapsible`, modern navigation patterns
- **Best Example**: Dashboard-01 comprehensive sidebar with collapsible sections
```tsx
// From dashboard-01 example
<Sidebar collapsible="offcanvas" {...props}>
  <SidebarHeader>
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton>
          <span className="text-base font-semibold">Acme Inc.</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarHeader>
  <SidebarContent>
    <NavMain items={data.navMain} />
    <NavDocuments items={data.documents} />
    <NavSecondary items={data.navSecondary} className="mt-auto" />
  </SidebarContent>
  <SidebarFooter>
    <NavUser user={data.user} />
  </SidebarFooter>
</Sidebar>
```

#### **Component: Navigation-Menu**
- **Dependencies**: `@radix-ui/react-navigation-menu`
- **Key Props**: Horizontal navigation for client portals
- **Best Example**: Multi-level navigation with dropdowns

#### **Component: Command**
- **Dependencies**: `cmdk`
- **Key Props**: ⌘K command palette functionality
- **Best Example**: Universal AI assistant interface

#### **Component: Tabs**
- **Dependencies**: `@radix-ui/react-tabs`
- **Key Props**: `value`, `onValueChange`, phase organization
- **Best Example**: Dashboard-01 with outline/performance/personnel tabs
```tsx
<Tabs defaultValue="outline" className="w-full flex-col justify-start gap-6">
  <TabsList className="hidden @4xl/main:flex">
    <TabsTrigger value="outline">Outline</TabsTrigger>
    <TabsTrigger value="past-performance">
      Past Performance <Badge variant="secondary">3</Badge>
    </TabsTrigger>
  </TabsList>
  <TabsContent value="outline">
    {/* Content */}
  </TabsContent>
</Tabs>
```

#### **Component: Breadcrumb**
- **Dependencies**: `@radix-ui/react-slot`
- **Key Props**: Journey progress indication
- **Best Example**: Multi-step process navigation

#### **Component: Separator**
- **Dependencies**: `@radix-ui/react-separator`
- **Key Props**: `orientation` (horizontal/vertical)
- **Best Example**: Visual section separation

#### **Component: Scroll-Area**
- **Dependencies**: `@radix-ui/react-scroll-area`
- **Key Props**: Scrollable content areas with custom scrollbars
- **Best Example**: Long content lists with elegant scrolling

---

### **3. Data Display Components**

#### **Component: Card**
- **Dependencies**: None (primitive component)
- **Key Props**: `CardHeader`, `CardContent`, `CardFooter`, `CardAction`
- **Best Example**: Dashboard-01 metric cards with actions and trends
```tsx
<Card className="@container/card">
  <CardHeader>
    <CardDescription>Total Revenue</CardDescription>
    <CardTitle className="text-2xl font-semibold tabular-nums">
      $1,250.00
    </CardTitle>
    <CardAction>
      <Badge variant="outline">
        <IconTrendingUp />
        +12.5%
      </Badge>
    </CardAction>
  </CardHeader>
  <CardFooter className="flex-col items-start gap-1.5 text-sm">
    <div className="line-clamp-1 flex gap-2 font-medium">
      Trending up this month <IconTrendingUp className="size-4" />
    </div>
  </CardFooter>
</Card>
```

#### **Component: Table**
- **Dependencies**: None (primitive component)
- **Key Props**: `TableHeader`, `TableBody`, `TableRow`, `TableCell`
- **Best Example**: Basic data display with proper structure

#### **Component: Data-Table** (Advanced Pattern)
- **Implementation**: Uses `@tanstack/react-table` with comprehensive features
- **Best Example**: Dashboard-01 data-table with sorting, filtering, pagination, drag & drop
```tsx
// Advanced data table pattern from dashboard-01
const columns: ColumnDef<DataType>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      />
    ),
  },
  // ... more columns
]

const table = useReactTable({
  data,
  columns,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
})
```

#### **Component: Badge**
- **Dependencies**: `@radix-ui/react-slot`
- **Key Props**: `variant` (default, secondary, destructive, outline)
- **Best Example**: Status indicators and success probability scores

#### **Component: Progress**
- **Dependencies**: `@radix-ui/react-progress`
- **Key Props**: `value`, `max` for completion tracking
- **Best Example**: Journey completion and AI analysis status

#### **Component: Avatar**
- **Dependencies**: `@radix-ui/react-avatar`
- **Key Props**: `AvatarImage`, `AvatarFallback` for graceful degradation
- **Best Example**: Dashboard-01 user profile with fallback initials

#### **Component: Skeleton**
- **Dependencies**: None (CSS-based animation)
- **Key Props**: Loading states during AI processing
- **Best Example**: Optimistic loading patterns

---

### **4. Feedback & Interaction Components**

#### **Component: Dialog**
- **Dependencies**: `@radix-ui/react-dialog`
- **Key Props**: `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`
- **Best Example**: Modal interactions and detailed views

#### **Component: Alert-Dialog**
- **Dependencies**: `@radix-ui/react-alert-dialog`
- **Key Props**: Critical decisions and payment confirmations
- **Best Example**: Destructive actions with confirmation

#### **Component: Alert**
- **Dependencies**: None (styled component)
- **Key Props**: `variant` (default, destructive)
- **Best Example**: Status messages and AI recommendations

#### **Component: Sonner** (Toast replacement)
- **Dependencies**: `sonner`, `next-themes`
- **Key Props**: Modern toast notifications
- **Best Example**: Success celebrations and quick notifications
```tsx
// From input-form example
toast("You submitted the following values", {
  description: (
    <pre className="mt-2 w-[320px] rounded-md bg-neutral-950 p-4">
      <code className="text-white">{JSON.stringify(data, null, 2)}</code>
    </pre>
  ),
})
```

#### **Component: Dropdown-Menu**
- **Dependencies**: `@radix-ui/react-dropdown-menu`
- **Key Props**: Context actions and quick operations
- **Best Example**: Data table row actions with separators

#### **Component: Popover**
- **Dependencies**: `@radix-ui/react-popover`
- **Key Props**: Contextual information and AI insights
- **Best Example**: Non-modal contextual content

#### **Component: Tooltip**
- **Dependencies**: `@radix-ui/react-tooltip`
- **Key Props**: Helpful hints and explanations
- **Best Example**: UI element descriptions

#### **Component: Hover-Card**
- **Dependencies**: `@radix-ui/react-hover-card`
- **Key Props**: Candidate quick previews
- **Best Example**: Rich preview content on hover

---

### **5. Specialized Components**

#### **Component: Calendar**
- **Dependencies**: `react-day-picker@latest`, `date-fns`
- **Key Props**: Interview scheduling and timeline management
- **Best Example**: Comprehensive date selection with validation

#### **Component: Slider**
- **Dependencies**: `@radix-ui/react-slider`
- **Key Props**: `value`, `max`, `min`, `step` for rating scales
- **Best Example**: Preference adjustments and ratings

#### **Component: Switch**
- **Dependencies**: `@radix-ui/react-switch`
- **Key Props**: `checked`, `onCheckedChange` for feature toggles
- **Best Example**: AI settings and preferences

#### **Component: Toggle**
- **Dependencies**: `@radix-ui/react-toggle`
- **Key Props**: View modes and filtering options
- **Best Example**: View state toggles

#### **Component: Accordion**
- **Dependencies**: `@radix-ui/react-accordion`
- **Key Props**: `type` (single/multiple), expandable sections
- **Best Example**: Detailed information organization

#### **Component: Collapsible**
- **Dependencies**: `@radix-ui/react-collapsible`
- **Key Props**: AI insights and detailed profiles
- **Best Example**: Progressive disclosure patterns

---

## Key Architecture Patterns from Examples

### **1. Dashboard-01 Pattern (Complete Admin Interface)**
- **Sidebar**: Collapsible with sections, user profile, and quick actions
- **Data Table**: Advanced filtering, sorting, pagination, and drag & drop
- **Charts**: Interactive area charts with time range selection
- **Cards**: Metric display with trend indicators and actions
- **Navigation**: Multi-level with dropdowns and secondary actions

### **2. Form Validation Pattern**
- **React Hook Form**: For performance and validation
- **Zod Schemas**: Runtime type safety and validation
- **Error Handling**: Field-level and form-level feedback
- **Submission**: Toast notifications with structured data display

### **3. Interactive Data Pattern**
- **TanStack Table**: For complex data operations
- **Drag & Drop**: Using `@dnd-kit` for reordering
- **State Management**: Local state with React hooks
- **Responsive Design**: Container queries and breakpoints

## Missing Components & Alternatives

### **Components Not Found in @shadcn**
1. **Date-Picker**: Use Calendar component with custom wrapper
2. **Combobox**: Use Select component or Command with Popover
3. **Data-Table**: Custom implementation using Table + TanStack Table
4. **Toast**: Use Sonner component instead

### **Alternative Registries**
- **@aceternity**: Advanced animations and interactions
- **@originui**: Specialized UI patterns
- **@cult**: Modern design variations
- **@kibo**: Enhanced data display components
- **@reui**: Additional utility components

## Implementation Priority

### **Phase 1 - Core Foundation**
1. **form**, **input**, **button**, **label** - Essential form building blocks
2. **card**, **tabs**, **progress** - Basic layout and navigation
3. **sidebar**, **table**, **badge** - Core display components

### **Phase 2 - AI Intelligence Layer**
4. **command**, **dialog**, **alert** - Smart interactions
5. **sonner** (toast), **popover**, **dropdown-menu** - Feedback systems
6. **data-table** (custom) - Advanced data display

### **Phase 3 - Advanced Features**
7. **calendar**, **avatar**, **hover-card** - Specialized interactions
8. **accordion**, **collapsible**, **skeleton** - Progressive enhancement
9. **switch**, **toggle**, **slider** - Configuration controls

## Success Metrics for Implementation
- **Component Reusability**: Target 85%+ code reuse across interfaces
- **Performance**: <500ms AI prediction scoring, <2s form responses
- **Accessibility**: WCAG 2.1 AA compliance through Radix primitives
- **Mobile Experience**: Touch-optimized with responsive design
- **Professional Delight**: Subtle animations enhancing functionality

This research provides the foundation for implementing a comprehensive AI-powered revenue intelligence engine with modern UX patterns, real-time collaboration, and professional user experience.