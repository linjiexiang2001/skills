# 免费版 /admin Dashboard 与壳层组件完整源码

来源仓库：`https://github.com/bundui/shadcn-ui-kit`（本地浅克隆快照）

## `app/admin/(dashboard)/data.json`

```json
[
  {
    "id": 1,
    "header": "Cover page",
    "type": "Cover page",
    "status": "In Process",
    "target": "18",
    "limit": "5",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 2,
    "header": "Table of contents",
    "type": "Table of contents",
    "status": "Done",
    "target": "29",
    "limit": "24",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 3,
    "header": "Executive summary",
    "type": "Narrative",
    "status": "Done",
    "target": "10",
    "limit": "13",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 4,
    "header": "Technical approach",
    "type": "Narrative",
    "status": "Done",
    "target": "27",
    "limit": "23",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 5,
    "header": "Design",
    "type": "Narrative",
    "status": "In Process",
    "target": "2",
    "limit": "16",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 6,
    "header": "Capabilities",
    "type": "Narrative",
    "status": "In Process",
    "target": "20",
    "limit": "8",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 7,
    "header": "Integration with existing systems",
    "type": "Narrative",
    "status": "In Process",
    "target": "19",
    "limit": "21",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 8,
    "header": "Innovation and Advantages",
    "type": "Narrative",
    "status": "Done",
    "target": "25",
    "limit": "26",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 9,
    "header": "Overview of EMR's Innovative Solutions",
    "type": "Technical content",
    "status": "Done",
    "target": "7",
    "limit": "23",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 10,
    "header": "Advanced Algorithms and Machine Learning",
    "type": "Narrative",
    "status": "Done",
    "target": "30",
    "limit": "28",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 11,
    "header": "Adaptive Communication Protocols",
    "type": "Narrative",
    "status": "Done",
    "target": "9",
    "limit": "31",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 12,
    "header": "Advantages Over Current Technologies",
    "type": "Narrative",
    "status": "Done",
    "target": "12",
    "limit": "0",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 13,
    "header": "Past Performance",
    "type": "Narrative",
    "status": "Done",
    "target": "22",
    "limit": "33",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 14,
    "header": "Customer Feedback and Satisfaction Levels",
    "type": "Narrative",
    "status": "Done",
    "target": "15",
    "limit": "34",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 15,
    "header": "Implementation Challenges and Solutions",
    "type": "Narrative",
    "status": "Done",
    "target": "3",
    "limit": "35",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 16,
    "header": "Security Measures and Data Protection Policies",
    "type": "Narrative",
    "status": "In Process",
    "target": "6",
    "limit": "36",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 17,
    "header": "Scalability and Future Proofing",
    "type": "Narrative",
    "status": "Done",
    "target": "4",
    "limit": "37",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 18,
    "header": "Cost-Benefit Analysis",
    "type": "Plain language",
    "status": "Done",
    "target": "14",
    "limit": "38",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 19,
    "header": "User Training and Onboarding Experience",
    "type": "Narrative",
    "status": "Done",
    "target": "17",
    "limit": "39",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 20,
    "header": "Future Development Roadmap",
    "type": "Narrative",
    "status": "Done",
    "target": "11",
    "limit": "40",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 21,
    "header": "System Architecture Overview",
    "type": "Technical content",
    "status": "In Process",
    "target": "24",
    "limit": "18",
    "reviewer": "Maya Johnson"
  },
  {
    "id": 22,
    "header": "Risk Management Plan",
    "type": "Narrative",
    "status": "Done",
    "target": "15",
    "limit": "22",
    "reviewer": "Carlos Rodriguez"
  },
  {
    "id": 23,
    "header": "Compliance Documentation",
    "type": "Legal",
    "status": "In Process",
    "target": "31",
    "limit": "27",
    "reviewer": "Sarah Chen"
  },
  {
    "id": 24,
    "header": "API Documentation",
    "type": "Technical content",
    "status": "Done",
    "target": "8",
    "limit": "12",
    "reviewer": "Raj Patel"
  },
  {
    "id": 25,
    "header": "User Interface Mockups",
    "type": "Visual",
    "status": "In Process",
    "target": "19",
    "limit": "25",
    "reviewer": "Leila Ahmadi"
  },
  {
    "id": 26,
    "header": "Database Schema",
    "type": "Technical content",
    "status": "Done",
    "target": "22",
    "limit": "20",
    "reviewer": "Thomas Wilson"
  },
  {
    "id": 27,
    "header": "Testing Methodology",
    "type": "Technical content",
    "status": "In Process",
    "target": "17",
    "limit": "14",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 28,
    "header": "Deployment Strategy",
    "type": "Narrative",
    "status": "Done",
    "target": "26",
    "limit": "30",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 29,
    "header": "Budget Breakdown",
    "type": "Financial",
    "status": "In Process",
    "target": "13",
    "limit": "16",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 30,
    "header": "Market Analysis",
    "type": "Research",
    "status": "Done",
    "target": "29",
    "limit": "32",
    "reviewer": "Sophia Martinez"
  },
  {
    "id": 31,
    "header": "Competitor Comparison",
    "type": "Research",
    "status": "In Process",
    "target": "21",
    "limit": "19",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 32,
    "header": "Maintenance Plan",
    "type": "Technical content",
    "status": "Done",
    "target": "16",
    "limit": "23",
    "reviewer": "Alex Thompson"
  },
  {
    "id": 33,
    "header": "User Personas",
    "type": "Research",
    "status": "In Process",
    "target": "27",
    "limit": "24",
    "reviewer": "Nina Patel"
  },
  {
    "id": 34,
    "header": "Accessibility Compliance",
    "type": "Legal",
    "status": "Done",
    "target": "18",
    "limit": "21",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 35,
    "header": "Performance Metrics",
    "type": "Technical content",
    "status": "In Process",
    "target": "23",
    "limit": "26",
    "reviewer": "David Kim"
  },
  {
    "id": 36,
    "header": "Disaster Recovery Plan",
    "type": "Technical content",
    "status": "Done",
    "target": "14",
    "limit": "17",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 37,
    "header": "Third-party Integrations",
    "type": "Technical content",
    "status": "In Process",
    "target": "25",
    "limit": "28",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 38,
    "header": "User Feedback Summary",
    "type": "Research",
    "status": "Done",
    "target": "20",
    "limit": "15",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 39,
    "header": "Localization Strategy",
    "type": "Narrative",
    "status": "In Process",
    "target": "12",
    "limit": "19",
    "reviewer": "Maria Garcia"
  },
  {
    "id": 40,
    "header": "Mobile Compatibility",
    "type": "Technical content",
    "status": "Done",
    "target": "28",
    "limit": "31",
    "reviewer": "James Wilson"
  },
  {
    "id": 41,
    "header": "Data Migration Plan",
    "type": "Technical content",
    "status": "In Process",
    "target": "19",
    "limit": "22",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 42,
    "header": "Quality Assurance Protocols",
    "type": "Technical content",
    "status": "Done",
    "target": "30",
    "limit": "33",
    "reviewer": "Priya Singh"
  },
  {
    "id": 43,
    "header": "Stakeholder Analysis",
    "type": "Research",
    "status": "In Process",
    "target": "11",
    "limit": "14",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 44,
    "header": "Environmental Impact Assessment",
    "type": "Research",
    "status": "Done",
    "target": "24",
    "limit": "27",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 45,
    "header": "Intellectual Property Rights",
    "type": "Legal",
    "status": "In Process",
    "target": "17",
    "limit": "20",
    "reviewer": "Sarah Johnson"
  },
  {
    "id": 46,
    "header": "Customer Support Framework",
    "type": "Narrative",
    "status": "Done",
    "target": "22",
    "limit": "25",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 47,
    "header": "Version Control Strategy",
    "type": "Technical content",
    "status": "In Process",
    "target": "15",
    "limit": "18",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 48,
    "header": "Continuous Integration Pipeline",
    "type": "Technical content",
    "status": "Done",
    "target": "26",
    "limit": "29",
    "reviewer": "Michael Chen"
  },
  {
    "id": 49,
    "header": "Regulatory Compliance",
    "type": "Legal",
    "status": "In Process",
    "target": "13",
    "limit": "16",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 50,
    "header": "User Authentication System",
    "type": "Technical content",
    "status": "Done",
    "target": "28",
    "limit": "31",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 51,
    "header": "Data Analytics Framework",
    "type": "Technical content",
    "status": "In Process",
    "target": "21",
    "limit": "24",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 52,
    "header": "Cloud Infrastructure",
    "type": "Technical content",
    "status": "Done",
    "target": "16",
    "limit": "19",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 53,
    "header": "Network Security Measures",
    "type": "Technical content",
    "status": "In Process",
    "target": "29",
    "limit": "32",
    "reviewer": "Lisa Wong"
  },
  {
    "id": 54,
    "header": "Project Timeline",
    "type": "Planning",
    "status": "Done",
    "target": "14",
    "limit": "17",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 55,
    "header": "Resource Allocation",
    "type": "Planning",
    "status": "In Process",
    "target": "27",
    "limit": "30",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 56,
    "header": "Team Structure and Roles",
    "type": "Planning",
    "status": "Done",
    "target": "20",
    "limit": "23",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 57,
    "header": "Communication Protocols",
    "type": "Planning",
    "status": "In Process",
    "target": "15",
    "limit": "18",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 58,
    "header": "Success Metrics",
    "type": "Planning",
    "status": "Done",
    "target": "30",
    "limit": "33",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 59,
    "header": "Internationalization Support",
    "type": "Technical content",
    "status": "In Process",
    "target": "23",
    "limit": "26",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 60,
    "header": "Backup and Recovery Procedures",
    "type": "Technical content",
    "status": "Done",
    "target": "18",
    "limit": "21",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 61,
    "header": "Monitoring and Alerting System",
    "type": "Technical content",
    "status": "In Process",
    "target": "25",
    "limit": "28",
    "reviewer": "Daniel Park"
  },
  {
    "id": 62,
    "header": "Code Review Guidelines",
    "type": "Technical content",
    "status": "Done",
    "target": "12",
    "limit": "15",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 63,
    "header": "Documentation Standards",
    "type": "Technical content",
    "status": "In Process",
    "target": "27",
    "limit": "30",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 64,
    "header": "Release Management Process",
    "type": "Planning",
    "status": "Done",
    "target": "22",
    "limit": "25",
    "reviewer": "Assign reviewer"
  },
  {
    "id": 65,
    "header": "Feature Prioritization Matrix",
    "type": "Planning",
    "status": "In Process",
    "target": "19",
    "limit": "22",
    "reviewer": "Emma Davis"
  },
  {
    "id": 66,
    "header": "Technical Debt Assessment",
    "type": "Technical content",
    "status": "Done",
    "target": "24",
    "limit": "27",
    "reviewer": "Eddie Lake"
  },
  {
    "id": 67,
    "header": "Capacity Planning",
    "type": "Planning",
    "status": "In Process",
    "target": "21",
    "limit": "24",
    "reviewer": "Jamik Tashpulatov"
  },
  {
    "id": 68,
    "header": "Service Level Agreements",
    "type": "Legal",
    "status": "Done",
    "target": "26",
    "limit": "29",
    "reviewer": "Assign reviewer"
  }
]
```

## `app/admin/(dashboard)/layout.tsx`

```tsx
import React from "react";
import { AppSidebar } from "@/components/admin/app-sidebar"
import { SiteHeader } from "@/components/admin/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"



export default function Page({children}: { children: React.ReactNode}) {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
          "--font-heading": "var(--font-sans)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4  md:gap-6 p-4 lg:p-6">
              {children}
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## `app/admin/(dashboard)/page.tsx`

```tsx
import { ChartAreaInteractive } from "@/components/admin/chart-area-interactive"
import { DataTable } from "@/components/admin/data-table"
import { SectionCards } from "@/components/admin/section-cards"

import data from "./data.json"
import { Metadata } from "next";
import { generateMeta } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata>{
  return generateMeta({
    title: "Dashboard Template",
    description:
      "A list of users created using the Tanstack Table. Tailwind is built on CSS and React.",
  });
}

export default function Page() {
  return (
    <>

      <div className="flex items-center justify-between ">
        <h1 className="text-2xl font-bold tracking-tight">Welcome Toby</h1>
      </div>
      <SectionCards />
        <ChartAreaInteractive />
      <DataTable data={data} />
    </>
  )
}
```

## `app/admin/(dashboard)/settings/layout.tsx`

```tsx
import { Metadata } from "next";
import { SidebarNav } from "./sidebar-nav";
import { generateMeta } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta({
    title: "Settings Page",
    description:
      "Example of settings page and form created using react-hook-form and Zod validator. Built with Tailwind CSS and React.",
  });
}

const sidebarNavItems = [
  {
    title: "Profile",
    href: "/admin/settings"
  },
  {
    title: "Account",
    href: "#"
  },
  {
    title: "Appearance",
    href: "#"
  },
  {
    title: "Notifications",
    href: "#"
  },
  {
    title: "Display",
    href: "#"
  }
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="space-y-1 mb-4">
        <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account settings and set e-mail preferences.
        </p>
      </div>
      <div className="flex flex-col space-y-8 lg:flex-row lg:space-x-12 lg:space-y-0">
        <aside className="lg:w-1/5">
          <SidebarNav items={sidebarNavItems} />
        </aside>
        <div className="flex-1 lg:max-w-2xl">{children}</div>
      </div>
    </>
  );
}
```

## `app/admin/(dashboard)/settings/page.tsx`

```tsx
import { Separator } from "@/components/ui/separator";
import { ProfileForm } from "./profile-form";

export default function SettingsProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium">Profile</h3>
        <p className="text-sm text-muted-foreground">
          This is how others will see you on the site.
        </p>
      </div>
      <Separator />
      <ProfileForm />
    </div>
  );
}
```

## `app/admin/(dashboard)/settings/profile-form.tsx`

```tsx
"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { z } from "zod";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const profileFormSchema = z.object({
  username: z
    .string()
    .min(2, {
      message: "Username must be at least 2 characters."
    })
    .max(30, {
      message: "Username must not be longer than 30 characters."
    }),
  email: z
    .string({
      required_error: "Please select an email to display."
    })
    .email(),
  bio: z.string().max(160).min(4),
  urls: z
    .array(
      z.object({
        value: z.string().url({ message: "Please enter a valid URL." })
      })
    )
    .optional()
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const defaultValues: Partial<ProfileFormValues> = {
  bio: "I own a computer.",
  urls: [{ value: "https://shadcn.com" }, { value: "http://twitter.com/shadcn" }]
};

export function ProfileForm() {
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: "onChange"
  });

  const { fields, append } = useFieldArray({
    name: "urls",
    control: form.control
  });

  function onSubmit(data: ProfileFormValues) {}

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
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
                This is your public display name. It can be your real name or a pseudonym. You can
                only change this once every 30 days.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a verified email to display" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="m@example.com">m@example.com</SelectItem>
                  <SelectItem value="m@google.com">m@google.com</SelectItem>
                  <SelectItem value="m@support.com">m@support.com</SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>
                You can manage verified email addresses in your{" "}
                <Link href="/examples/forms">email settings</Link>.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us a little bit about yourself"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                You can <span>@mention</span> other users and organizations to link to them.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          {fields.map((field, index) => (
            <FormField
              control={form.control}
              key={field.id}
              name={`urls.${index}.value`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={cn(index !== 0 && "sr-only")}>URLs</FormLabel>
                  <FormDescription className={cn(index !== 0 && "sr-only")}>
                    Add links to your website, blog, or social media profiles.
                  </FormDescription>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2"
            onClick={() => append({ value: "" })}>
            Add URL
          </Button>
        </div>
        <Button type="submit">Update profile</Button>
      </form>
    </Form>
  );
}
```

## `app/admin/(dashboard)/settings/sidebar-nav.tsx`

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface SidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string;
    title: string;
  }[];
}

export function SidebarNav({ className, items, ...props }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav
      className={cn("flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1", className)}
      {...props}>
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className={cn(
            buttonVariants({ variant: "ghost" }),
            pathname === item.href ? "bg-muted hover:bg-muted" : "hover:bg-muted",
            "justify-start"
          )}>
          {item.title}
        </Link>
      ))}
    </nav>
  );
}
```

## `app/admin/(dashboard)/users/data-table.tsx`

```tsx
"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { ArrowUpDown, CheckIcon, ChevronDown, MoreHorizontal, PlusCircle } from "lucide-react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  image: string;
  country: string;
  status: string;
  plan_name: string;
};

export const columns: ColumnDef<User>[] = [
  {
    accessorKey: "id",
    header: "#",
    cell: ({ row }) => row.getValue("id")
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src={row.original.image} alt="shadcn ui kit" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="capitalize">{row.getValue("name")}</div>
      </div>
    )
  },
  {
    accessorKey: "role",
    header: ({ column }) => {
      return (
        <Button
          className="-ml-3"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Role
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => row.getValue("role")
  },
  {
    accessorKey: "plan_name",
    header: ({ column }) => {
      return (
        <Button
          className="-ml-3"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Plan
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => row.getValue("plan_name")
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          className="-ml-3"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Email
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => row.getValue("email")
  },
  {
    accessorKey: "country",
    header: ({ column }) => {
      return (
        <Button
          className="-ml-3"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Country
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => row.getValue("country")
  },
  {
    accessorKey: "status",
    header: ({ column }) => {
      return (
        <Button
          className="-ml-3"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Status
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const status = row.original.status;
      if (status === "active") {
        return (
          <Badge
            className={cn("capitalize", {
              "bg-green-100 text-green-700 hover:bg-green-100": status === "active"
            })}>
            {row.getValue("status")}
          </Badge>
        );
      } else if (status === "pending") {
        return (
          <Badge
            className={cn("capitalize", {
              "bg-orange-100 text-orange-700 hover:bg-orange-100":
                row.getValue("status") === "pending"
            })}>
            {row.getValue("status")}
          </Badge>
        );
      } else if (status === "inactive") {
        return (
          <Badge
            className={cn("capitalize", {
              "bg-muted text-muted-foreground hover:bg-muted": status === "inactive"
            })}>
            {row.getValue("status")}
          </Badge>
        );
      }
      return <span className="capitalize">{status}</span>;
    }
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View user</DropdownMenuItem>
            <DropdownMenuItem>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }
  }
];

export default function UsersDataTable({ data }: { data: User[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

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
      rowSelection
    }
  });

  const statuses = [
    {
      value: "active",
      label: "Active"
    },
    {
      value: "inactive",
      label: "Inactive"
    },
    {
      value: "pending",
      label: "Pending"
    }
  ];

  const plans = [
    {
      value: "basic",
      label: "Basic"
    },
    {
      value: "team",
      label: "Team"
    },
    {
      value: "enterprise",
      label: "Enterprise"
    }
  ];

  const roles = [
    {
      value: "construction-foreman",
      label: "Construction Foreman"
    },
    {
      value: "project-manager",
      label: "Project Manager"
    },
    {
      value: "surveyor",
      label: "Surveyor"
    },
    {
      value: "architect",
      label: "Architect"
    },
    {
      value: "subcontractor",
      label: "Subcontractor"
    },
    {
      value: "electrician",
      label: "Electrician"
    },
    {
      value: "estimator",
      label: "Estimator"
    }
  ];

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-4">
        <div className="flex gap-2">
          <Input
            placeholder="Search users..."
            value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("name")?.setFilterValue(event.target.value)}
            className="max-w-sm"
          />
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <PlusCircle className="me-2 h-4 w-4" />
                Status
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-52 p-0">
              <Command>
                <CommandInput placeholder="Status" className="h-9" />
                <CommandList>
                  <CommandEmpty>No status found.</CommandEmpty>
                  <CommandGroup>
                    {statuses.map((status) => (
                      <CommandItem
                        key={status.value}
                        value={status.value}
                        onSelect={(currentValue) => {
                        }}>
                        <div className="flex items-center space-x-3 py-1">
                          <Checkbox id={status.value} />
                          <label
                            htmlFor={status.value}
                            className="leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {status.label}
                          </label>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <PlusCircle className="me-2 h-4 w-4" />
                Plan
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-52 p-0">
              <Command>
                <CommandInput placeholder="Plan" className="h-9" />
                <CommandList>
                  <CommandEmpty>No plan found.</CommandEmpty>
                  <CommandGroup>
                    {plans.map((plan) => (
                      <CommandItem
                        key={plan.value}
                        value={plan.value}
                        onSelect={(currentValue) => {
                        }}>
                        <div className="flex items-center space-x-3 py-1">
                          <Checkbox id={plan.value} />
                          <label
                            htmlFor={plan.value}
                            className="leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {plan.label}
                          </label>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                <PlusCircle className="me-2 h-4 w-4" />
                Role
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-52 p-0">
              <Command>
                <CommandInput placeholder="Role" className="h-9" />
                <CommandList>
                  <CommandEmpty>No role found.</CommandEmpty>
                  <CommandGroup>
                    {roles.map((role) => (
                      <CommandItem
                        key={role.value}
                        value={role.value}
                        onSelect={(currentValue) => {
                        }}>
                        <div className="flex items-center space-x-3 py-1">
                          <Checkbox id={role.value} />
                          <label
                            htmlFor={role.value}
                            className="leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            {role.label}
                          </label>
                        </div>
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown className="ml-2 h-4 w-4" />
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
                    onCheckedChange={(value) => column.toggleVisibility(!!value)}>
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
        <Table className="border-t">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      <div className="flex items-center justify-end space-x-2 pt-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}>
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## `app/admin/(dashboard)/users/data.json`

```json
[
  {
    "id": 1,
    "name": "Stern Thireau",
    "email": "sthireau0@prlog.org",
    "country": "Portugal",
    "role": "Construction Foreman",
    "image": "/images/admin/avatars/1.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 2,
    "name": "Ford McKibbin",
    "email": "fmckibbin1@slate.com",
    "country": "Mexico",
    "role": "Project Manager",
    "image": "/images/admin/avatars/2.png",
    "status": "pending",
    "plan_name": "Team"
  },
  {
    "id": 3,
    "name": "Foss Roglieri",
    "email": "froglieri2@xing.com",
    "country": "Brazil",
    "role": "Construction Expeditor",
    "image": "/images/admin/avatars/3.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 4,
    "name": "Maurits Elgey",
    "email": "melgey3@blogger.com",
    "country": "Poland",
    "role": "Construction Manager",
    "image": "/images/admin/avatars/4.png",
    "status": "active",
    "plan_name": "Enterprise"
  },
  {
    "id": 5,
    "name": "Gun Kaasmann",
    "email": "gkaasmann4@economist.com",
    "country": "Russia",
    "role": "Construction Foreman",
    "image": "/images/admin/avatars/5.png",
    "status": "pending",
    "plan_name": "Team"
  },
  {
    "id": 6,
    "name": "Edmund McCrae",
    "email": "emccrae5@woothemes.com",
    "country": "Poland",
    "role": "Project Manager",
    "image": "/images/admin/avatars/6.png",
    "status": "pending",
    "plan_name": "Team"
  },
  {
    "id": 7,
    "name": "Samuel Totman",
    "email": "stotman6@wisc.edu",
    "country": "France",
    "role": "Surveyor",
    "image": "/images/admin/avatars/7.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 8,
    "name": "Patsy Cuardall",
    "email": "pcuardall7@barnesandnoble.com",
    "country": "Indonesia",
    "role": "Architect",
    "image": "/images/admin/avatars/8.png",
    "status": "inactive",
    "plan_name": "Basic"
  },
  {
    "id": 9,
    "name": "Barnaby Carl",
    "email": "bcarl8@alexa.com",
    "country": "Peru",
    "role": "Subcontractor",
    "image": "/images/admin/avatars/9.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 10,
    "name": "Mary Stivens",
    "email": "mstivens9@facebook.com",
    "country": "Russia",
    "role": "Construction Manager",
    "image": "/images/admin/avatars/10.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 11,
    "name": "Averil Caccavella",
    "email": "acaccavellaa@shinystat.com",
    "country": "China",
    "role": "Construction Foreman",
    "image": "/images/admin/avatars/11.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 12,
    "name": "Beulah Varian",
    "email": "bvarianb@amazon.co.jp",
    "country": "Palestinian Territory",
    "role": "Architect",
    "image": "/images/admin/avatars/1.png",
    "status": "inactive",
    "plan_name": "Enterprise"
  },
  {
    "id": 13,
    "name": "Modesta Handy",
    "email": "mhandyc@cloudflare.com",
    "country": "Russia",
    "role": "Engineer",
    "image": "/images/admin/avatars/2.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 14,
    "name": "Neal Sievewright",
    "email": "nsievewrightd@microsoft.com",
    "country": "Philippines",
    "role": "Project Manager",
    "image": "/images/admin/avatars/3.png",
    "status": "active",
    "plan_name": "Enterprise"
  },
  {
    "id": 15,
    "name": "Sisely Bonson",
    "email": "sbonsone@mozilla.org",
    "country": "Morocco",
    "role": "Architect",
    "image": "/images/admin/avatars/4.png",
    "status": "active",
    "plan_name": "Enterprise"
  },
  {
    "id": 16,
    "name": "Charlena Maccaddie",
    "email": "cmaccaddief@csmonitor.com",
    "country": "Japan",
    "role": "Construction Worker",
    "image": "/images/admin/avatars/5.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 17,
    "name": "Durward Guenther",
    "email": "dguentherg@howstuffworks.com",
    "country": "Portugal",
    "role": "Electrician",
    "image": "/images/admin/avatars/6.png",
    "status": "inactive",
    "plan_name": "Enterprise"
  },
  {
    "id": 18,
    "name": "Rheta Wathall",
    "email": "rwathallh@alexa.com",
    "country": "China",
    "role": "Supervisor",
    "image": "/images/admin/avatars/7.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 19,
    "name": "Hugibert Cuttings",
    "email": "hcuttingsi@dropbox.com",
    "country": "Sweden",
    "role": "Construction Foreman",
    "image": "/images/admin/avatars/8.png",
    "status": "inactive",
    "plan_name": "Basic"
  },
  {
    "id": 20,
    "name": "Riane Winchcum",
    "email": "rwinchcumj@people.com.cn",
    "country": "Philippines",
    "role": "Electrician",
    "image": "/images/admin/avatars/9.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 21,
    "name": "Maurise Reinmar",
    "email": "mreinmark@vk.com",
    "country": "Finland",
    "role": "Project Manager",
    "image": "/images/admin/avatars/10.png",
    "status": "pending",
    "plan_name": "Basic"
  },
  {
    "id": 22,
    "name": "Karita Flight",
    "email": "kflightl@mail.ru",
    "country": "France",
    "role": "Architect",
    "image": "/images/admin/avatars/11.png",
    "status": "active",
    "plan_name": "Team"
  },
  {
    "id": 23,
    "name": "Innis Gillyett",
    "email": "igillyettm@canalblog.com",
    "country": "Ukraine",
    "role": "Estimator",
    "image": "/images/admin/avatars/1.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 24,
    "name": "Teriann Hamflett",
    "email": "thamflettn@gmpg.org",
    "country": "Indonesia",
    "role": "Estimator",
    "image": "/images/admin/avatars/2.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 25,
    "name": "Wynn McCrossan",
    "email": "wmccrossano@nationalgeographic.com",
    "country": "Poland",
    "role": "Construction Expeditor",
    "image": "/images/admin/avatars/3.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 26,
    "name": "Thane Peake",
    "email": "tpeakep@state.gov",
    "country": "China",
    "role": "Estimator",
    "image": "/images/admin/avatars/4.png",
    "status": "active",
    "plan_name": "Team"
  },
  {
    "id": 27,
    "name": "Kalila Corradino",
    "email": "kcorradinoq@sciencedaily.com",
    "country": "Germany",
    "role": "Construction Manager",
    "image": "/images/admin/avatars/5.png",
    "status": "pending",
    "plan_name": "Team"
  },
  {
    "id": 28,
    "name": "Patton Scatchar",
    "email": "pscatcharr@t-online.de",
    "country": "Sweden",
    "role": "Project Manager",
    "image": "/images/admin/avatars/6.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 29,
    "name": "Leona Margetts",
    "email": "lmargettss@dailymail.co.uk",
    "country": "Indonesia",
    "role": "Construction Expeditor",
    "image": "/images/admin/avatars/7.png",
    "status": "active",
    "plan_name": "Team"
  },
  {
    "id": 30,
    "name": "Frieda Caught",
    "email": "fcaughtt@smugmug.com",
    "country": "China",
    "role": "Construction Foreman",
    "image": "/images/admin/avatars/8.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 31,
    "name": "Birch Shakle",
    "email": "bshakleu@ucoz.ru",
    "country": "Indonesia",
    "role": "Supervisor",
    "image": "/images/admin/avatars/9.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 32,
    "name": "Alessandro Roon",
    "email": "aroonv@vkontakte.ru",
    "country": "United States",
    "role": "Construction Worker",
    "image": "/images/admin/avatars/10.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 33,
    "name": "Oliviero Moran",
    "email": "omoranw@chronoengine.com",
    "country": "Liberia",
    "role": "Estimator",
    "image": "/images/admin/avatars/11.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 34,
    "name": "Frederich Tethcote",
    "email": "ftethcotex@guardian.co.uk",
    "country": "China",
    "role": "Engineer",
    "image": "/images/admin/avatars/1.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 35,
    "name": "Elonore Boase",
    "email": "eboasey@networksolutions.com",
    "country": "Guatemala",
    "role": "Construction Manager",
    "image": "/images/admin/avatars/2.png",
    "status": "inactive",
    "plan_name": "Basic"
  },
  {
    "id": 36,
    "name": "Arny Sidebotton",
    "email": "asidebottonz@marketwatch.com",
    "country": "France",
    "role": "Estimator",
    "image": "/images/admin/avatars/3.png",
    "status": "pending",
    "plan_name": "Basic"
  },
  {
    "id": 37,
    "name": "Karolina Lawlie",
    "email": "klawlie10@bloglines.com",
    "country": "Peru",
    "role": "Estimator",
    "image": "/images/admin/avatars/4.png",
    "status": "inactive",
    "plan_name": "Basic"
  },
  {
    "id": 38,
    "name": "Andrew Langlands",
    "email": "alanglands11@deliciousdays.com",
    "country": "Russia",
    "role": "Engineer",
    "image": "/images/admin/avatars/5.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 39,
    "name": "Don Doughton",
    "email": "ddoughton12@reddit.com",
    "country": "Portugal",
    "role": "Architect",
    "image": "/images/admin/avatars/6.png",
    "status": "active",
    "plan_name": "Basic"
  },
  {
    "id": 40,
    "name": "Letta Ofer",
    "email": "lofer13@merriam-webster.com",
    "country": "Bolivia",
    "role": "Construction Foreman",
    "image": "/images/admin/avatars/7.png",
    "status": "active",
    "plan_name": "Basic"
  }
]
```

## `app/admin/(dashboard)/users/page.tsx`

```tsx
import { Metadata } from "next";
import { generateMeta } from "@/lib/metadata";

import Link from "next/link";
import { CirclePlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import UsersDataTable from "./data-table";
import users from "./data.json";

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta({
    title: "Users",
    description:
      "A list of users created using the Tanstack Table. Tailwind is built on CSS and React.",
  });
}

export default function Page() {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Users</h1>
        <Button variant="secondary" asChild>
          <Link href="#">
            <CirclePlusIcon /> Add New User
          </Link>
        </Button>
      </div>
      <Card>
        <CardContent>
          <UsersDataTable data={users} />
        </CardContent>
      </Card>
    </>
  );
}
```

## `app/admin/(guest)/404-page/page.tsx`

```tsx
import { Button } from "@/components/ui/button";
import { generateMeta } from "@/lib/metadata";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta({
    title: "404 Error Page",
    description:
      "This is an example of a template for 404 error pages. Built with technologies like Tailwind CSS, Next.js, React and Shadcn.",
  });
}

export default function Error404() {
  return (
    <div className="grid h-screen items-center bg-background pb-8 lg:grid-cols-2 lg:pb-0">
      <div className="text-center">
        <p className="text-base font-semibold text-muted-foreground">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl lg:text-7xl">
          Page not found
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          Sorry, we couldn’t find the page you’re looking for.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-2">
          <Button size="lg" asChild>
            <Link href="/admin">Go back home</Link>
          </Button>
          <Button size="lg" variant="ghost">
            Contact support <ArrowRight className="ms-2 h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="hidden lg:block">
        <img
          src={`/images/admin/404.svg`}
          alt="Login visual"
          className="object-contain"
        />
      </div>
    </div>
  );
}
```

## `app/admin/(guest)/500-page/page.tsx`

```tsx
import { generateMeta } from "@/lib/metadata";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta({
    title: "500 Error Page",
    description:
      "This is an example of a template for 500 error pages. Built with technologies like Tailwind CSS, Next.js, React and Shadcn.",
  });
}

export default function Error404() {
  return (
    <div className="grid h-screen items-center bg-background pb-8 lg:grid-cols-2 lg:pb-0">
      <div className="text-center">
        <p className="text-base font-semibold text-muted-foreground">500</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl lg:text-7xl">
          Server Error
        </h1>
        <p className="mt-6 text-base leading-7 text-muted-foreground">
          There seems to be a connection problem between the server and the website.
        </p>
      </div>

      <div className="col-span-1 hidden lg:block">
        <img
          src={`/images/admin/500.svg`}
          alt="Login visual"
          className="object-contain"
        />
      </div>
    </div>
  );
}
```

## `app/admin/(guest)/login/page.tsx`

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateMeta } from "@/lib/metadata";
import { GithubIcon } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta({
    title: "Login Page",
    description:
      "A login form with email and password. There's an option to login with Google and a link to sign up if you don't have an account.",
  });
}

export default function LoginPageV1() {
  return (
    <div className="flex pb-8 lg:h-screen lg:pb-0">
      <div className="hidden w-1/2 bg-muted lg:block">
        <img src={`/images/admin/cover.png`} alt="Login visual" className="h-full w-full object-cover" />
      </div>

      <div className="flex w-full items-center justify-center lg:w-1/2">
        <div className="w-full max-w-md space-y-8 px-4">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold text-foreground">Welcome back</h2>
            <p className="mt-2 text-sm text-muted-foreground">Please sign in to your account</p>
          </div>

          <form className="mt-8 space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="email" className="sr-only">
                  Email address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full"
                  placeholder="Email address"
                />
              </div>
              <div>
                <Label htmlFor="password" className="sr-only">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="w-full"
                  placeholder="Password"
                />
              </div>
              <div className="text-end">
                <Link href="#" className="ml-auto inline-block text-sm underline">
                  Forgot your password?
                </Link>
              </div>
            </div>

            <div>
              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background text-muted-foreground px-2">or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </Button>
              <Button variant="outline" className="w-full">
                <GithubIcon className="mr-2 h-4 w-4" />
                GitHub
              </Button>
            </div>

            <div className="mt-6 text-center text-sm">
              Don&apos;t have an account?{" "}
              <Link href="/admin/register" className="underline">
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## `app/admin/(guest)/register/page.tsx`

```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateMeta } from "@/lib/metadata";
import { GithubIcon } from "lucide-react";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return generateMeta({
    title: "Register Page",
    description:
      "A login form with email and password. There's an option to login with Google and a link to sign up if you don't have an account.",
  });
}

export default function LoginPageV1() {
  return (
    <div className="flex pb-8 lg:h-screen lg:pb-0">
      <div className="hidden w-1/2 bg-muted lg:block">
        <img src={`/images/admin/cover.png`} alt="Login visual" className="h-full w-full object-cover" />
      </div>

      <div className="flex w-full items-center justify-center lg:w-1/2">
        <div className="w-full max-w-md space-y-8 px-4">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold text-foreground">Register</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Create a new account to access the dashboard.
            </p>
          </div>

          <form className="mt-8 space-y-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="sr-only">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full"
                  placeholder="Name"
                />
              </div>
              <div>
                <Label htmlFor="email" className="sr-only">
                  Email address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full"
                  placeholder="Email address"
                />
              </div>
              <div>
                <Label htmlFor="password" className="sr-only">
                  Password
                </Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="w-full"
                  placeholder="Password"
                />
              </div>
            </div>

            <div>
              <Button type="submit" className="w-full">
                Sign in
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-background text-muted-foreground px-2">or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </Button>
              <Button variant="outline" className="w-full">
                <GithubIcon className="mr-2 h-4 w-4" />
                GitHub
              </Button>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <a href="/admin/login" className="text-primary hover:underline">
                Log in
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## `components/admin/app-sidebar.tsx`

```tsx
"use client"

import * as React from "react"
import {
  IconCamera,
  IconChartBar, IconCircle,
  IconDashboard,
  IconFileAi,
  IconFileDescription,
  IconFolder,
  IconInnerShadowTop,
  IconListDetails,
  IconUsers
} from "@tabler/icons-react";

import { NavMain } from "@/components/admin/nav-main"
import { NavSecondary } from "@/components/admin/nav-secondary"
import { NavUser } from "@/components/admin/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const data = {
  user: {
    name: "Toby Belhome",
    email: "m@example.com",
    avatar: "https://www.tobybelhome.com/toby-belhome.png",
  },
  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: IconDashboard,
    },
    {
      title: "Users",
      url: "/admin/users",
      icon: IconListDetails,
    },
    {
      title: "Settings",
      url: "/admin/settings",
      icon: IconChartBar,
    },
    {
      title: "Login",
      url: "/admin/login",
      icon: IconFolder,
    },
    {
      title: "Register",
      url: "/admin/register",
      icon: IconUsers,
    },
    {
      title: "404 Page",
      url: "/admin/404-page",
      icon: IconFolder,
    },
    {
      title: "500 Page",
      url: "/admin/500-page",
      icon: IconUsers,
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: IconCamera,
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: IconFileDescription,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: IconFileAi,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Get Pro",
      url: "https://shadcnuikit.com/pricing",
      icon: IconCircle,
    },
    {
      title: "Shadcn UI Kit",
      url: "https://shadcnuikit.com/",
      icon: IconCircle,
    },
    {
      title: "Bundui Component",
      url: "https://bundui.io",
      icon: IconCircle,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <img src="/logo.png" className="size-6 rounded-sm group-data-[collapsible=icon]:size-5" alt="shadcn ui kit svg logo" />
                <span className="text-base font-medium">Shadcn UI Kit</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
```

## `components/admin/chart-area-interactive.tsx`

```tsx
"use client"

import * as React from "react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { useIsMobile } from "@/hooks/use-mobile"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group"

export const description = "An interactive area chart"

const chartData = [
  { date: "2024-04-01", desktop: 222, mobile: 150 },
  { date: "2024-04-02", desktop: 97, mobile: 180 },
  { date: "2024-04-03", desktop: 167, mobile: 120 },
  { date: "2024-04-04", desktop: 242, mobile: 260 },
  { date: "2024-04-05", desktop: 373, mobile: 290 },
  { date: "2024-04-06", desktop: 301, mobile: 340 },
  { date: "2024-04-07", desktop: 245, mobile: 180 },
  { date: "2024-04-08", desktop: 409, mobile: 320 },
  { date: "2024-04-09", desktop: 59, mobile: 110 },
  { date: "2024-04-10", desktop: 261, mobile: 190 },
  { date: "2024-04-11", desktop: 327, mobile: 350 },
  { date: "2024-04-12", desktop: 292, mobile: 210 },
  { date: "2024-04-13", desktop: 342, mobile: 380 },
  { date: "2024-04-14", desktop: 137, mobile: 220 },
  { date: "2024-04-15", desktop: 120, mobile: 170 },
  { date: "2024-04-16", desktop: 138, mobile: 190 },
  { date: "2024-04-17", desktop: 446, mobile: 360 },
  { date: "2024-04-18", desktop: 364, mobile: 410 },
  { date: "2024-04-19", desktop: 243, mobile: 180 },
  { date: "2024-04-20", desktop: 89, mobile: 150 },
  { date: "2024-04-21", desktop: 137, mobile: 200 },
  { date: "2024-04-22", desktop: 224, mobile: 170 },
  { date: "2024-04-23", desktop: 138, mobile: 230 },
  { date: "2024-04-24", desktop: 387, mobile: 290 },
  { date: "2024-04-25", desktop: 215, mobile: 250 },
  { date: "2024-04-26", desktop: 75, mobile: 130 },
  { date: "2024-04-27", desktop: 383, mobile: 420 },
  { date: "2024-04-28", desktop: 122, mobile: 180 },
  { date: "2024-04-29", desktop: 315, mobile: 240 },
  { date: "2024-04-30", desktop: 454, mobile: 380 },
  { date: "2024-05-01", desktop: 165, mobile: 220 },
  { date: "2024-05-02", desktop: 293, mobile: 310 },
  { date: "2024-05-03", desktop: 247, mobile: 190 },
  { date: "2024-05-04", desktop: 385, mobile: 420 },
  { date: "2024-05-05", desktop: 481, mobile: 390 },
  { date: "2024-05-06", desktop: 498, mobile: 520 },
  { date: "2024-05-07", desktop: 388, mobile: 300 },
  { date: "2024-05-08", desktop: 149, mobile: 210 },
  { date: "2024-05-09", desktop: 227, mobile: 180 },
  { date: "2024-05-10", desktop: 293, mobile: 330 },
  { date: "2024-05-11", desktop: 335, mobile: 270 },
  { date: "2024-05-12", desktop: 197, mobile: 240 },
  { date: "2024-05-13", desktop: 197, mobile: 160 },
  { date: "2024-05-14", desktop: 448, mobile: 490 },
  { date: "2024-05-15", desktop: 473, mobile: 380 },
  { date: "2024-05-16", desktop: 338, mobile: 400 },
  { date: "2024-05-17", desktop: 499, mobile: 420 },
  { date: "2024-05-18", desktop: 315, mobile: 350 },
  { date: "2024-05-19", desktop: 235, mobile: 180 },
  { date: "2024-05-20", desktop: 177, mobile: 230 },
  { date: "2024-05-21", desktop: 82, mobile: 140 },
  { date: "2024-05-22", desktop: 81, mobile: 120 },
  { date: "2024-05-23", desktop: 252, mobile: 290 },
  { date: "2024-05-24", desktop: 294, mobile: 220 },
  { date: "2024-05-25", desktop: 201, mobile: 250 },
  { date: "2024-05-26", desktop: 213, mobile: 170 },
  { date: "2024-05-27", desktop: 420, mobile: 460 },
  { date: "2024-05-28", desktop: 233, mobile: 190 },
  { date: "2024-05-29", desktop: 78, mobile: 130 },
  { date: "2024-05-30", desktop: 340, mobile: 280 },
  { date: "2024-05-31", desktop: 178, mobile: 230 },
  { date: "2024-06-01", desktop: 178, mobile: 200 },
  { date: "2024-06-02", desktop: 470, mobile: 410 },
  { date: "2024-06-03", desktop: 103, mobile: 160 },
  { date: "2024-06-04", desktop: 439, mobile: 380 },
  { date: "2024-06-05", desktop: 88, mobile: 140 },
  { date: "2024-06-06", desktop: 294, mobile: 250 },
  { date: "2024-06-07", desktop: 323, mobile: 370 },
  { date: "2024-06-08", desktop: 385, mobile: 320 },
  { date: "2024-06-09", desktop: 438, mobile: 480 },
  { date: "2024-06-10", desktop: 155, mobile: 200 },
  { date: "2024-06-11", desktop: 92, mobile: 150 },
  { date: "2024-06-12", desktop: 492, mobile: 420 },
  { date: "2024-06-13", desktop: 81, mobile: 130 },
  { date: "2024-06-14", desktop: 426, mobile: 380 },
  { date: "2024-06-15", desktop: 307, mobile: 350 },
  { date: "2024-06-16", desktop: 371, mobile: 310 },
  { date: "2024-06-17", desktop: 475, mobile: 520 },
  { date: "2024-06-18", desktop: 107, mobile: 170 },
  { date: "2024-06-19", desktop: 341, mobile: 290 },
  { date: "2024-06-20", desktop: 408, mobile: 450 },
  { date: "2024-06-21", desktop: 169, mobile: 210 },
  { date: "2024-06-22", desktop: 317, mobile: 270 },
  { date: "2024-06-23", desktop: 480, mobile: 530 },
  { date: "2024-06-24", desktop: 132, mobile: 180 },
  { date: "2024-06-25", desktop: 141, mobile: 190 },
  { date: "2024-06-26", desktop: 434, mobile: 380 },
  { date: "2024-06-27", desktop: 448, mobile: 490 },
  { date: "2024-06-28", desktop: 149, mobile: 200 },
  { date: "2024-06-29", desktop: 103, mobile: 160 },
  { date: "2024-06-30", desktop: 446, mobile: 400 },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Desktop",
    color: "var(--primary)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--primary)",
  },
} satisfies ChartConfig

export function ChartAreaInteractive() {
  const isMobile = useIsMobile()
  const [timeRange, setTimeRange] = React.useState("90d")

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d")
    }
  }, [isMobile])

  const filteredData = chartData.filter((item) => {
    const date = new Date(item.date)
    const referenceDate = new Date("2024-06-30")
    let daysToSubtract = 90
    if (timeRange === "30d") {
      daysToSubtract = 30
    } else if (timeRange === "7d") {
      daysToSubtract = 7
    }
    const startDate = new Date(referenceDate)
    startDate.setDate(startDate.getDate() - daysToSubtract)
    return date >= startDate
  })

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Total Visitors</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block">
            Total for the last 3 months
          </span>
          <span className="@[540px]/card:hidden">Last 3 months</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={1.0}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-desktop)"
                  stopOpacity={0.1}
                />
              </linearGradient>
              <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.8}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-mobile)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value)
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="mobile"
              type="natural"
              fill="url(#fillMobile)"
              stroke="var(--color-mobile)"
              stackId="a"
            />
            <Area
              dataKey="desktop"
              type="natural"
              fill="url(#fillDesktop)"
              stroke="var(--color-desktop)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
```

## `components/admin/data-table.tsx`

```tsx
"use client"

import * as React from "react"
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core"
import { restrictToVerticalAxis } from "@dnd-kit/modifiers"
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronsLeft,
  IconChevronsRight,
  IconCircleCheckFilled,
  IconDotsVertical,
  IconGripVertical,
  IconLayoutColumns,
  IconLoader,
  IconPlus,
  IconTrendingUp,
} from "@tabler/icons-react"
import {
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type Row,
  type SortingState,
  type VisibilityState,
} from "@tanstack/react-table"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"
import { toast } from "sonner"
import { z } from "zod"

import { useIsMobile } from "@/hooks/use-mobile"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export const schema = z.object({
  id: z.number(),
  header: z.string(),
  type: z.string(),
  status: z.string(),
  target: z.string(),
  limit: z.string(),
  reviewer: z.string(),
})

function DragHandle({ id }: { id: number }) {
  const { attributes, listeners } = useSortable({
    id,
  })

  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="text-muted-foreground size-7 hover:bg-transparent"
    >
      <IconGripVertical className="text-muted-foreground size-3" />
      <span className="sr-only">Drag to reorder</span>
    </Button>
  )
}

const columns: ColumnDef<z.infer<typeof schema>>[] = [
  {
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={row.original.id} />,
  },
  {
    id: "select",
    header: ({ table }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "header",
    header: "Header",
    cell: ({ row }) => {
      return <TableCellViewer item={row.original} />
    },
    enableHiding: false,
  },
  {
    accessorKey: "type",
    header: "Section Type",
    cell: ({ row }) => (
      <div className="w-32">
        <Badge variant="outline" className="text-muted-foreground px-1.5">
          {row.original.type}
        </Badge>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant="outline" className="text-muted-foreground px-1.5">
        {row.original.status === "Done" ? (
          <IconCircleCheckFilled className="fill-green-500 dark:fill-green-400" />
        ) : (
          <IconLoader />
        )}
        {row.original.status}
      </Badge>
    ),
  },
  {
    accessorKey: "target",
    header: () => <div className="w-full text-right">Target</div>,
    cell: ({ row }) => (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
            loading: `Saving ${row.original.header}`,
            success: "Done",
            error: "Error",
          })
        }}
      >
        <Label htmlFor={`${row.original.id}-target`} className="sr-only">
          Target
        </Label>
        <Input
          className="hover:bg-input/30 focus-visible:bg-background dark:hover:bg-input/30 dark:focus-visible:bg-input/30 h-8 w-16 border-transparent bg-transparent text-right shadow-none focus-visible:border dark:bg-transparent"
          defaultValue={row.original.target}
          id={`${row.original.id}-target`}
        />
      </form>
    ),
  },
  {
    accessorKey: "limit",
    header: () => <div className="w-full text-right">Limit</div>,
    cell: ({ row }) => (
      <form
        onSubmit={(e) => {
          e.preventDefault()
          toast.promise(new Promise((resolve) => setTimeout(resolve, 1000)), {
            loading: `Saving ${row.original.header}`,
            success: "Done",
            error: "Error",
          })
        }}
      >
        <Label htmlFor={`${row.original.id}-limit`} className="sr-only">
          Limit
        </Label>
        <Input
          className="hover:bg-input/30 focus-visible:bg-background dark:hover:bg-input/30 dark:focus-visible:bg-input/30 h-8 w-16 border-transparent bg-transparent text-right shadow-none focus-visible:border dark:bg-transparent"
          defaultValue={row.original.limit}
          id={`${row.original.id}-limit`}
        />
      </form>
    ),
  },
  {
    accessorKey: "reviewer",
    header: "Reviewer",
    cell: ({ row }) => {
      const isAssigned = row.original.reviewer !== "Assign reviewer"

      if (isAssigned) {
        return row.original.reviewer
      }

      return (
        <>
          <Label htmlFor={`${row.original.id}-reviewer`} className="sr-only">
            Reviewer
          </Label>
          <Select>
            <SelectTrigger
              className="w-38 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate"
              size="sm"
              id={`${row.original.id}-reviewer`}
            >
              <SelectValue placeholder="Assign reviewer" />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectItem value="Eddie Lake">Eddie Lake</SelectItem>
              <SelectItem value="Jamik Tashpulatov">
                Jamik Tashpulatov
              </SelectItem>
            </SelectContent>
          </Select>
        </>
      )
    },
  },
  {
    id: "actions",
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="data-[state=open]:bg-muted text-muted-foreground flex size-8"
            size="icon"
          >
            <IconDotsVertical />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-32">
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuItem>Make a copy</DropdownMenuItem>
          <DropdownMenuItem>Favorite</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
]

function DraggableRow({ row }: { row: Row<z.infer<typeof schema>> }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id,
  })

  return (
    <TableRow
      data-state={row.getIsSelected() && "selected"}
      data-dragging={isDragging}
      ref={setNodeRef}
      className="relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80"
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition,
      }}
    >
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  )
}

export function DataTable({
  data: initialData,
}: {
  data: z.infer<typeof schema>[]
}) {
  const [data, setData] = React.useState(() => initialData)
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({})
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  })
  const sortableId = React.useId()
  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  )

  const dataIds = React.useMemo<UniqueIdentifier[]>(
    () => data?.map(({ id }) => id) || [],
    [data]
  )

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    getRowId: (row) => row.id.toString(),
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (active && over && active.id !== over.id) {
      setData((data) => {
        const oldIndex = dataIds.indexOf(active.id)
        const newIndex = dataIds.indexOf(over.id)
        return arrayMove(data, oldIndex, newIndex)
      })
    }
  }

  return (
    <Tabs
      defaultValue="outline"
      className="w-full flex-col justify-start gap-6"
    >
      <div className="flex items-center justify-between">
        <Label htmlFor="view-selector" className="sr-only">
          View
        </Label>
        <Select defaultValue="outline">
          <SelectTrigger
            className="flex w-fit @4xl/main:hidden"
            size="sm"
            id="view-selector"
          >
            <SelectValue placeholder="Select a view" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="outline">Outline</SelectItem>
            <SelectItem value="past-performance">Past Performance</SelectItem>
            <SelectItem value="key-personnel">Key Personnel</SelectItem>
            <SelectItem value="focus-documents">Focus Documents</SelectItem>
          </SelectContent>
        </Select>
        <TabsList className="**:data-[slot=badge]:bg-muted-foreground/30 hidden **:data-[slot=badge]:size-5 **:data-[slot=badge]:rounded-full **:data-[slot=badge]:px-1 @4xl/main:flex">
          <TabsTrigger value="outline">Outline</TabsTrigger>
          <TabsTrigger value="past-performance">
            Past Performance <Badge variant="secondary">3</Badge>
          </TabsTrigger>
          <TabsTrigger value="key-personnel">
            Key Personnel <Badge variant="secondary">2</Badge>
          </TabsTrigger>
          <TabsTrigger value="focus-documents">Focus Documents</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <IconLayoutColumns />
                <span className="hidden lg:inline">Customize Columns</span>
                <span className="lg:hidden">Columns</span>
                <IconChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {table
                .getAllColumns()
                .filter(
                  (column) =>
                    typeof column.accessorFn !== "undefined" &&
                    column.getCanHide()
                )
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
          <Button variant="outline" size="sm">
            <IconPlus />
            <span className="hidden lg:inline">Add Section</span>
          </Button>
        </div>
      </div>
      <TabsContent
        value="outline"
        className="relative flex flex-col gap-4 overflow-auto "
      >
        <div className="overflow-hidden rounded-lg border">
          <DndContext
            collisionDetection={closestCenter}
            modifiers={[restrictToVerticalAxis]}
            onDragEnd={handleDragEnd}
            sensors={sensors}
            id={sortableId}
          >
            <Table>
              <TableHeader className="bg-muted sticky top-0 z-10">
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id} colSpan={header.colSpan}>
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
              <TableBody className="**:data-[slot=table-cell]:first:w-8">
                {table.getRowModel().rows?.length ? (
                  <SortableContext
                    items={dataIds}
                    strategy={verticalListSortingStrategy}
                  >
                    {table.getRowModel().rows.map((row) => (
                      <DraggableRow key={row.id} row={row} />
                    ))}
                  </SortableContext>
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
          </DndContext>
        </div>
        <div className="flex items-center justify-between px-4">
          <div className="text-muted-foreground hidden flex-1 text-sm lg:flex">
            {table.getFilteredSelectedRowModel().rows.length} of{" "}
            {table.getFilteredRowModel().rows.length} row(s) selected.
          </div>
          <div className="flex w-full items-center gap-8 lg:w-fit">
            <div className="hidden items-center gap-2 lg:flex">
              <Label htmlFor="rows-per-page" className="text-sm font-medium">
                Rows per page
              </Label>
              <Select
                value={`${table.getState().pagination.pageSize}`}
                onValueChange={(value) => {
                  table.setPageSize(Number(value))
                }}
              >
                <SelectTrigger size="sm" className="w-20" id="rows-per-page">
                  <SelectValue
                    placeholder={table.getState().pagination.pageSize}
                  />
                </SelectTrigger>
                <SelectContent side="top">
                  {[10, 20, 30, 40, 50].map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex w-fit items-center justify-center text-sm font-medium">
              Page {table.getState().pagination.pageIndex + 1} of{" "}
              {table.getPageCount()}
            </div>
            <div className="ml-auto flex items-center gap-2 lg:ml-0">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => table.setPageIndex(0)}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to first page</span>
                <IconChevronsLeft />
              </Button>
              <Button
                variant="outline"
                className="size-8"
                size="icon"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                <span className="sr-only">Go to previous page</span>
                <IconChevronLeft />
              </Button>
              <Button
                variant="outline"
                className="size-8"
                size="icon"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to next page</span>
                <IconChevronRight />
              </Button>
              <Button
                variant="outline"
                className="hidden size-8 lg:flex"
                size="icon"
                onClick={() => table.setPageIndex(table.getPageCount() - 1)}
                disabled={!table.getCanNextPage()}
              >
                <span className="sr-only">Go to last page</span>
                <IconChevronsRight />
              </Button>
            </div>
          </div>
        </div>
      </TabsContent>
      <TabsContent
        value="past-performance"
        className="flex flex-col"
      >
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
      <TabsContent value="key-personnel" className="flex flex-col">
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
      <TabsContent
        value="focus-documents"
        className="flex flex-col"
      >
        <div className="aspect-video w-full flex-1 rounded-lg border border-dashed"></div>
      </TabsContent>
    </Tabs>
  )
}

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--primary)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--primary)",
  },
} satisfies ChartConfig

function TableCellViewer({ item }: { item: z.infer<typeof schema> }) {
  const isMobile = useIsMobile()

  return (
    <Drawer direction={isMobile ? "bottom" : "right"}>
      <DrawerTrigger asChild>
        <Button variant="link" className="text-foreground w-fit px-0 text-left">
          {item.header}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="gap-1">
          <DrawerTitle>{item.header}</DrawerTitle>
          <DrawerDescription>
            Showing total visitors for the last 6 months
          </DrawerDescription>
        </DrawerHeader>
        <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm">
          {!isMobile && (
            <>
              <ChartContainer config={chartConfig}>
                <AreaChart
                  accessibilityLayer
                  data={chartData}
                  margin={{
                    left: 0,
                    right: 10,
                  }}
                >
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 3)}
                    hide
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Area
                    dataKey="mobile"
                    type="natural"
                    fill="var(--color-mobile)"
                    fillOpacity={0.6}
                    stroke="var(--color-mobile)"
                    stackId="a"
                  />
                  <Area
                    dataKey="desktop"
                    type="natural"
                    fill="var(--color-desktop)"
                    fillOpacity={0.4}
                    stroke="var(--color-desktop)"
                    stackId="a"
                  />
                </AreaChart>
              </ChartContainer>
              <Separator />
              <div className="grid gap-2">
                <div className="flex gap-2 leading-none font-medium">
                  Trending up by 5.2% this month{" "}
                  <IconTrendingUp className="size-4" />
                </div>
                <div className="text-muted-foreground">
                  Showing total visitors for the last 6 months. This is just
                  some random text to test the layout. It spans multiple lines
                  and should wrap around.
                </div>
              </div>
              <Separator />
            </>
          )}
          <form className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
              <Label htmlFor="header">Header</Label>
              <Input id="header" defaultValue={item.header} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="type">Type</Label>
                <Select defaultValue={item.type}>
                  <SelectTrigger id="type" className="w-full">
                    <SelectValue placeholder="Select a type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Table of Contents">
                      Table of Contents
                    </SelectItem>
                    <SelectItem value="Executive Summary">
                      Executive Summary
                    </SelectItem>
                    <SelectItem value="Technical Approach">
                      Technical Approach
                    </SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Capabilities">Capabilities</SelectItem>
                    <SelectItem value="Focus Documents">
                      Focus Documents
                    </SelectItem>
                    <SelectItem value="Narrative">Narrative</SelectItem>
                    <SelectItem value="Cover Page">Cover Page</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="status">Status</Label>
                <Select defaultValue={item.status}>
                  <SelectTrigger id="status" className="w-full">
                    <SelectValue placeholder="Select a status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Done">Done</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Not Started">Not Started</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-3">
                <Label htmlFor="target">Target</Label>
                <Input id="target" defaultValue={item.target} />
              </div>
              <div className="flex flex-col gap-3">
                <Label htmlFor="limit">Limit</Label>
                <Input id="limit" defaultValue={item.limit} />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Label htmlFor="reviewer">Reviewer</Label>
              <Select defaultValue={item.reviewer}>
                <SelectTrigger id="reviewer" className="w-full">
                  <SelectValue placeholder="Select a reviewer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Eddie Lake">Eddie Lake</SelectItem>
                  <SelectItem value="Jamik Tashpulatov">
                    Jamik Tashpulatov
                  </SelectItem>
                  <SelectItem value="Emily Whalen">Emily Whalen</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </form>
        </div>
        <DrawerFooter>
          <Button>Submit</Button>
          <DrawerClose asChild>
            <Button variant="outline">Done</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}
```

## `components/admin/nav-main.tsx`

```tsx
"use client"

import { IconCirclePlusFilled, IconMail, type Icon } from "@tabler/icons-react"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: Icon
  }[]
}) {
  const pathname = usePathname()

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">
            <SidebarMenuButton
              tooltip="Quick Create"
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
            >
              <IconCirclePlusFilled />
              <span>Create Project</span>
            </SidebarMenuButton>
            <Button
              size="icon"
              className="size-8 group-data-[collapsible=icon]:opacity-0"
              variant="outline"
            >
              <IconMail />
              <span className="sr-only">Inbox</span>
            </Button>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton
                tooltip={item.title}
                isActive={pathname === item.url}
                asChild
              >
                <Link href={item.url}>
                  {item.icon && <item.icon />}
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
```

## `components/admin/nav-secondary.tsx`

```tsx
"use client"

import * as React from "react"
import { type Icon } from "@tabler/icons-react"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavSecondary({
  items,
  ...props
}: {
  items: {
    title: string
    url: string
    icon: Icon
  }[]
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  return (
    <SidebarGroup {...props}>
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
  )
}
```

## `components/admin/nav-user.tsx`

```tsx
"use client"

import {
  IconCreditCard,
  IconDotsVertical,
  IconLogout,
  IconNotification,
  IconUserCircle,
} from "@tabler/icons-react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function NavUser({
  user,
}: {
  user: {
    name: string
    email: string
    avatar: string
  }
}) {
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar className="h-8 w-8 rounded-lg grayscale">
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="rounded-lg">CN</AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {user.email}
                </span>
              </div>
              <IconDotsVertical className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="rounded-lg">CN</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">{user.name}</span>
                  <span className="text-muted-foreground truncate text-xs">
                    {user.email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <IconUserCircle />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconCreditCard />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <IconNotification />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <IconLogout />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
```

## `components/admin/section-cards.tsx`

```tsx
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function SectionCards() {
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4  *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs  @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Total Revenue</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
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
          <div className="text-muted-foreground">
            Visitors for the last 6 months
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>New Customers</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            1,234
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingDown />
              -20%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Down 20% this period <IconTrendingDown className="size-4" />
          </div>
          <div className="text-muted-foreground">
            Acquisition needs attention
          </div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Active Accounts</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            45,678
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
            Strong user retention <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Engagement exceed targets</div>
        </CardFooter>
      </Card>
      <Card className="@container/card">
        <CardHeader>
          <CardDescription>Growth Rate</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            4.5%
          </CardTitle>
          <CardAction>
            <Badge variant="outline">
              <IconTrendingUp />
              +4.5%
            </Badge>
          </CardAction>
        </CardHeader>
        <CardFooter className="flex-col items-start gap-1.5 text-sm">
          <div className="line-clamp-1 flex gap-2 font-medium">
            Steady performance increase <IconTrendingUp className="size-4" />
          </div>
          <div className="text-muted-foreground">Meets growth projections</div>
        </CardFooter>
      </Card>
    </div>
  )
}
```

## `components/admin/site-header.tsx`

```tsx
"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import Link from "next/link";
import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/users": "Users",
  "/admin/settings": "Settings",
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-base font-medium">
          {titles[pathname] ?? "Dashboard"}
        </h1>
        <div className="ml-auto flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:flex">
            <Link
              href="https://shadcnuikit.com/"
              rel="noopener noreferrer"
              target="_blank"
              className="dark:text-foreground"
            >
              Get Pro
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
```

## `hooks/use-character-limit.ts`

```ts
"use client";

import { type ChangeEvent, useState } from "react";

type UseCharacterLimitProps = {
  maxLength: number;
  initialValue?: string;
};

export function useCharacterLimit({ maxLength, initialValue = "" }: UseCharacterLimitProps) {
  const [value, setValue] = useState(initialValue);
  const [characterCount, setCharacterCount] = useState(initialValue.length);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    if (newValue.length <= maxLength) {
      setValue(newValue);
      setCharacterCount(newValue.length);
    }
  };

  return {
    characterCount,
    handleChange,
    maxLength,
    value
  };
}
```

## `hooks/use-copy-to-clipboard.ts`

```ts
"use client";

import * as React from "react";

export function useCopyToClipboard({
  timeout = 2000,
  onCopy
}: {
  timeout?: number;
  onCopy?: () => void;
} = {}) {
  const [isCopied, setIsCopied] = React.useState(false);
  const timeoutIdRef = React.useRef<NodeJS.Timeout | null>(null);

  const copyToClipboard = (value: string) => {
    if (typeof window === "undefined" || !navigator.clipboard.writeText) {
      return;
    }

    if (!value) return;

    navigator.clipboard.writeText(value).then(() => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
      setIsCopied(true);

      if (onCopy) {
        onCopy();
      }

      if (timeout !== 0) {
        timeoutIdRef.current = setTimeout(() => {
          setIsCopied(false);
          timeoutIdRef.current = null;
        }, timeout);
      }
    }, console.error);
  };

  React.useEffect(() => {
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  return { copyToClipboard, isCopied };
}
```

## `hooks/use-file-upload.ts`

```ts
"use client";

import {
  type ChangeEvent,
  type DragEvent,
  type InputHTMLAttributes,
  useCallback,
  useRef,
  useState
} from "react";

export type FileMetadata = {
  name: string;
  size: number;
  type: string;
  url: string;
  id: string;
};

export type FileWithPreview = {
  file: File | FileMetadata;
  id: string;
  preview?: string;
};

export type FileUploadOptions = {
  maxFiles?: number;
  maxSize?: number;
  accept?: string;
  multiple?: boolean;
  initialFiles?: FileMetadata[];
  onFilesChange?: (files: FileWithPreview[]) => void;
  onFilesAdded?: (addedFiles: FileWithPreview[]) => void;
};

export type FileUploadState = {
  files: FileWithPreview[];
  isDragging: boolean;
  errors: string[];
};

export type FileUploadActions = {
  addFiles: (files: FileList | File[]) => void;
  removeFile: (id: string) => void;
  clearFiles: () => void;
  clearErrors: () => void;
  handleDragEnter: (e: DragEvent<HTMLElement>) => void;
  handleDragLeave: (e: DragEvent<HTMLElement>) => void;
  handleDragOver: (e: DragEvent<HTMLElement>) => void;
  handleDrop: (e: DragEvent<HTMLElement>) => void;
  handleFileChange: (e: ChangeEvent<HTMLInputElement>) => void;
  openFileDialog: () => void;
  getInputProps: (
    props?: InputHTMLAttributes<HTMLInputElement>
  ) => InputHTMLAttributes<HTMLInputElement> & {
    ref: any;
  };
};

export const useFileUpload = (
  options: FileUploadOptions = {}
): [FileUploadState, FileUploadActions] => {
  const {
    maxFiles = Number.POSITIVE_INFINITY,
    maxSize = Number.POSITIVE_INFINITY,
    accept = "*",
    multiple = false,
    initialFiles = [],
    onFilesChange,
    onFilesAdded
  } = options;

  const [state, setState] = useState<FileUploadState>({
    errors: [],
    files: initialFiles.map((file) => ({
      file,
      id: file.id,
      preview: file.url
    })),
    isDragging: false
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const validateFile = useCallback(
    (file: File | FileMetadata): string | null => {
      if (file instanceof File) {
        if (file.size > maxSize) {
          return `File "${file.name}" exceeds the maximum size of ${formatBytes(maxSize)}.`;
        }
      } else {
        if (file.size > maxSize) {
          return `File "${file.name}" exceeds the maximum size of ${formatBytes(maxSize)}.`;
        }
      }

      if (accept !== "*") {
        const acceptedTypes = accept.split(",").map((type) => type.trim());
        const fileType = file instanceof File ? file.type || "" : file.type;
        const fileExtension = `.${file instanceof File ? file.name.split(".").pop() : file.name.split(".").pop()}`;

        const isAccepted = acceptedTypes.some((type) => {
          if (type.startsWith(".")) {
            return fileExtension.toLowerCase() === type.toLowerCase();
          }
          if (type.endsWith("/*")) {
            const baseType = type.split("/")[0];
            return fileType.startsWith(`${baseType}/`);
          }
          return fileType === type;
        });

        if (!isAccepted) {
          return `File "${file instanceof File ? file.name : file.name}" is not an accepted file type.`;
        }
      }

      return null;
    },
    [accept, maxSize]
  );

  const createPreview = useCallback((file: File | FileMetadata): string | undefined => {
    if (file instanceof File) {
      return URL.createObjectURL(file);
    }
    return file.url;
  }, []);

  const generateUniqueId = useCallback((file: File | FileMetadata): string => {
    if (file instanceof File) {
      return `${file.name}-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }
    return file.id;
  }, []);

  const clearFiles = useCallback(() => {
    setState((prev) => {
      for (const file of prev.files ?? []) {
        if (file.preview && file.file instanceof File && file.file.type.startsWith("image/")) {
          URL.revokeObjectURL(file.preview);
        }
      }

      if (inputRef.current) {
        inputRef.current.value = "";
      }

      const newState = {
        ...prev,
        errors: [],
        files: []
      };

      onFilesChange?.(newState.files);
      return newState;
    });
  }, [onFilesChange]);

  const addFiles = useCallback(
    (newFiles: FileList | File[]) => {
      if (!newFiles || newFiles.length === 0) return;

      const newFilesArray = Array.from(newFiles);
      const errors: string[] = [];

      setState((prev) => ({ ...prev, errors: [] }));

      if (!multiple) {
        clearFiles();
      }

      if (
        multiple &&
        maxFiles !== Number.POSITIVE_INFINITY &&
        state.files.length + newFilesArray.length > maxFiles
      ) {
        errors.push(`You can only upload a maximum of ${maxFiles} files.`);
        setState((prev) => ({ ...prev, errors }));
        return;
      }

      const validFiles: FileWithPreview[] = [];

      for (const file of newFilesArray) {
        if (multiple) {
          const isDuplicate = state.files.some(
            (existingFile) =>
              existingFile.file.name === file.name && existingFile.file.size === file.size
          );

          if (isDuplicate) {
            continue;
          }
        }

        if (file.size > maxSize) {
          errors.push(
            multiple
              ? `Some files exceed the maximum size of ${formatBytes(maxSize)}.`
              : `File exceeds the maximum size of ${formatBytes(maxSize)}.`
          );
          continue;
        }

        const error = validateFile(file);

        if (error) {
          errors.push(error);
          continue;
        }

        validFiles.push({
          file,
          id: generateUniqueId(file),
          preview: createPreview(file)
        });
      }

      if (validFiles.length > 0) {
        onFilesAdded?.(validFiles);

        setState((prev) => {
          const newFiles = !multiple ? validFiles : [...prev.files, ...validFiles];
          onFilesChange?.(newFiles);
          return {
            ...prev,
            errors,
            files: newFiles
          };
        });
      } else if (errors.length > 0) {
        setState((prev) => ({
          ...prev,
          errors
        }));
      }

      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    [
      state.files,
      maxFiles,
      multiple,
      maxSize,
      validateFile,
      createPreview,
      generateUniqueId,
      clearFiles,
      onFilesChange,
      onFilesAdded
    ]
  );

  const removeFile = useCallback(
    (id: string) => {
      setState((prev) => {
        const fileToRemove = prev.files.find((file) => file.id === id);
        if (
          fileToRemove?.preview &&
          fileToRemove.file instanceof File &&
          fileToRemove.file.type.startsWith("image/")
        ) {
          URL.revokeObjectURL(fileToRemove.preview);
        }

        const newFiles = prev.files.filter((file) => file.id !== id);
        onFilesChange?.(newFiles);

        return {
          ...prev,
          errors: [],
          files: newFiles
        };
      });
    },
    [onFilesChange]
  );

  const clearErrors = useCallback(() => {
    setState((prev) => ({
      ...prev,
      errors: []
    }));
  }, []);

  const handleDragEnter = useCallback((e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setState((prev) => ({ ...prev, isDragging: true }));
  }, []);

  const handleDragLeave = useCallback((e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.currentTarget.contains(e.relatedTarget as Node)) {
      return;
    }

    setState((prev) => ({ ...prev, isDragging: false }));
  }, []);

  const handleDragOver = useCallback((e: DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setState((prev) => ({ ...prev, isDragging: false }));

      if (inputRef.current?.disabled) {
        return;
      }

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        if (!multiple) {
          const file = e.dataTransfer.files[0];
          addFiles([file]);
        } else {
          addFiles(e.dataTransfer.files);
        }
      }
    },
    [addFiles, multiple]
  );

  const handleFileChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        addFiles(e.target.files);
      }
    },
    [addFiles]
  );

  const openFileDialog = useCallback(() => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  }, []);

  const getInputProps = useCallback(
    (props: InputHTMLAttributes<HTMLInputElement> = {}) => {
      return {
        ...props,
        accept: props.accept || accept,
        multiple: props.multiple !== undefined ? props.multiple : multiple,
        onChange: handleFileChange,
        ref: inputRef as any,
        type: "file" as const
      };
    },
    [accept, multiple, handleFileChange]
  );

  return [
    state,
    {
      addFiles,
      clearErrors,
      clearFiles,
      getInputProps,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      handleFileChange,
      openFileDialog,
      removeFile
    }
  ];
};

export const formatBytes = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return Number.parseFloat((bytes / k ** i).toFixed(dm)) + sizes[i];
};
```

## `hooks/use-mobile.ts`

```ts
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
```

## `hooks/use-pagination.ts`

```ts
type UsePaginationProps = {
  currentPage: number;
  totalPages: number;
  paginationItemsToDisplay: number;
};

type UsePaginationReturn = {
  pages: number[];
  showLeftEllipsis: boolean;
  showRightEllipsis: boolean;
};

export function usePagination({
  currentPage,
  totalPages,
  paginationItemsToDisplay
}: UsePaginationProps): UsePaginationReturn {
  const showLeftEllipsis = currentPage - 1 > paginationItemsToDisplay / 2;
  const showRightEllipsis = totalPages - currentPage + 1 > paginationItemsToDisplay / 2;

  function calculatePaginationRange(): number[] {
    if (totalPages <= paginationItemsToDisplay) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const halfDisplay = Math.floor(paginationItemsToDisplay / 2);
    const initialRange = {
      end: currentPage + halfDisplay,
      start: currentPage - halfDisplay
    };

    const adjustedRange = {
      end: Math.min(totalPages, initialRange.end),
      start: Math.max(1, initialRange.start)
    };

    if (adjustedRange.start === 1) {
      adjustedRange.end = paginationItemsToDisplay;
    }
    if (adjustedRange.end === totalPages) {
      adjustedRange.start = totalPages - paginationItemsToDisplay + 1;
    }

    if (showLeftEllipsis) adjustedRange.start++;
    if (showRightEllipsis) adjustedRange.end--;

    return Array.from(
      { length: adjustedRange.end - adjustedRange.start + 1 },
      (_, i) => adjustedRange.start + i
    );
  }

  const pages = calculatePaginationRange();

  return {
    pages,
    showLeftEllipsis,
    showRightEllipsis
  };
}
```

## `lib/campaign.ts`

```ts
export function getCampaignTitle(date = new Date()) {
  const month = new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "Europe/Istanbul",
  }).format(date);
  return `${month} Sale`;
}
```

## `lib/code.ts`

```ts
import fs from "fs";
import path from "path";

export const extractCodeFromFilePath = (filePath: string) => {
  const fullPath = path.resolve(process.cwd(), "contents", filePath);
  return fs.readFileSync(fullPath, "utf-8");
};

export const getFilesInDirectory = (directoryPath: string) => {
  const fullPath = path.resolve(process.cwd(), "contents", directoryPath);
  const files = fs.readdirSync(fullPath).map((file) => ({
    name: file,
    path: path.join(directoryPath, file)
  }));

  return files.sort((a, b) => {
    const isAIndex = a.name.startsWith("index");
    const isBIndex = b.name.startsWith("index");

    const isAUnimportant = a.name.includes("type") || a.name.includes("data");
    const isBUnimportant = b.name.includes("type") || b.name.includes("data");

    if (isAIndex) return -1;
    if (isBIndex) return 1;

    if (isAUnimportant && !isBUnimportant) return 1;
    if (!isAUnimportant && isBUnimportant) return -1;

    return 0;
  });
};
```

## `lib/content-count.ts`

```ts
import { componentCategories } from "../app/(landing)/components/component-categories";
import { categories as blockCategories } from "../app/(landing)/blocks/categories";
import { categories as exampleCategories } from "../app/(landing)/examples/categories";
import { products } from "./products";
import { dashboardData } from "@/components/sections/dashboard-data";
import { ProductTypeEnum } from "@/lib/products";

export const templatesCount = {
  free: products.filter(
    (e) =>
      e.type.key === ProductTypeEnum.Template &&
      e.price === "0" &&
      e.inTemplates,
  ).length,
  pro: products.filter(
    (e) =>
      e.type.key === ProductTypeEnum.Template &&
      e.price !== "0" &&
      e.inTemplates,
  ).length,
};

const roundDown = (num: number) => {
  if (num < 100) return Math.floor(num / 10) * 10;
  return Math.floor(num / 10) * 10;
};

export const blocksCount = blockCategories.reduce<{
  free: number;
  pro: number;
  total: number;
  rounded: number;
}>(
  (acc, category) => {
    if (!Array.isArray(category.items)) return acc;
    for (const item of category.items) {
      if (!Array.isArray(item.components)) continue;
      for (const comp of item.components) {
        if (comp.isPro) acc.pro += 1;
        else acc.free += 1;
        acc.total += 1;
      }
    }
    acc.rounded = roundDown(acc.total);
    return acc;
  },
  { free: 0, pro: 0, total: 0, rounded: 0 },
);

export const componentsCount = (() => {
  const total = componentCategories.reduce((acc, item) => {
    if (Array.isArray(item.components)) {
      acc += item.components.length;
    }
    return acc;
  }, 0);

  const pro = componentCategories.reduce((acc, item) => {
    if (Array.isArray(item.components)) {
      acc += item.components.filter(
        (component) => (component as { isPro?: boolean }).isPro,
      ).length;
    }
    return acc;
  }, 0);

  return {
    total,
    rounded: roundDown(total),
    free: total - pro,
    pro,
    categories: componentCategories.length,
  };
})();

export const examplesCount = exampleCategories.reduce<{
  free: number;
  pro: number;
  total: number;
  rounded: number;
}>(
  (acc, category) => {
    if (!Array.isArray(category.items)) return acc;
    for (const item of category.items) {
      if (!Array.isArray(item.components)) continue;
      for (const comp of item.components) {
        if (comp.isPro) acc.pro += 1;
        else acc.free += 1;
        acc.total += 1;
      }
    }
    acc.rounded = roundDown(acc.total);
    return acc;
  },
  { free: 0, pro: 0, total: 0, rounded: 0 },
);

export const contentCounts = {
  blocks: blocksCount,
  components: componentsCount,
  examples: examplesCount,
  templates: templatesCount,
  dashboards: dashboardData.dashboards.length,
  apps: dashboardData.apps.length + dashboardData.aiApps.length,
};

export type ContentCounts = typeof contentCounts;
```

## `lib/data-contents.tsx`

```tsx
import { componentCategories } from "@/app/(landing)/components/component-categories";

export const categoryLabels: Record<string, string> = {
  base: "Base",
  feedback: "Feedback",
  forms: "Forms",
  "data-display": "Data Display",
  navigation: "Navigation",
  graph: "Graph",
};

export function getGroupedComponentCategories(
  options: {
    withoutAll?: boolean;
  } = { withoutAll: false },
) {
  const grouped = componentCategories.reduce(
    (acc, item) => {
      const category = item.category || "base";
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    },
    {} as Record<string, typeof componentCategories>,
  );

  const categoryTabs = Object.entries(grouped).map(([category, items]) => ({
    title: categoryLabels[category] || category,
    href: category,
    items: items,
  }));

  if (options.withoutAll) {
    return categoryTabs;
  }

  return [
    {
      title: "All",
      href: "all",
      items: componentCategories,
    },
    ...categoryTabs,
  ];
}

export function isComponentGroup(slug: string) {
  return getGroupedComponentCategories({ withoutAll: true }).some(
    (group) => group.href === slug,
  );
}
```

## `lib/full-content-page.ts`

```ts
export function isCategoryListingPage(
  pathname: string,
  componentGroups: string[],
) {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length !== 2) return false;
  const [section, slug] = segments;
  if (section === "blocks" || section === "examples") return true;
  return section === "components" && componentGroups.includes(slug);
}

export function isFullContentPage(
  pathname: string,
  componentGroups: string[],
) {
  if (isCategoryListingPage(pathname, componentGroups)) return false;
  return (
    pathname.startsWith("/components/") ||
    pathname.startsWith("/blocks/") ||
    pathname.startsWith("/examples/")
  );
}
```

## `lib/metadata.ts`

```ts
import type { Metadata } from "next";

export function generateMeta({
  title,
  description,
}: {
  title?: string;
  description: string;
}): Metadata {
  return {
    title: title
      ? `${title} – Shadcn UI Kit`
      : "Shadcn UI Kit: Free shadcn/ui Components, Blocks & Examples",
    description,
  };
}
```

## `lib/nav-items.ts`

```ts
import {
  ComponentIcon,
  CrownIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  PanelsTopLeftIcon,
  PlugIcon,
  ShapesIcon,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
  isNew?: boolean;
};

export const ADMIN_DASHBOARD_ITEMS: NavItem[] = [
  {
    title: "Premium",
    href: "/admin-dashboard",
    description: "Production-ready admin dashboard templates.",
    icon: CrownIcon,
  },
  {
    title: "Free",
    href: "/admin",
    description: "Free admin dashboard with users, settings and auth pages.",
    icon: LayoutDashboardIcon,
  },
];

export const TEMPLATES_LINK: NavItem = {
  title: "Templates",
  href: "/templates",
  description: "Website and app templates built with Next.js.",
  icon: PanelsTopLeftIcon,
};

export const CONTENT_ITEMS: NavItem[] = [
  {
    title: "Components",
    href: "/components",
    description: "Hundreds of shadcn/ui component variants.",
    icon: ComponentIcon,
  },
  {
    title: "Blocks",
    href: "/blocks",
    description: "Full-page sections: hero, pricing, features and more.",
    icon: LayoutGridIcon,
  },
  {
    title: "Examples",
    href: "/examples",
    description: "Cards, charts and standalone UI examples.",
    icon: ShapesIcon,
  },
];

export const MCP_LINK: NavItem = {
  title: "MCP Server",
  href: "https://shadcnuikit.com/mcp",
  description: "Use the kit from Claude Code, Cursor and other AI editors.",
  icon: PlugIcon,
};
```

## `lib/products.ts`

```ts
import { dashboardData } from "@/components/sections/dashboard-data";

export enum ProductTypeEnum {
  Pro = "pro",
  Template = "template",
  Team = "team",
  Enterprise = "enterprise",
}

export enum ProductTypeNamedEnum {
  Pro = "Pro",
  Template = "Template",
  Team = "Team",
  Enterprise = "Enterprise",
}

export interface Product {
  id: number;
  name?: string;
  full_name?: string;
  slug?: string;
  short_description?: string;
  long_description?: string;
  key: string;
  type: {
    key: ProductTypeEnum;
    name: ProductTypeNamedEnum;
  };
  title?: string;
  subtitle?: string;
  images?: ProductImage[];
  price?: string;
  old_price?: string;
  preview_url?: string;
  download_url?: string;
  github_url?: string;
  inTemplates?: boolean;
  version?: string;
  primitives?: string;
}

interface ProductImage {
  url: string;
  title: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Cosmic",
    title: "Cosmic - Next.js SaaS Landing Page Template",
    slug: "cosmic-landing-page-template",
    short_description: "A high converting landing page.",
    long_description:
      "Cosmic is a modern SaaS landing page template built with Next.js, Tailwind CSS, and shadcn/ui. It pairs conversion focused sections with dark mode support and a fully responsive design, so you can launch a polished, high converting product website in minutes instead of weeks.",
    key: "cosmic",
    subtitle: "Next.js SaaS Landing Page Template",
    images: [
      {
        url: "/images/templates/cosmic/01.png",
        title: "Light mode",
      },
      {
        url: "/images/templates/cosmic/02.png",
        title: "Dark mode",
      },
    ],
    price: "$49",
    preview_url: "https://cosmic.shadcnuikit.com",
    download_url:
      "https://github.com/bundui/cosmic/archive/refs/heads/main.zip",
    github_url: "https://github.com/bundui/cosmic",
    type: {
      key: ProductTypeEnum.Template,
      name: ProductTypeNamedEnum.Template,
    },
    inTemplates: true,
  },
  {
    id: 2,
    name: "Soho",
    title: "Soho - Next.js Chat App Template",
    slug: "soho-chat-app-template",
    short_description: "A template you can use to create chat-style apps.",
    long_description:
      "Soho is a chat app template built with the latest version of Next.js, Tailwind CSS, and shadcn/ui on Base UI primitives. It ships with real world messaging screens such as chat lists, conversation views, contact details, and settings, all responsive and dark mode ready, making it an ideal starting point for messaging and support products.",
    key: "soho",
    subtitle: "Next.js Chat App Template",
    images: [
      {
        url: "/images/templates/soho/01.png",
        title: "Chat list and messages",
      },
      {
        url: "/images/templates/soho/02.png",
        title: "Dark mode",
      },
      {
        url: "/images/templates/soho/03.png",
        title: "Contact list and details",
      },
      {
        url: "/images/templates/soho/04.png",
        title: "Chat is not selected",
      },
      {
        url: "/images/templates/soho/05.png",
        title: "Settings modal",
      },
      {
        url: "/images/templates/soho/06.png",
        title: "Incoming call modal",
      },
      {
        url: "/images/templates/soho/07.png",
        title: "Incoming call modal",
      },
      {
        url: "/images/templates/soho/08.png",
        title: "Incoming call modal",
      },
    ],
    price: "$49",
    preview_url: "https://soho.shadcnuikit.com",
    version: "2.0.0",
    primitives: "Base UI",
    download_url:
      "https://github.com/bundui/soho-nextjs/archive/refs/heads/main.zip",
    github_url: "https://github.com/bundui/soho-nextjs",
    type: {
      key: ProductTypeEnum.Template,
      name: ProductTypeNamedEnum.Template,
    },
    inTemplates: true,
  },
  {
    id: 3,
    name: "Neofolio",
    title: "Neofolio - Next.js Portfolio Template",
    slug: "neofolio-portfolio-template",
    short_description: "A dashboard style portfolio website template.",
    long_description:
      "Neofolio is a dashboard style portfolio website template built with Next.js, Tailwind CSS, and shadcn/ui. Showcase your projects, sell digital products, and present your experience through a clean, responsive interface with dark mode support. Ideal for developers, designers, and freelancers.",
    key: "neofolio",
    subtitle: "Next.js Portfolio Template",
    images: [
      {
        url: "/images/templates/neofolio/01.png",
        title: "Light mode",
      },
      {
        url: "/images/templates/neofolio/02.png",
        title: "Dark mode",
      },
    ],
    price: "$49",
    preview_url: "https://neofolio.shadcnuikit.com",
    download_url:
      "https://github.com/bundui/neofolio/archive/refs/heads/main.zip",
    github_url: "https://github.com/bundui/neofolio",
    type: {
      key: ProductTypeEnum.Template,
      name: ProductTypeNamedEnum.Template,
    },
    inTemplates: true,
  },
  {
    id: 7,
    name: "Waitly",
    title: "Waitly - Free Next.js Waitlist Template",
    subtitle: "Next.js Waitlist Template",
    slug: "waitly-free-waitlist-template",
    short_description: "A simple and useful waitlist template.",
    long_description:
      "Waitly is a free, open source waitlist template built with Next.js, Tailwind CSS, and shadcn/ui. Collect signups before launch with a clean landing page and email capture form, backed by dark mode and a fully responsive design that is easy to customize and deploy.",
    key: "waitly",
    images: [
      {
        url: "/images/templates/waitly/01.png",
        title: "Light",
      },
      {
        url: "/images/templates/waitly/02.png",
        title: "Dark",
      },
    ],
    price: "0",
    preview_url: "https://waitly.shadcnuikit.com",
    download_url:
      "https://github.com/bundui/waitly/archive/refs/heads/main.zip",
    github_url: "https://github.com/bundui/waitly",
    type: {
      key: ProductTypeEnum.Template,
      name: ProductTypeNamedEnum.Template,
    },
    inTemplates: true,
  },
  {
    id: 4,
    key: ProductTypeEnum.Pro,
    price: "$79",
    old_price: "$129",
    title: `Shadcn UI Kit ${ProductTypeNamedEnum.Pro}`,
    type: {
      key: ProductTypeEnum.Pro,
      name: ProductTypeNamedEnum.Pro,
    },
  },
  {
    id: 5,
    key: ProductTypeEnum.Team,
    price: "$199",
    old_price: "$399",
    title: `Shadcn UI Kit ${ProductTypeNamedEnum.Team}`,
    type: {
      key: ProductTypeEnum.Team,
      name: ProductTypeNamedEnum.Team,
    },
  },
  {
    id: 6,
    key: ProductTypeEnum.Enterprise,
    price: "$499",
    old_price: "$699",
    title: `Shadcn UI Kit ${ProductTypeNamedEnum.Enterprise}`,
    type: {
      key: ProductTypeEnum.Enterprise,
      name: ProductTypeNamedEnum.Enterprise,
    },
  },
  {
    id: 8,
    name: "Admin Dashboard",
    title: "Next.js Admin Dashboard Template",
    subtitle: "Next.js Admin Dashboard Template",
    key: "dashboard",
    short_description:
      `A Next.js template featuring ${dashboardData.dashboards.length} different dashboards and dozens of subpages.`,
    download_url:
      "https://github.com/bundui/shadcn-ui-kit-dashboard/archive/refs/heads/main.zip",
    github_url: "https://github.com/bundui/shadcn-ui-kit-dashboard",
    type: {
      key: ProductTypeEnum.Template,
      name: ProductTypeNamedEnum.Template,
    },
  },
];
```

## `lib/routes-config.tsx`

```tsx
export type PageRouteItem = {
  title: string;
  href?: string;
  icon?: string;
  items?: PageRouteItem[];
  searchKeys?: string[];
};

export type PageRoutesType = {
  title: string;
  items: PageRouteItem[];
};

export const dashboard_routes: PageRoutesType[] = [
  {
    title: "Dashboards",
    items: [
      {
        title: "Classic",
        href: "https://shadcnuikit.com/dashboard/default",
        icon: "ChartPie",
        searchKeys: ["dashboard"],
      },
      {
        title: "E-commerce",
        href: "https://shadcnuikit.com/dashboard/ecommerce",
        icon: "ShoppingBag",
        searchKeys: ["dashboard", "ecommerce", "shop"],
      },
      {
        title: "Sales",
        href: "https://shadcnuikit.com/dashboard/sales",
        icon: "BadgeDollarSign",
        searchKeys: ["dashboard", "sales", "sale", "order"],
      },
      {
        title: "CRM",
        href: "https://shadcnuikit.com/dashboard/crm",
        icon: "ChartBarDecreasing",
        searchKeys: ["dashboard", "crm", "customer"],
      },
      {
        title: "Website Analytics",
        href: "https://shadcnuikit.com/dashboard/website-analytics",
        icon: "Gauge",
        searchKeys: ["dashboard", "website analytics", "analytics"],
      },
      {
        title: "Project Management",
        href: "https://shadcnuikit.com/dashboard/project-management",
        icon: "FolderDot",
        searchKeys: ["dashboard", "project", "project management"],
      },
      {
        title: "Real Estate Dashboard",
        href: "https://shadcnuikit.com/dashboard/real-estate",
        icon: "FolderDot",
        searchKeys: ["dashboard", "real estate", "property"],
      },
      {
        title: "HR Dashboard",
        href: "https://shadcnuikit.com/dashboard/hr",
        icon: "Users",
        searchKeys: ["dashboard", "hr"],
      },
      {
        title: "AI Analytics",
        href: "https://shadcnuikit.com/dashboard/ai-analytics",
        icon: "Sparkles",
        searchKeys: ["dashboard", "ai", "ai analytics", "tokens", "llm", "model usage"],
      },
      {
        title: "Real Estate Listings",
        href: "https://shadcnuikit.com/dashboard/real-estate/list",
        icon: "FolderDot",
        searchKeys: ["dashboard", "real estate", "property", "listings"],
      },
      {
        title: "Real Estate Detail",
        href: "https://shadcnuikit.com/dashboard/real-estate/detail",
        icon: "FolderDot",
        searchKeys: [
          "dashboard",
          "real estate",
          "property",
          "listings",
          "detail",
        ],
      },
      {
        title: "Real Estate Filter",
        href: "https://shadcnuikit.com/dashboard/real-estate/filter",
        icon: "FolderDot",
        searchKeys: ["dashboard", "real estate", "property", "filter"],
      },
      {
        title: "File Manager",
        href: "https://shadcnuikit.com/dashboard/file-manager",
        icon: "Folder",
        searchKeys: ["dashboard", "file manager"],
      },
      {
        title: "Crypto",
        href: "https://shadcnuikit.com/dashboard/crypto",
        icon: "WalletMinimal",
        searchKeys: ["dashboard", "crypto"],
      },
      {
        title: "Academy/School",
        href: "https://shadcnuikit.com/dashboard/academy",
        icon: "GraduationCap",
        searchKeys: ["dashboard", "academy", "school", "education"],
      },
      {
        title: "Hospital Management",
        href: "https://shadcnuikit.com/dashboard/hospital-management",
        icon: "SquareActivity",
        searchKeys: [
          "dashboard",
          "hospital",
          "hospital management",
          "healthcare",
          "medical",
        ],
      },
      {
        title: "Hotel",
        href: "https://shadcnuikit.com/dashboard/hotel",
        icon: "Building2",
        searchKeys: [
          "dashboard",
          "hotel",
          "hotel management",
          "accommodation",
          "travel",
        ],
      },
      {
        title: "Hotel Bookings",
        href: "https://shadcnuikit.com/dashboard/hotel/bookings",
        icon: "Building2",
        searchKeys: [
          "dashboard",
          "hotel",
          "hotel management",
          "accommodation",
          "travel",
        ],
      },
      {
        title: "Logistics",
        href: "https://shadcnuikit.com/dashboard/logistics",
        icon: "Truck",
        searchKeys: [
          "dashboard",
          "logistics",
          "delivery",
          "shipping",
          "transportation",
        ],
      },
      {
        title: "Finance Dashboard",
        href: "https://shadcnuikit.com/dashboard/finance",
        icon: "BadgeDollarSign",
        searchKeys: ["dashboard", "finance"],
      },
      {
        title: "Payment Dashboard",
        href: "https://shadcnuikit.com/dashboard/payment",
        icon: "CreditCard",
        searchKeys: ["dashboard", "payment"],
      },
    ],
  },
  {
    title: "Dashboard Apps",
    items: [
      {
        title: "Chats",
        href: "https://shadcnuikit.com/dashboard/apps/chat",
        icon: "MessageSquare",
        searchKeys: ["app", "chat", "messenger"],
      },
      {
        title: "Social Media",
        href: "https://shadcnuikit.com/dashboard/apps/social-media",
        icon: "MessageSquare",
        searchKeys: ["app", "social-media"],
      },
      {
        title: "Mail App",
        href: "https://shadcnuikit.com/dashboard/apps/mail",
        icon: "Mail",
        searchKeys: ["app", "mail", "email"],
      },
      {
        title: "Kanban",
        href: "https://shadcnuikit.com/dashboard/apps/kanban",
        icon: "SquareKanban",
        searchKeys: [
          "app",
          "kanban",
          "kanban board",
          "kanban ui",
          "kanban app",
        ],
      },
      {
        title: "Todo List App",
        href: "https://shadcnuikit.com/dashboard/apps/todo-list-app",
        icon: "SquareCheck",
        searchKeys: ["app", "todo list app", "tasks", "todo app"],
      },
      {
        title: "Tasks",
        href: "https://shadcnuikit.com/dashboard/apps/tasks",
        icon: "CircleCheck",
        searchKeys: ["app", "todo list app", "tasks", "todo app"],
      },
      {
        title: "Notes App",
        href: "https://shadcnuikit.com/dashboard/apps/notes",
        icon: "StickyNote",
        searchKeys: ["app", "notes", "note", "note app", "note ui"],
      },
      {
        title: "Event Calendar",
        href: "https://shadcnuikit.com/dashboard/apps/calendar",
        icon: "Calendar",
        searchKeys: ["app", "calendar", "event", "event app", "event ui"],
      },
      {
        title: "File Manager App",
        href: "https://shadcnuikit.com/dashboard/apps/file-manager",
        icon: "Package",
        searchKeys: ["app", "file manager", "file", "file app", "file ui"],
      },
      {
        title: "Api Keys",
        href: "https://shadcnuikit.com/dashboard/apps/api-keys",
        icon: "Key",
        searchKeys: ["app", "api keys", "api", "api app", "api ui"],
      },
      {
        title: "POS App",
        href: "https://shadcnuikit.com/dashboard/apps/pos-app",
        icon: "Cookie",
        searchKeys: ["app", "pos app", "pos", "pos app", "pos ui"],
      },
      {
        title: "Courses",
        href: "https://shadcnuikit.com/dashboard/apps/courses",
        icon: "BookA",
        searchKeys: ["app", "education", "courses"],
      },
      {
        title: "Workflow Automation",
        href: "https://shadcnuikit.com/dashboard/workflow-automation",
        icon: "BookA",
        searchKeys: ["app", "workflow", "automation"],
      },
    ],
  },
  {
    title: "Dashboard AI Apps",
    items: [
      {
        title: "AI Chat",
        href: "https://shadcnuikit.com/dashboard/apps/ai-chat",
        icon: "MessageSquare",
        searchKeys: [
          "app",
          "ai",
          "ai chat",
          "chatbot",
          "chatbot app",
          "chatbot ui",
        ],
      },
      {
        title: "AI Image Generator",
        href: "https://shadcnuikit.com/dashboard/apps/ai-image-generator",
        icon: "ImageUp",
        searchKeys: ["app", "ai", "ai image generator"],
      },
      {
        title: "Text to Speech",
        href: "https://shadcnuikit.com/dashboard/apps/text-to-speech",
        icon: "ImageUp",
        searchKeys: ["app", "ai", "text-to-speech"],
      },
    ],
  },
  {
    title: "Dashboard Pages",
    items: [
      {
        title: "Profile",
        href: "https://shadcnuikit.com/dashboard/pages/profile",
        icon: "ContactRound",
        searchKeys: [
          "pages",
          "profile",
          "user",
          "user profile",
          "user details",
          "user info",
        ],
      },
      {
        title: "Profile V2",
        href: "https://shadcnuikit.com/dashboard/pages/user-profile",
        icon: "ContactRound",
        searchKeys: [
          "pages",
          "profile",
          "user",
          "user profile",
          "user details",
          "user info",
        ],
      },
      {
        title: "Users List",
        href: "https://shadcnuikit.com/dashboard/pages/users",
        icon: "Users",
        searchKeys: [
          "pages",
          "users",
          "user list",
          "user management",
          "user management ui",
        ],
      },
      {
        title: "Onboarding Flow",
        href: "https://shadcnuikit.com/dashboard/pages/onboarding-flow",
        icon: "Puzzle",
        searchKeys: [
          "pages",
          "users",
          "user list",
          "user management",
          "user management ui",
        ],
      },
      {
        title: "Settings",
        icon: "Settings",
        items: [
          {
            title: "Profile",
            href: "https://shadcnuikit.com/dashboard/pages/settings",
            icon: "Settings",
            searchKeys: [
              "pages",
              "settings",
              "profile",
              "user",
              "user profile",
              "user details",
              "user info",
              "profile",
              "user",
              "user profile",
              "user details",
              "billing",
              "user info",
            ],
          },
          {
            title: "Account",
            href: "https://shadcnuikit.com/dashboard/pages/settings/account",
            icon: "Settings",
            searchKeys: [
              "pages",
              "account",
              "user",
              "user profile",
              "user details",
              "user info",
              "profile",
              "user",
              "user profile",
              "user details",
              "user info",
            ],
          },
          {
            title: "Billing",
            href: "https://shadcnuikit.com/dashboard/pages/settings/billing",
            icon: "Settings",
            searchKeys: [
              "pages",
              "account",
              "user",
              "user profile",
              "user details",
              "user info",
              "profile",
              "user",
              "user profile",
              "user details",
              "billing",
            ],
          },
          {
            title: "Appearance",
            href: "https://shadcnuikit.com/dashboard/pages/settings/appearance",
            icon: "Settings",
            searchKeys: [
              "pages",
              "appearance",
              "theme",
              "theme settings",
              "theme editor",
              "theme editor ui",
              "profile",
              "user",
              "user profile",
              "user details",
              "user info",
            ],
          },
          {
            title: "Notifications Page",
            href: "https://shadcnuikit.com/dashboard/pages/notifications",
            icon: "Settings",
            searchKeys: [
              "pages",
              "notifications",
              "notification",
              "notification settings",
              "notification ui",
              "profile",
              "user",
              "user profile",
              "user details",
              "user info",
            ],
          },
          {
            title: "Notifications",
            href: "https://shadcnuikit.com/dashboard/pages/settings/notifications",
            icon: "Settings",
            searchKeys: [
              "pages",
              "notifications",
              "notification",
              "notification settings",
              "notification ui",
              "profile",
              "user",
              "user profile",
              "user details",
              "user info",
            ],
          },
          {
            title: "Display",
            href: "https://shadcnuikit.com/dashboard/pages/settings/display",
            icon: "Settings",
            searchKeys: [
              "pages",
              "display",
              "display settings",
              "display ui",
              "profile",
              "user",
              "user profile",
              "user details",
              "user info",
            ],
          },
        ],
      },
      {
        title: "Products",
        icon: "PackageSearch",
        items: [
          {
            title: "Product List",
            href: "https://shadcnuikit.com/dashboard/pages/products",
            icon: "PackageSearch",
            searchKeys: ["pages", "products", "product list"],
          },
          {
            title: "Product Detail",
            href: "https://shadcnuikit.com/dashboard/pages/products/details",
            icon: "PackageSearch",
            searchKeys: [
              "pages",
              "product",
              "product details",
              "product info",
              "product page",
            ],
          },
          {
            title: "Add Product",
            href: "https://shadcnuikit.com/dashboard/pages/products/create",
            icon: "PackageSearch",
            searchKeys: ["pages", "add product", "add product page"],
          },
        ],
      },
      {
        title: "Orders",
        icon: "Truck",
        items: [
          {
            title: "Orders List",
            href: "https://shadcnuikit.com/dashboard/pages/orders",
            icon: "Truck",
            searchKeys: ["pages", "order list", "orders"],
          },
          {
            title: "Order Detail",
            href: "https://shadcnuikit.com/dashboard/pages/orders/details",
            icon: "Truck",
            searchKeys: ["pages", "order details", "order info", "order page"],
          },
        ],
      },
      {
        title: "Notifications",
        href: "https://shadcnuikit.com/dashboard/pages/notifications",
        icon: "Bell",
        searchKeys: [
          "pages",
          "notifications",
          "notification",
          "notification settings",
          "notification ui",
        ],
      },
      {
        title: "Empty States",
        icon: "EmptyState",
        items: [
          {
            title: "Empty State 01",
            href: "https://shadcnuikit.com/dashboard/pages/empty-states/01",
            icon: "EmptyState",
            searchKeys: [
              "pages",
              "empty states",
              "empty state",
              "empty state ui",
            ],
          },
          {
            title: "Empty State 02",
            href: "https://shadcnuikit.com/dashboard/pages/empty-states/02",
            icon: "EmptyState",
            searchKeys: [
              "pages",
              "empty states",
              "empty state",
              "empty state ui",
            ],
          },
          {
            title: "Empty State 03",
            href: "https://shadcnuikit.com/dashboard/pages/empty-states/03",
            icon: "EmptyState",
            searchKeys: [
              "pages",
              "empty states",
              "empty state",
              "empty state ui",
            ],
          },
          {
            title: "Empty State 04",
            href: "https://shadcnuikit.com/dashboard/pages/empty-states/04",
            icon: "EmptyState",
            searchKeys: [
              "pages",
              "empty states",
              "empty state",
              "empty state ui",
            ],
          },
        ],
      },
      {
        title: "Pricing",
        icon: "Gem",
        items: [
          {
            title: "Column",
            href: "https://shadcnuikit.com/dashboard/pages/pricing/column",
            icon: "Gem",
            searchKeys: ["pages", "pricing", "pricing table", "pricing page"],
          },
          {
            title: "Table",
            href: "https://shadcnuikit.com/dashboard/pages/pricing/table",
            icon: "Gem",
            searchKeys: ["pages", "pricing", "pricing table", "pricing page"],
          },
          {
            title: "Single",
            href: "https://shadcnuikit.com/dashboard/pages/pricing/single",
            icon: "Gem",
            searchKeys: ["pages", "pricing", "pricing table", "pricing page"],
          },
        ],
      },
      {
        title: "Authentication",
        icon: "Fingerprint",
        items: [
          {
            title: "Login v1",
            href: "https://shadcnuikit.com/dashboard/login/v1",
            icon: "Fingerprint",
            searchKeys: [
              "pages",
              "sig-in",
              "authentication",
              "login page",
              "login form",
            ],
          },
          {
            title: "Login v2",
            href: "https://shadcnuikit.com/dashboard/login/v2",
            icon: "Fingerprint",
            searchKeys: [
              "pages",
              "sig-in",
              "authentication",
              "login page",
              "login form",
            ],
          },
          {
            title: "Register v1",
            href: "https://shadcnuikit.com/dashboard/register/v1",
            icon: "Fingerprint",
            searchKeys: [
              "pages",
              "signup",
              "authentication",
              "register page",
              "register form",
            ],
          },
          {
            title: "Register v2",
            href: "https://shadcnuikit.com/dashboard/register/v2",
            icon: "Fingerprint",
            searchKeys: [
              "pages",
              "signup",
              "authentication",
              "register page",
              "register form",
            ],
          },
          {
            title: "Forgot Password",
            href: "https://shadcnuikit.com/dashboard/forgot-password",
            icon: "Fingerprint",
            searchKeys: [
              "pages",
              "forgot password",
              "authentication",
              "forgot password page",
              "forgot password form",
              "reset password",
            ],
          },
        ],
      },
      {
        title: "Error Pages",
        icon: "ShieldAlert",
        items: [
          {
            title: "400",
            href: "https://shadcnuikit.com/dashboard/pages/error/404",
            icon: "ShieldAlert",
            searchKeys: ["pages", "400", "error"],
          },
          {
            title: "500",
            href: "https://shadcnuikit.com/dashboard/pages/error/500",
            icon: "ShieldAlert",
            searchKeys: ["pages", "500", "error"],
          },
          {
            title: "403",
            href: "https://shadcnuikit.com/dashboard/pages/error/403",
            icon: "ShieldAlert",
            searchKeys: ["pages", "403", "error"],
          },
        ],
      },
      {
        title: "Widgets",
        icon: "ChefHatIcon",
        items: [
          {
            title: "Fitness",
            href: "https://shadcnuikit.com/dashboard/widgets/fitness",
            icon: "ChefHatIcon",
            searchKeys: ["pages", "400", "error"],
          },
          {
            title: "E-commerce",
            href: "https://shadcnuikit.com/dashboard/widgets/ecommerce",
            icon: "ChefHatIcon",
            searchKeys: ["pages", "400", "error"],
          },
          {
            title: "Analytics",
            href: "https://shadcnuikit.com/dashboard/widgets/analytics",
            icon: "ChefHatIcon",
            searchKeys: ["analytics"],
          },
        ],
      },
    ],
  },
];
```

## `lib/utils.ts`

```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## `store/block-theme.ts`

```ts
import { create } from "zustand";

interface BlockThemeStore {
  darkModeByKey: Record<string, boolean>;
  setDarkMode: (key: string, isDark: boolean) => void;
}

export const useBlockThemeStore = create<BlockThemeStore>((set) => ({
  darkModeByKey: {},
  setDarkMode: (key, isDark) =>
    set((state) => ({
      darkModeByKey: { ...state.darkModeByKey, [key]: isDark },
    })),
}));
```

## `store/component-device-preview.ts`

```ts
import { create } from "zustand";

export type ViewportDevice = "mobile" | "tablet" | "desktop";

interface ComponentDevicePreviewStore {
  deviceByComponentId: Record<string, ViewportDevice>;
  setDevice: (componentId: string, device: ViewportDevice) => void;
  getDevice: (componentId: string) => ViewportDevice;
}

export const useComponentDevicePreviewStore =
  create<ComponentDevicePreviewStore>((set, get) => ({
    deviceByComponentId: {},
    setDevice: (componentId, device) =>
      set((state) => ({
        deviceByComponentId: {
          ...state.deviceByComponentId,
          [componentId]: device,
        },
      })),
    getDevice: (componentId) =>
      get().deviceByComponentId[componentId] ?? "desktop",
  }));
```

## `store/useCopyCode.ts`

```ts
import { create } from "zustand";

interface codeCopyStore {
  code: string | null;
  setCode: (code: string | null) => void;
}

export const useCodeCopyStore = create<codeCopyStore>((set) => ({
  code: null,
  setCode: (code) => set({ code })
}));
```
