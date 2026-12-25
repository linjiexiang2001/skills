# Dashboard 相关 Blocks / Examples 源码样本

来源仓库：`https://github.com/bundui/shadcn-ui-kit`（本地浅克隆快照）

## `contents/blocks/dashboard-ui/stat-cards/1/index.tsx`

```tsx
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardAction,
  CardFooter,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ArrowDown,
  ArrowUp,
  MoreHorizontal,
  Pin,
  Settings,
  Share2,
  Trash,
  TriangleAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    title: "All Orders",
    value: 122380,
    delta: 15.1,
    lastMonth: 105922,
    positive: true,
    prefix: "",
    suffix: "",
  },
  {
    title: "Order Created",
    value: 1902380,
    delta: -2.0,
    lastMonth: 2002098,
    positive: false,
    prefix: "",
    suffix: "",
  },
  {
    title: "Organic Sales",
    value: 98100000,
    delta: 0.4,
    lastMonth: 97800000,
    positive: true,
    prefix: "$",
    suffix: "M",
    format: (v: number) => `$${(v / 1_000_000).toFixed(1)}M`,
    lastFormat: (v: number) => `$${(v / 1_000_000).toFixed(1)}M`,
  },
  {
    title: "Active Users",
    value: 48210,
    delta: 3.7,
    lastMonth: 46480,
    positive: true,
    prefix: "",
    suffix: "",
  },
];

function formatNumber(n: number) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return n.toLocaleString("en-US");
  return n.toString();
}

export default function Page() {
  return (
    <div className="w-full bg-muted flex items-center justify-center px-4 py-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl grow grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="shadow-none">
            <CardHeader>
              <CardTitle className="text-muted-foreground text-sm font-medium">
                {stat.title}
              </CardTitle>
              <CardAction>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" side="bottom">
                    <DropdownMenuItem>
                      <Settings />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <TriangleAlert /> Add Alert
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Pin /> Pin to Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Share2 /> Share
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      <Trash />
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardAction>
            </CardHeader>
            <CardContent className="flex items-center gap-2.5 space-y-2.5">
              <span className="text-foreground text-2xl font-bold tracking-tight">
                {stat.format
                  ? stat.format(stat.value)
                  : stat.prefix + formatNumber(stat.value) + stat.suffix}
              </span>
              <Badge
                variant="outline"
                className={cn({
                  "text-green-500": stat.positive,
                  "text-destructive": !stat.positive,
                })}
              >
                {stat.delta > 0 ? <ArrowUp /> : <ArrowDown />}
                {stat.delta}%
              </Badge>
            </CardContent>
            <CardFooter className="text-muted-foreground border-t text-xs">
              Vs last month:{" "}
              <span className="text-foreground font-medium">
                {stat.lastFormat
                  ? stat.lastFormat(stat.lastMonth)
                  : stat.prefix + formatNumber(stat.lastMonth) + stat.suffix}
              </span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

## `contents/blocks/dashboard-ui/tables/1/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Building2,
  Check,
  Copy,
  CreditCard,
  MoreHorizontal,
  Wallet,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Status = "paid" | "due" | "overdue";
type Method = "card" | "wire" | "wallet";

type Invoice = {
  id: string;
  client: string;
  issued: string;
  method: Method;
  status: Status;
  amount: number;
};

const initialInvoices: Invoice[] = [
  {
    id: "BL-1042",
    client: "Harbor & Pine",
    issued: "2026-09-28",
    method: "card",
    status: "paid",
    amount: 1840,
  },
  {
    id: "BL-1041",
    client: "Quillstone Labs",
    issued: "2026-09-24",
    method: "wire",
    status: "due",
    amount: 4625.5,
  },
  {
    id: "BL-1040",
    client: "Mosaic Health",
    issued: "2026-09-19",
    method: "wallet",
    status: "paid",
    amount: 612.75,
  },
  {
    id: "BL-1039",
    client: "Northbeam Co.",
    issued: "2026-09-12",
    method: "wire",
    status: "overdue",
    amount: 3290,
  },
  {
    id: "BL-1038",
    client: "Fernway Studio",
    issued: "2026-09-08",
    method: "card",
    status: "due",
    amount: 975,
  },
  {
    id: "BL-1037",
    client: "Atlas Freight",
    issued: "2026-09-02",
    method: "wire",
    status: "overdue",
    amount: 2150.4,
  },
];

const statusMeta: Record<
  Status,
  { label: string; className: string; dot: string }
> = {
  paid: {
    label: "Paid",
    className: "text-green-600 dark:text-green-400",
    dot: "bg-green-600 dark:bg-green-400",
  },
  due: {
    label: "Due",
    className: "text-muted-foreground",
    dot: "bg-muted-foreground",
  },
  overdue: {
    label: "Overdue",
    className: "text-rose-600 dark:text-rose-400",
    dot: "bg-rose-600 dark:bg-rose-400",
  },
};

const methodMeta: Record<
  Method,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  card: { label: "Card", icon: CreditCard },
  wire: { label: "Wire transfer", icon: Building2 },
  wallet: { label: "Digital wallet", icon: Wallet },
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

type Filter = "all" | Status;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "due", label: "Due" },
  { value: "overdue", label: "Overdue" },
];

export default function RecentInvoicesTable() {
  const [invoices, setInvoices] = React.useState(initialInvoices);
  const [filter, setFilter] = React.useState<Filter>("all");
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const markPaid = React.useCallback((id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: "paid" } : inv)),
    );
  }, []);

  const copyId = React.useCallback((id: string) => {
    navigator.clipboard?.writeText(id).catch(() => undefined);
    setCopiedId(id);
    window.setTimeout(
      () => setCopiedId((current) => (current === id ? null : current)),
      1500,
    );
  }, []);

  const columns = React.useMemo<ColumnDef<Invoice>[]>(
    () => [
      {
        accessorKey: "id",
        header: "Invoice",
        cell: ({ row }) => (
          <div className="flex flex-col">
            <span className="font-medium">{row.original.id}</span>
            <span className="text-muted-foreground text-xs">
              {row.original.client}
              <span
                className={cn(
                  "sm:hidden",
                  statusMeta[row.original.status].className,
                )}
              >
                {" "}
                · {statusMeta[row.original.status].label}
              </span>
            </span>
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        filterFn: "equals",
        meta: { className: "hidden sm:table-cell" },
        cell: ({ row }) => {
          const meta = statusMeta[row.original.status];
          return (
            <Badge variant="outline" className={cn("gap-1.5", meta.className)}>
              <span
                className={cn("size-1.5 rounded-full", meta.dot)}
                aria-hidden
              />
              {meta.label}
            </Badge>
          );
        },
      },
      {
        accessorKey: "method",
        header: "Method",
        meta: { className: "hidden md:table-cell" },
        cell: ({ row }) => {
          const meta = methodMeta[row.original.method];
          const Icon = meta.icon;
          return (
            <span className="text-muted-foreground flex items-center gap-2">
              <Icon className="size-4" />
              {meta.label}
            </span>
          );
        },
      },
      {
        accessorKey: "issued",
        header: "Issued",
        meta: { className: "hidden sm:table-cell" },
        cell: ({ row }) => (
          <span className="text-muted-foreground">
            {formatDate(row.original.issued)}
          </span>
        ),
      },
      {
        accessorKey: "amount",
        meta: { className: "text-right" },
        header: ({ column }) => {
          const sorted = column.getIsSorted();
          const Icon =
            sorted === "asc"
              ? ArrowUp
              : sorted === "desc"
                ? ArrowDown
                : ArrowUpDown;
          return (
            <Button
              variant="ghost"
              size="sm"
              className="-mr-3 ml-auto flex"
              onClick={() => column.toggleSorting(sorted === "asc")}
              aria-label="Sort by amount"
            >
              Amount
              <Icon className={cn(!sorted && "text-muted-foreground")} />
            </Button>
          );
        },
        cell: ({ row }) => (
          <span className="font-medium tabular-nums">
            {currency.format(row.original.amount)}
          </span>
        ),
      },
      {
        id: "actions",
        enableSorting: false,
        meta: { className: "w-10 pr-0 pl-1 text-right" },
        cell: ({ row }) => {
          const invoice = row.original;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Actions for ${invoice.id}`}
                >
                  <MoreHorizontal />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel>{invoice.id}</DropdownMenuLabel>
                <DropdownMenuItem onSelect={() => copyId(invoice.id)}>
                  <Copy />
                  Copy invoice ID
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  disabled={invoice.status === "paid"}
                  onSelect={() => markPaid(invoice.id)}
                >
                  <Check />
                  Mark as paid
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [copyId, markPaid],
  );

  const columnFilters = React.useMemo(
    () => (filter === "all" ? [] : [{ id: "status", value: filter }]),
    [filter],
  );

  const table = useReactTable({
    data: invoices,
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const rows = table.getRowModel().rows;
  const visibleTotal = rows.reduce((sum, row) => sum + row.original.amount, 0);
  const outstanding = invoices
    .filter((inv) => inv.status !== "paid")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const countFor = (value: Filter) =>
    value === "all"
      ? invoices.length
      : invoices.filter((inv) => inv.status === value).length;

  return (
    <Card className="mx-auto w-full max-w-4xl shadow-none">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <CardTitle className="text-lg">Recent invoices</CardTitle>
          <CardDescription>
            {currency.format(outstanding)} still outstanding across{" "}
            {countFor("due") + countFor("overdue")} invoices
          </CardDescription>
        </div>
        <div>
          <ToggleGroup
            type="single"
            variant="outline"
            size="sm"
            spacing={0}
            value={filter}
            onValueChange={(value) => value && setFilter(value as Filter)}
            aria-label="Filter by status"
          >
            {filters.map((item) => (
              <ToggleGroupItem
                key={item.value}
                value={item.value}
                className="gap-1.5 px-2.5"
              >
                {item.label}
                <span className="text-muted-foreground text-xs tabular-nums">
                  {countFor(item.value)}
                </span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id} className="hover:bg-transparent">
                {group.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "text-muted-foreground",
                      (
                        header.column.columnDef.meta as
                          { className?: string } | undefined
                      )?.className,
                    )}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {rows.length ? (
              rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={
                        (
                          cell.column.columnDef.meta as
                            { className?: string } | undefined
                        )?.className
                      }
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  className="text-muted-foreground h-24 text-center"
                >
                  No invoices match this filter.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <p className="text-muted-foreground mt-4 text-sm">
          {copiedId ? (
            <span className="text-foreground inline-flex items-center gap-1.5">
              <Check className="size-4" />
              Copied {copiedId} to clipboard
            </span>
          ) : (
            <>
              Showing {rows.length} of {invoices.length} invoices, totaling{" "}
              <span className="text-foreground font-medium tabular-nums">
                {currency.format(visibleTotal)}
              </span>
            </>
          )}
        </p>
      </CardContent>
    </Card>
  );
}
```

## `contents/blocks/dashboard-ui/tables/2/index.tsx`

```tsx
"use client";

import * as React from "react";
import { Minus, Plus, RotateCcw, Trash2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type LineItem = {
  sku: string;
  name: string;
  unit: string;
  price: number;
  qty: number;
};

const initialItems: LineItem[] = [
  {
    sku: "SRV-ONB",
    name: "Onboarding workshop",
    unit: "session",
    price: 480,
    qty: 1,
  },
  {
    sku: "LIC-PRO",
    name: "Pro workspace seats",
    unit: "seat / yr",
    price: 96,
    qty: 12,
  },
  { sku: "SRV-MIG", name: "Data migration", unit: "hour", price: 85, qty: 6 },
  {
    sku: "ADD-SSO",
    name: "Single sign-on add-on",
    unit: "year",
    price: 240,
    qty: 1,
  },
];

const TAX_RATE = 0.08;
const DISCOUNT_RATE = 0.1;
const MAX_QTY = 99;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function QuoteSummaryTable() {
  const [items, setItems] = React.useState(initialItems);
  const [annual, setAnnual] = React.useState(true);

  const setQty = (sku: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.sku === sku
          ? { ...item, qty: Math.min(MAX_QTY, Math.max(1, item.qty + delta)) }
          : item,
      ),
    );
  };

  const removeItem = (sku: string) =>
    setItems((prev) => prev.filter((item) => item.sku !== sku));

  const renderStepper = (item: LineItem, className?: string) => (
    <ButtonGroup className={className} aria-label={`Quantity for ${item.name}`}>
      <Button
        variant="outline"
        size="icon-xs"
        onClick={() =>
          item.qty <= 1 ? removeItem(item.sku) : setQty(item.sku, -1)
        }
        aria-label={item.qty <= 1 ? `Remove ${item.name}` : "Decrease quantity"}
      >
        {item.qty <= 1 ? <Trash2 /> : <Minus />}
      </Button>
      <ButtonGroupText className="bg-background w-8 justify-center px-0 text-xs tabular-nums dark:bg-transparent">
        {item.qty}
      </ButtonGroupText>
      <Button
        variant="outline"
        size="icon-xs"
        onClick={() => setQty(item.sku, 1)}
        disabled={item.qty >= MAX_QTY}
        aria-label="Increase quantity"
      >
        <Plus />
      </Button>
    </ButtonGroup>
  );

  const isPristine =
    items.length === initialItems.length &&
    items.every((item, index) => item.qty === initialItems[index].qty);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = annual ? subtotal * DISCOUNT_RATE : 0;
  const tax = (subtotal - discount) * TAX_RATE;
  const total = subtotal - discount + tax;

  return (
    <Card className="mx-auto w-full max-w-3xl shadow-none">
      <CardHeader>
        <CardTitle className="text-lg">Quote Q-2318</CardTitle>
        <CardDescription>
          Prepared for Larkspur Analytics, valid until Oct 31, 2026
        </CardDescription>
        <CardAction>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setItems(initialItems);
              setAnnual(true);
            }}
            disabled={isPristine && annual}
          >
            <RotateCcw />
            Reset
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="text-muted-foreground">Item</TableHead>
              <TableHead className="text-muted-foreground hidden text-right sm:table-cell">
                Unit price
              </TableHead>
              <TableHead className="text-muted-foreground hidden text-center sm:table-cell">
                Qty
              </TableHead>
              <TableHead className="text-muted-foreground text-right">
                Amount
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.length ? (
              items.map((item) => (
                <TableRow key={item.sku}>
                  <TableCell className="whitespace-normal">
                    <div className="flex flex-col">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-muted-foreground hidden text-xs sm:inline">
                        {item.sku}
                      </span>
                      <span className="text-muted-foreground text-xs sm:hidden">
                        {currency.format(item.price)} / {item.unit}
                      </span>
                      <div className="mt-2 sm:hidden">
                        {renderStepper(item)}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground hidden text-right tabular-nums sm:table-cell">
                    {currency.format(item.price)}
                    <span className="text-xs"> / {item.unit}</span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {renderStepper(item, "mx-auto")}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {currency.format(item.price * item.qty)}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={4}
                  className="text-muted-foreground h-24 text-center"
                >
                  No line items left. Use Reset to restore the quote.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
          <TableFooter className="bg-transparent font-normal">
            <TableRow className="hover:bg-transparent">
              <TableCell className="text-muted-foreground sm:hidden">
                Subtotal
              </TableCell>
              <TableCell
                colSpan={3}
                className="text-muted-foreground hidden sm:table-cell"
              >
                Subtotal
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {currency.format(subtotal)}
              </TableCell>
            </TableRow>
            <TableRow className="hover:bg-transparent">
              <TableCell className="text-muted-foreground sm:hidden">
                Annual billing (10%)
              </TableCell>
              <TableCell
                colSpan={3}
                className="text-muted-foreground hidden sm:table-cell"
              >
                Annual billing discount (10%)
              </TableCell>
              <TableCell
                className={cn(
                  "text-right tabular-nums",
                  annual
                    ? "text-green-600 dark:text-green-400"
                    : "text-muted-foreground",
                )}
              >
                {annual ? `-${currency.format(discount)}` : currency.format(0)}
              </TableCell>
            </TableRow>
            <TableRow className="hover:bg-transparent">
              <TableCell className="text-muted-foreground sm:hidden">
                Sales tax (8%)
              </TableCell>
              <TableCell
                colSpan={3}
                className="text-muted-foreground hidden sm:table-cell"
              >
                Sales tax (8%)
              </TableCell>
              <TableCell className="text-right tabular-nums">
                {currency.format(tax)}
              </TableCell>
            </TableRow>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableCell className="font-medium sm:hidden">Total due</TableCell>
              <TableCell
                colSpan={3}
                className="hidden font-medium sm:table-cell"
              >
                Total due
              </TableCell>
              <TableCell className="text-right text-base font-semibold tabular-nums">
                {currency.format(total)}
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
        <div className="flex items-center justify-between gap-4 rounded-xl border p-3">
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="quote-annual-billing">Bill annually</Label>
            <span className="text-muted-foreground text-xs">
              Prepay for 12 months and save 10% on every line item.
            </span>
          </div>
          <Switch
            id="quote-annual-billing"
            checked={annual}
            onCheckedChange={setAnnual}
          />
        </div>
      </CardContent>
    </Card>
  );
}
```

## `contents/blocks/dashboard-ui/tables/3/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ChevronDown,
  Circle,
  CircleCheck,
  CircleDashed,
  CircleX,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Status = "todo" | "active" | "blocked" | "done";

type Task = {
  id: string;
  title: string;
  owner: { name: string; initials: string };
  due: string;
  status: Status;
};

const initialTasks: Task[] = [
  {
    id: "t1",
    title: "Finalize pricing page copy",
    owner: { name: "Maya Ortiz", initials: "MO" },
    due: "2026-10-06",
    status: "done",
  },
  {
    id: "t2",
    title: "Record product walkthrough video",
    owner: { name: "Jonah Reyes", initials: "JR" },
    due: "2026-10-08",
    status: "active",
  },
  {
    id: "t3",
    title: "Set up status page alerts",
    owner: { name: "Priya Shah", initials: "PS" },
    due: "2026-10-09",
    status: "blocked",
  },
  {
    id: "t4",
    title: "Migrate billing webhooks",
    owner: { name: "Elena Novak", initials: "EN" },
    due: "2026-10-10",
    status: "active",
  },
  {
    id: "t5",
    title: "Draft launch email sequence",
    owner: { name: "Maya Ortiz", initials: "MO" },
    due: "2026-10-12",
    status: "todo",
  },
  {
    id: "t6",
    title: "Run load test on public API",
    owner: { name: "Theo Park", initials: "TP" },
    due: "2026-10-13",
    status: "todo",
  },
];

const statusMeta: Record<
  Status,
  {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    className: string;
  }
> = {
  todo: { label: "To do", icon: Circle, className: "text-muted-foreground" },
  active: {
    label: "In progress",
    icon: CircleDashed,
    className: "text-foreground",
  },
  blocked: {
    label: "Blocked",
    icon: CircleX,
    className: "text-rose-600 dark:text-rose-400",
  },
  done: {
    label: "Done",
    icon: CircleCheck,
    className: "text-green-600 dark:text-green-400",
  },
};

const statusOrder: Status[] = ["todo", "active", "blocked", "done"];

type Filter = "all" | "open" | "done";

const formatDue = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

export default function LaunchChecklistTable() {
  const [tasks, setTasks] = React.useState(initialTasks);
  const [filter, setFilter] = React.useState<Filter>("all");

  const setStatus = React.useCallback((id: string, status: Status) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }, []);

  const columns = React.useMemo<ColumnDef<Task>[]>(
    () => [
      {
        id: "complete",
        meta: { className: "w-10" },
        cell: ({ row }) => (
          <Checkbox
            checked={row.original.status === "done"}
            onCheckedChange={(checked) =>
              setStatus(row.original.id, checked ? "done" : "todo")
            }
            aria-label={`Mark "${row.original.title}" as done`}
          />
        ),
      },
      {
        accessorKey: "title",
        header: "Task",
        meta: { className: "w-full min-w-40 whitespace-normal" },
        cell: ({ row }) => {
          const done = row.original.status === "done";
          return (
            <div className="flex min-w-0 flex-col">
              <span
                className={cn(
                  "font-medium transition-colors",
                  done && "text-muted-foreground line-through",
                )}
              >
                {row.original.title}
              </span>
              <span className="text-muted-foreground text-xs sm:hidden">
                {row.original.owner.name} · Due {formatDue(row.original.due)}
              </span>
            </div>
          );
        },
      },
      {
        id: "owner",
        header: "Owner",
        meta: { className: "hidden sm:table-cell" },
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarFallback className="text-[10px]">
                {row.original.owner.initials}
              </AvatarFallback>
            </Avatar>
            <span className="text-muted-foreground">
              {row.original.owner.name}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "due",
        header: "Due",
        meta: { className: "hidden md:table-cell" },
        cell: ({ row }) => (
          <span className="text-muted-foreground tabular-nums">
            {formatDue(row.original.due)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: () => <span className="block text-right">Status</span>,
        meta: { className: "text-right" },
        filterFn: (row, _columnId, value: Filter) => {
          if (value === "done") return row.original.status === "done";
          if (value === "open") return row.original.status !== "done";
          return true;
        },
        cell: ({ row }) => {
          const meta = statusMeta[row.original.status];
          const Icon = meta.icon;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="xs"
                  aria-label={`Change status, currently ${meta.label}`}
                  className={cn("h-7 gap-1.5 px-2.5", meta.className)}
                >
                  <Icon />
                  {meta.label}
                  <ChevronDown className="text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-40">
                <DropdownMenuLabel>Set status</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup
                  value={row.original.status}
                  onValueChange={(value) =>
                    setStatus(row.original.id, value as Status)
                  }
                >
                  {statusOrder.map((status) => {
                    const option = statusMeta[status];
                    const OptionIcon = option.icon;
                    return (
                      <DropdownMenuRadioItem key={status} value={status}>
                        <OptionIcon className={option.className} />
                        {option.label}
                      </DropdownMenuRadioItem>
                    );
                  })}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [setStatus],
  );

  const columnFilters = React.useMemo(
    () => [{ id: "status", value: filter }],
    [filter],
  );

  const table = useReactTable({
    data: tasks,
    columns,
    state: { columnFilters },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const rows = table.getRowModel().rows;
  const doneCount = tasks.filter((task) => task.status === "done").length;
  const blockedCount = tasks.filter((task) => task.status === "blocked").length;
  const percent = Math.round((doneCount / tasks.length) * 100);

  const counts: Record<Filter, number> = {
    all: tasks.length,
    open: tasks.length - doneCount,
    done: doneCount,
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col overflow-hidden rounded-2xl border">
      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="font-heading text-lg font-medium">
              Launch checklist
            </h3>
            <p className="text-muted-foreground text-sm">
              {doneCount} of {tasks.length} tasks complete
              {blockedCount > 0 && (
                <span className="text-rose-600 dark:text-rose-400">
                  , {blockedCount} blocked
                </span>
              )}
            </p>
          </div>
          <Tabs
            value={filter}
            onValueChange={(value) => setFilter(value as Filter)}
          >
            <TabsList>
              {(["all", "open", "done"] as Filter[]).map((value) => (
                <TabsTrigger
                  key={value}
                  value={value}
                  className="gap-1.5 capitalize"
                >
                  {value}
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {counts[value]}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="flex items-center gap-3">
          <Progress
            value={percent}
            className="flex-1"
            aria-label="Checklist progress"
          />
          <span className="text-muted-foreground w-10 text-right text-xs font-medium tabular-nums">
            {percent}%
          </span>
        </div>
      </div>
      <Table>
        <TableHeader className="bg-muted/50 border-t">
          {table.getHeaderGroups().map((group) => (
            <TableRow key={group.id} className="hover:bg-transparent">
              {group.headers.map((header, index) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    "text-muted-foreground h-10",
                    index === 0 && "pl-4 sm:pl-5",
                    index === group.headers.length - 1 && "pr-4 sm:pr-5",
                    (
                      header.column.columnDef.meta as
                        { className?: string } | undefined
                    )?.className,
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell, index, cells) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      index === 0 && "pl-4 sm:pl-5",
                      index === cells.length - 1 && "pr-4 sm:pr-5",
                      (
                        cell.column.columnDef.meta as
                          { className?: string } | undefined
                      )?.className,
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columns.length}
                className="text-muted-foreground h-24 text-center"
              >
                {filter === "done"
                  ? "Nothing finished yet."
                  : "Everything is done. Time to ship."}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
```

## `contents/blocks/dashboard-ui/tables/4/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  Archive,
  ArchiveRestore,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Check,
  Copy,
  CopyPlus,
  Headphones,
  Keyboard,
  Lamp,
  LucideIcon,
  Monitor,
  MoreHorizontal,
  PackageSearch,
  Search,
  Trash2,
  Webcam,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Product = {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  icon: LucideIcon;
  archived: boolean;
};

const initialProducts: Product[] = [
  {
    id: "p1",
    name: 'Studio Monitor 27"',
    sku: "DSK-2701",
    category: "Displays",
    price: 389,
    stock: 42,
    icon: Monitor,
    archived: false,
  },
  {
    id: "p2",
    name: "Low Profile Keyboard",
    sku: "INP-0412",
    category: "Input",
    price: 119.5,
    stock: 8,
    icon: Keyboard,
    archived: false,
  },
  {
    id: "p3",
    name: "Noise Cancelling Headset",
    sku: "AUD-1180",
    category: "Audio",
    price: 214,
    stock: 0,
    icon: Headphones,
    archived: false,
  },
  {
    id: "p4",
    name: "4K Streaming Webcam",
    sku: "CAM-0907",
    category: "Video",
    price: 159.99,
    stock: 23,
    icon: Webcam,
    archived: false,
  },
  {
    id: "p5",
    name: "Dimmable Desk Lamp",
    sku: "LGT-0330",
    category: "Lighting",
    price: 64.25,
    stock: 117,
    icon: Lamp,
    archived: true,
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function stockState(stock: number) {
  if (stock === 0)
    return { label: "Sold out", className: "text-rose-600 dark:text-rose-400" };
  if (stock < 10)
    return { label: `${stock} left`, className: "font-medium text-foreground" };
  return { label: `${stock} in stock`, className: "text-muted-foreground" };
}

function SortHeader({
  label,
  sorted,
  onClick,
  className,
}: {
  label: string;
  sorted: false | "asc" | "desc";
  onClick: () => void;
  className?: string;
}) {
  const Icon =
    sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onClick}
      aria-label={`Sort by ${label}`}
      className={cn("-ml-3 h-8 gap-1.5", className)}
    >
      {label}
      <Icon className={cn("size-3.5", !sorted && "text-muted-foreground")} />
    </Button>
  );
}

export default function ProductCatalogTable() {
  const [products, setProducts] = React.useState<Product[]>(initialProducts);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [query, setQuery] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const duplicate = React.useCallback((product: Product) => {
    setProducts((prev) => {
      const index = prev.findIndex((p) => p.id === product.id);
      const copyCount = prev.filter((p) =>
        p.sku.startsWith(product.sku),
      ).length;
      const clone: Product = {
        ...product,
        id: `${product.id}-copy-${copyCount}`,
        name: `${product.name} (copy)`,
        sku: `${product.sku}-C${copyCount}`,
        stock: 0,
      };
      const next = [...prev];
      next.splice(index + 1, 0, clone);
      return next;
    });
  }, []);

  const toggleArchive = React.useCallback((id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, archived: !p.archived } : p)),
    );
  }, []);

  const remove = React.useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const copySku = React.useCallback((product: Product) => {
    navigator.clipboard?.writeText(product.sku).catch(() => undefined);
    setCopiedId(product.id);
    window.setTimeout(
      () => setCopiedId((current) => (current === product.id ? null : current)),
      1500,
    );
  }, []);

  const columns = React.useMemo<ColumnDef<Product>[]>(
    () => [
      {
        accessorKey: "name",
        header: ({ column }) => (
          <SortHeader
            label="Product"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => {
          const product = row.original;
          const Icon = product.icon;
          return (
            <div className="flex items-center gap-3">
              <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-xl border">
                <Icon className="text-foreground size-4.5" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium">{product.name}</span>
                  {product.archived && (
                    <Badge variant="outline" className="text-muted-foreground">
                      Archived
                    </Badge>
                  )}
                </div>
                <div className="text-muted-foreground font-mono text-xs">
                  {product.sku}
                </div>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => (
          <span className="text-muted-foreground">{row.original.category}</span>
        ),
      },
      {
        accessorKey: "stock",
        header: ({ column }) => (
          <SortHeader
            label="Inventory"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => {
          const state = stockState(row.original.stock);
          return (
            <span className={cn("text-sm tabular-nums", state.className)}>
              {state.label}
            </span>
          );
        },
      },
      {
        accessorKey: "price",
        header: ({ column }) => (
          <div className="flex justify-end">
            <SortHeader
              label="Price"
              sorted={column.getIsSorted()}
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
              className="-mr-3 ml-0"
            />
          </div>
        ),
        cell: ({ row }) => (
          <div className="text-right font-medium tabular-nums">
            {currency.format(row.original.price)}
          </div>
        ),
      },
      {
        id: "actions",
        enableHiding: false,
        header: () => <span className="sr-only">Actions</span>,
        cell: ({ row }) => {
          const product = row.original;
          return (
            <div className="flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Actions for ${product.name}`}
                  >
                    <MoreHorizontal />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onSelect={() => copySku(product)}>
                    {copiedId === product.id ? <Check /> : <Copy />}
                    {copiedId === product.id ? "SKU copied" : "Copy SKU"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => duplicate(product)}>
                    <CopyPlus />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => toggleArchive(product.id)}>
                    {product.archived ? <ArchiveRestore /> : <Archive />}
                    {product.archived ? "Restore" : "Archive"}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    onSelect={() => remove(product.id)}
                  >
                    <Trash2 />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        },
      },
    ],
    [copiedId, copySku, duplicate, remove, toggleArchive],
  );

  const table = useReactTable({
    data: products,
    columns,
    state: { sorting, globalFilter: query },
    onSortingChange: setSorting,
    onGlobalFilterChange: setQuery,
    globalFilterFn: (row, _columnId, value: string) => {
      const needle = value.trim().toLowerCase();
      if (!needle) return true;
      const { name, sku, category } = row.original;
      return [name, sku, category].some((field) =>
        field.toLowerCase().includes(needle),
      );
    },
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const activeProducts = products.filter((p) => !p.archived);
  const inventoryValue = activeProducts.reduce(
    (sum, p) => sum + p.price * p.stock,
    0,
  );
  const rows = table.getRowModel().rows;

  return (
    <Card className="mx-auto w-full max-w-4xl gap-0 py-0 shadow-none">
      <CardHeader className="flex flex-col gap-4 border-b py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <CardTitle>Storefront products</CardTitle>
          <CardDescription>
            {activeProducts.length} live listings,{" "}
            {currency.format(inventoryValue)} on hand
          </CardDescription>
        </div>
        <CardAction className="w-full sm:w-64">
          <InputGroup>
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, SKU, category"
              aria-label="Search products"
            />
          </InputGroup>
        </CardAction>
      </CardHeader>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    "text-muted-foreground first:pl-6 last:pr-6",
                    header.column.id === "category" && "hidden md:table-cell",
                    header.column.id === "stock" && "hidden sm:table-cell",
                    header.column.id === "price" && "text-right",
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                className={cn(
                  row.original.archived && "[&_td:not(:last-child)]:opacity-60",
                )}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      "py-3.5 first:pl-6 last:pr-6",
                      cell.column.id === "name" && "whitespace-normal",
                      cell.column.id === "category" && "hidden md:table-cell",
                      cell.column.id === "stock" && "hidden sm:table-cell",
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length} className="h-40 p-0">
                <Empty className="gap-3 p-4 whitespace-normal">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <PackageSearch />
                    </EmptyMedia>
                    <EmptyTitle className="text-base">
                      No products found
                    </EmptyTitle>
                    <EmptyDescription>
                      {products.length
                        ? "Try a different search term."
                        : "The catalog is empty."}
                    </EmptyDescription>
                  </EmptyHeader>
                  {query && (
                    <EmptyContent>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setQuery("")}
                      >
                        Clear search
                      </Button>
                    </EmptyContent>
                  )}
                </Empty>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
}
```

## `contents/blocks/dashboard-ui/tables/5/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  RowSelectionState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ChevronDown,
  Search,
  ShieldCheck,
  UserMinus,
  Users,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const ROLES = ["Owner", "Editor", "Analyst", "Guest"] as const;
type Role = (typeof ROLES)[number];
type Presence = "online" | "idle" | "offline";

type Member = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: Role;
  presence: Presence;
  lastSeen: string;
};

const initialMembers: Member[] = [
  {
    id: "m1",
    name: "Aria Lindqvist",
    email: "aria@northwind.io",
    avatar: "https://i.pravatar.cc/100?img=47",
    role: "Owner",
    presence: "online",
    lastSeen: "2026-10-04T09:12:00Z",
  },
  {
    id: "m2",
    name: "Tomas Okafor",
    email: "tomas@northwind.io",
    avatar: "https://i.pravatar.cc/100?img=12",
    role: "Editor",
    presence: "online",
    lastSeen: "2026-10-04T08:55:00Z",
  },
  {
    id: "m3",
    name: "Lena Moreau",
    email: "lena@northwind.io",
    avatar: "https://i.pravatar.cc/100?img=32",
    role: "Analyst",
    presence: "idle",
    lastSeen: "2026-10-03T17:40:00Z",
  },
  {
    id: "m4",
    name: "Kenji Arai",
    email: "kenji@northwind.io",
    avatar: "https://i.pravatar.cc/100?img=68",
    role: "Editor",
    presence: "offline",
    lastSeen: "2026-09-29T11:05:00Z",
  },
  {
    id: "m5",
    name: "Priya Raman",
    email: "priya@northwind.io",
    avatar: "https://i.pravatar.cc/100?img=26",
    role: "Analyst",
    presence: "online",
    lastSeen: "2026-10-04T09:01:00Z",
  },
  {
    id: "m6",
    name: "Felix Brandt",
    email: "felix@partner.studio",
    avatar: "https://i.pravatar.cc/100?img=33",
    role: "Guest",
    presence: "offline",
    lastSeen: "2026-09-21T14:30:00Z",
  },
];

const roleHints: Record<Role, string> = {
  Owner: "Full access and billing",
  Editor: "Create and edit content",
  Analyst: "View reports and export",
  Guest: "Read only, shared items",
};

const presenceMeta: Record<Presence, { label: string; dot: string }> = {
  online: { label: "Online", dot: "bg-green-500" },
  idle: {
    label: "Idle",
    dot: "bg-background ring-2 ring-inset ring-muted-foreground",
  },
  offline: { label: "Offline", dot: "bg-muted-foreground/40" },
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
});

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function RoleMenu({
  value,
  onChange,
  name,
}: {
  value: Role;
  onChange: (role: Role) => void;
  name: string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-7 gap-1 pr-2 pl-2.5 text-xs"
          aria-label={`Change role for ${name}, currently ${value}`}
        >
          {value === "Owner" && <ShieldCheck className="size-3.5" />}
          {value}
          <ChevronDown className="text-muted-foreground size-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60">
        <DropdownMenuLabel className="text-muted-foreground text-xs">
          Workspace role
        </DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={value}
          onValueChange={(next) => onChange(next as Role)}
        >
          {ROLES.map((role) => (
            <DropdownMenuRadioItem
              key={role}
              value={role}
              className="items-start"
            >
              <div className="flex flex-col">
                <span>{role}</span>
                <span className="text-muted-foreground text-xs font-normal">
                  {roleHints[role]}
                </span>
              </div>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function TeamMembersTable() {
  const [members, setMembers] = React.useState<Member[]>(initialMembers);
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [query, setQuery] = React.useState("");

  const updateRole = React.useCallback((ids: string[], role: Role) => {
    setMembers((prev) =>
      prev.map((m) => (ids.includes(m.id) ? { ...m, role } : m)),
    );
  }, []);

  const columns = React.useMemo<ColumnDef<Member>[]>(
    () => [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            disabled={!table.getRowModel().rows.length}
            aria-label="Select all members"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label={`Select ${row.original.name}`}
          />
        ),
      },
      {
        accessorKey: "name",
        header: "Member",
        cell: ({ row }) => {
          const member = row.original;
          return (
            <div className="flex items-center gap-3">
              <Avatar size="lg">
                <AvatarImage src={member.avatar} alt="" />
                <AvatarFallback>{initials(member.name)}</AvatarFallback>
                <AvatarBadge className={presenceMeta[member.presence].dot} />
              </Avatar>
              <div className="min-w-0">
                <div className="truncate font-medium">{member.name}</div>
                <div className="text-muted-foreground truncate text-xs">
                  {member.email}
                </div>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "role",
        header: "Role",
        filterFn: (row, columnId, value: string) =>
          value === "all" || row.getValue(columnId) === value,
        cell: ({ row }) => (
          <RoleMenu
            value={row.original.role}
            name={row.original.name}
            onChange={(role) => updateRole([row.original.id], role)}
          />
        ),
      },
      {
        accessorKey: "presence",
        header: "Status",
        cell: ({ row }) => {
          const meta = presenceMeta[row.original.presence];
          return (
            <span className="inline-flex items-center gap-2 text-sm">
              <span className={cn("size-2 rounded-full", meta.dot)} />
              {meta.label}
            </span>
          );
        },
      },
      {
        accessorKey: "lastSeen",
        header: "Last active",
        cell: ({ row }) =>
          row.original.presence === "online" ? (
            <span className="text-muted-foreground text-sm">Now</span>
          ) : (
            <span className="text-muted-foreground text-sm tabular-nums">
              {dateFormat.format(new Date(row.original.lastSeen))}
            </span>
          ),
      },
    ],
    [updateRole],
  );

  const table = useReactTable({
    data: members,
    columns,
    state: { rowSelection, columnFilters, globalFilter: query },
    onRowSelectionChange: setRowSelection,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setQuery,
    globalFilterFn: (row, _columnId, value: string) => {
      const needle = value.trim().toLowerCase();
      if (!needle) return true;
      return (
        row.original.name.toLowerCase().includes(needle) ||
        row.original.email.toLowerCase().includes(needle)
      );
    },
    getRowId: (row) => row.id,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  const roleFilter =
    (table.getColumn("role")?.getFilterValue() as string) ?? "all";
  const selectedIds = Object.keys(rowSelection).filter(
    (id) => rowSelection[id],
  );
  const onlineCount = members.filter((m) => m.presence === "online").length;
  const rows = table.getRowModel().rows;

  const removeSelected = () => {
    setMembers((prev) => prev.filter((m) => !selectedIds.includes(m.id)));
    setRowSelection({});
  };

  return (
    <Card className="mx-auto w-full max-w-4xl gap-0 py-0 shadow-none">
      <CardHeader className="gap-1 border-b py-5">
        <CardTitle>Workspace members</CardTitle>
        <CardDescription>
          {members.length} people, {onlineCount} online right now. Change a role
          from its pill.
        </CardDescription>
      </CardHeader>

      <div className="flex flex-col gap-2 border-b px-6 py-3 sm:flex-row sm:items-center">
        {selectedIds.length > 0 ? (
          <div className="flex min-h-9 flex-1 flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setRowSelection({})}
              aria-label="Clear selection"
            >
              <X />
            </Button>
            <span className="text-sm font-medium">
              {selectedIds.length} selected
            </span>
            <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
              <Select
                onValueChange={(role) => {
                  updateRole(selectedIds, role as Role);
                  setRowSelection({});
                }}
              >
                <SelectTrigger
                  size="sm"
                  className="w-36"
                  aria-label="Set role for selected"
                >
                  <SelectValue placeholder="Set role" />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="destructive" size="sm" onClick={removeSelected}>
                <UserMinus />
                Remove
              </Button>
            </div>
          </div>
        ) : (
          <>
            <InputGroup className="sm:max-w-64">
              <InputGroupAddon>
                <Search />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by name or email"
                aria-label="Search members"
              />
            </InputGroup>
            <Select
              value={roleFilter}
              onValueChange={(value) =>
                table.getColumn("role")?.setFilterValue(value)
              }
            >
              <SelectTrigger
                className="w-full sm:ml-auto sm:w-40"
                aria-label="Filter by role"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="all">All roles</SelectItem>
                {ROLES.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </>
        )}
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    "text-muted-foreground first:w-10 first:pl-6 last:pr-6",
                    header.column.id === "presence" && "hidden sm:table-cell",
                    header.column.id === "lastSeen" && "hidden md:table-cell",
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      "py-3 first:pl-6 last:pr-6",
                      cell.column.id === "presence" && "hidden sm:table-cell",
                      cell.column.id === "lastSeen" && "hidden md:table-cell",
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={columns.length} className="h-40 p-0">
                <Empty className="gap-3 p-4 whitespace-normal">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Users />
                    </EmptyMedia>
                    <EmptyTitle className="text-base">
                      No members match
                    </EmptyTitle>
                  </EmptyHeader>
                  <EmptyContent>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setQuery("");
                        setColumnFilters([]);
                      }}
                    >
                      Reset filters
                    </Button>
                  </EmptyContent>
                </Empty>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  );
}
```

## `contents/blocks/dashboard-ui/tables/6/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  PaginationState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleCheck,
  CircleDashed,
  CircleDot,
  Columns3,
  Inbox,
  LucideIcon,
  SignalHigh,
  SignalLow,
  SignalMedium,
  TriangleAlert,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const STATUSES = ["Backlog", "Active", "Review", "Shipped"] as const;
type Status = (typeof STATUSES)[number];
type Priority = 1 | 2 | 3 | 4;

type Ticket = {
  id: number;
  title: string;
  label: string;
  owner: { name: string; avatar: string };
  priority: Priority;
  status: Status;
};

const people = {
  noor: { name: "Noor Haddad", avatar: "https://i.pravatar.cc/100?img=45" },
  jonas: { name: "Jonas Weber", avatar: "https://i.pravatar.cc/100?img=15" },
  mei: { name: "Mei Tanaka", avatar: "https://i.pravatar.cc/100?img=44" },
  owen: { name: "Owen Gallagher", avatar: "https://i.pravatar.cc/100?img=59" },
};

const initialTickets: Ticket[] = [
  {
    id: 1287,
    title: "Checkout total ignores regional tax",
    label: "Defect",
    owner: people.noor,
    priority: 4,
    status: "Active",
  },
  {
    id: 1286,
    title: "Export audit log as CSV",
    label: "Request",
    owner: people.jonas,
    priority: 2,
    status: "Backlog",
  },
  {
    id: 1285,
    title: "Session expires during file upload",
    label: "Defect",
    owner: people.mei,
    priority: 3,
    status: "Review",
  },
  {
    id: 1284,
    title: "Move image resizing to a worker queue",
    label: "Chore",
    owner: people.owen,
    priority: 2,
    status: "Active",
  },
  {
    id: 1283,
    title: "Keyboard shortcuts for the editor",
    label: "Request",
    owner: people.jonas,
    priority: 1,
    status: "Shipped",
  },
  {
    id: 1282,
    title: "Webhook retries fire twice",
    label: "Defect",
    owner: people.noor,
    priority: 4,
    status: "Review",
  },
  {
    id: 1281,
    title: "Drop legacy v1 search endpoint",
    label: "Chore",
    owner: people.owen,
    priority: 1,
    status: "Backlog",
  },
  {
    id: 1280,
    title: "Saved filters on the reports page",
    label: "Request",
    owner: people.mei,
    priority: 2,
    status: "Shipped",
  },
  {
    id: 1279,
    title: "Avatar crop shifts on Safari",
    label: "Defect",
    owner: people.jonas,
    priority: 3,
    status: "Active",
  },
  {
    id: 1278,
    title: "Upgrade the PDF rendering library",
    label: "Chore",
    owner: people.noor,
    priority: 1,
    status: "Shipped",
  },
  {
    id: 1277,
    title: "Team mentions in comment threads",
    label: "Request",
    owner: people.owen,
    priority: 3,
    status: "Backlog",
  },
];

const statusMeta: Record<Status, { icon: LucideIcon; className: string }> = {
  Backlog: { icon: CircleDashed, className: "text-muted-foreground" },
  Active: { icon: CircleDot, className: "text-foreground" },
  Review: { icon: Circle, className: "text-foreground" },
  Shipped: {
    icon: CircleCheck,
    className: "text-green-600 dark:text-green-400",
  },
};

const priorityMeta: Record<
  Priority,
  { label: string; icon: LucideIcon; className: string }
> = {
  4: {
    label: "Urgent",
    icon: TriangleAlert,
    className: "text-rose-600 dark:text-rose-400",
  },
  3: { label: "High", icon: SignalHigh, className: "text-foreground" },
  2: { label: "Medium", icon: SignalMedium, className: "text-foreground" },
  1: { label: "Low", icon: SignalLow, className: "text-muted-foreground" },
};

const PAGE_SIZE = 5;
const responsiveColumn: Record<string, string> = {
  owner: "hidden md:table-cell",
  priority: "hidden sm:table-cell",
};
const optionalColumns: Record<string, string> = {
  owner: "Owner",
  priority: "Priority",
};

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function SortButton({
  label,
  sorted,
  onClick,
}: {
  label: string;
  sorted: false | "asc" | "desc";
  onClick: () => void;
}) {
  const Icon =
    sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ArrowUpDown;
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-3 h-8 gap-1.5"
      onClick={onClick}
      aria-label={`Sort by ${label}`}
    >
      {label}
      <Icon className={cn("size-3.5", !sorted && "text-muted-foreground")} />
    </Button>
  );
}

export default function IssueTrackerTable() {
  const [tickets, setTickets] = React.useState<Ticket[]>(initialTickets);
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: "priority", desc: true },
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  });

  const setStatus = React.useCallback((id: number, status: Status) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }, []);

  const columns = React.useMemo<ColumnDef<Ticket>[]>(
    () => [
      {
        accessorKey: "id",
        header: ({ column }) => (
          <SortButton
            label="Key"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => (
          <span className="text-muted-foreground font-mono text-xs">
            OPS-{row.original.id}
          </span>
        ),
      },
      {
        accessorKey: "title",
        header: "Ticket",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <span className="font-medium">{row.original.title}</span>
            <Badge
              variant="outline"
              className="text-muted-foreground hidden lg:inline-flex"
            >
              {row.original.label}
            </Badge>
          </div>
        ),
      },
      {
        id: "owner",
        accessorFn: (row) => row.owner.name,
        header: "Owner",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Avatar size="sm">
              <AvatarImage src={row.original.owner.avatar} alt="" />
              <AvatarFallback>
                {initials(row.original.owner.name)}
              </AvatarFallback>
            </Avatar>
            <span className="text-sm">{row.original.owner.name}</span>
          </div>
        ),
      },
      {
        accessorKey: "priority",
        sortingFn: (a, b) =>
          a.original.priority - b.original.priority ||
          a.original.id - b.original.id,
        header: ({ column }) => (
          <SortButton
            label="Priority"
            sorted={column.getIsSorted()}
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          />
        ),
        cell: ({ row }) => {
          const meta = priorityMeta[row.original.priority];
          const Icon = meta.icon;
          return (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-sm",
                meta.className,
              )}
            >
              <Icon className="size-4" />
              {meta.label}
            </span>
          );
        },
      },
      {
        accessorKey: "status",
        header: "Status",
        filterFn: (row, columnId, value: string) =>
          row.getValue(columnId) === value,
        cell: ({ row }) => {
          const ticket = row.original;
          const meta = statusMeta[ticket.status];
          const Icon = meta.icon;
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 gap-1.5 pr-2.5 pl-2 text-xs"
                  aria-label={`Change status of OPS-${ticket.id}, currently ${ticket.status}`}
                >
                  <Icon className={cn("size-3.5", meta.className)} />
                  {ticket.status}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel className="text-muted-foreground text-xs">
                  Move to
                </DropdownMenuLabel>
                <DropdownMenuRadioGroup
                  value={ticket.status}
                  onValueChange={(value) =>
                    setStatus(ticket.id, value as Status)
                  }
                >
                  {STATUSES.map((status) => {
                    const ItemIcon = statusMeta[status].icon;
                    return (
                      <DropdownMenuRadioItem key={status} value={status}>
                        <ItemIcon className={statusMeta[status].className} />
                        {status}
                      </DropdownMenuRadioItem>
                    );
                  })}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          );
        },
      },
    ],
    [setStatus],
  );

  const table = useReactTable({
    data: tickets,
    columns,
    state: { sorting, columnFilters, columnVisibility, pagination },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onPaginationChange: setPagination,
    autoResetPageIndex: false,
    getRowId: (row) => String(row.id),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const statusFilter =
    (table.getColumn("status")?.getFilterValue() as string) ?? "all";
  const counts = STATUSES.reduce(
    (acc, status) => ({
      ...acc,
      [status]: tickets.filter((t) => t.status === status).length,
    }),
    {} as Record<Status, number>,
  );
  const openCount = tickets.length - counts.Shipped;
  const urgentOpen = tickets.filter(
    (t) => t.priority === 4 && t.status !== "Shipped",
  ).length;

  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageCount = Math.max(table.getPageCount(), 1);
  const { pageIndex } = table.getState().pagination;

  React.useEffect(() => {
    if (pageIndex > pageCount - 1) table.setPageIndex(pageCount - 1);
  }, [pageIndex, pageCount, table]);

  const firstRow = filteredCount === 0 ? 0 : pageIndex * PAGE_SIZE + 1;
  const lastRow = Math.min((pageIndex + 1) * PAGE_SIZE, filteredCount);
  const rows = table.getRowModel().rows;

  return (
    <Card className="mx-auto w-full max-w-5xl gap-0 py-0 shadow-none">
      <CardHeader className="gap-1 border-b py-5">
        <CardTitle>Platform tickets</CardTitle>
        <CardDescription>
          {openCount} open, {urgentOpen} urgent. Click a status pill to move a
          ticket.
        </CardDescription>
      </CardHeader>

      <div className="flex flex-col gap-3 border-b px-6 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          value={statusFilter}
          onValueChange={(value) => {
            table
              .getColumn("status")
              ?.setFilterValue(value === "all" ? undefined : value);
            table.setPageIndex(0);
          }}
          className="max-w-full [scrollbar-width:none] overflow-x-auto"
        >
          <TabsList>
            <TabsTrigger value="all" className="px-2 sm:px-3">
              All{" "}
              <span className="text-muted-foreground hidden tabular-nums sm:inline">
                {tickets.length}
              </span>
            </TabsTrigger>
            {STATUSES.map((status) => (
              <TabsTrigger key={status} value={status} className="px-2 sm:px-3">
                {status}
                <span className="text-muted-foreground hidden tabular-nums sm:inline">
                  {counts[status]}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="hidden md:inline-flex"
            >
              <Columns3 />
              Columns
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuLabel className="text-muted-foreground text-xs">
              Show columns
            </DropdownMenuLabel>
            {Object.entries(optionalColumns).map(([id, label]) => (
              <DropdownMenuCheckboxItem
                key={id}
                checked={table.getColumn(id)?.getIsVisible()}
                onCheckedChange={(value) =>
                  table.getColumn(id)?.toggleVisibility(!!value)
                }
                onSelect={(event) => event.preventDefault()}
              >
                {label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id} className="hover:bg-transparent">
              {headerGroup.headers.map((header) => (
                <TableHead
                  key={header.id}
                  className={cn(
                    "text-muted-foreground first:pl-6 last:pr-6",
                    header.column.id === "id" && "w-28",
                    responsiveColumn[header.column.id],
                    header.column.id === "status" && "text-right",
                  )}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell
                    key={cell.id}
                    className={cn(
                      "py-3 first:pl-6 last:pr-6",
                      cell.column.id === "status" && "text-right",
                      cell.column.id === "title" && "whitespace-normal",
                      responsiveColumn[cell.column.id],
                    )}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-[17.5rem] p-0"
              >
                <Empty className="p-4 whitespace-normal">
                  <EmptyHeader>
                    <EmptyMedia variant="icon">
                      <Inbox />
                    </EmptyMedia>
                    <EmptyTitle className="text-base">
                      Nothing in this lane
                    </EmptyTitle>
                    <EmptyDescription>
                      Move a ticket here from its status pill.
                    </EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between gap-3 border-t px-6 py-3">
        <p className="text-muted-foreground text-sm tabular-nums">
          {firstRow}-{lastRow} of {filteredCount}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground text-sm tabular-nums">
            Page {pageIndex + 1} of {pageCount}
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Previous page"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Next page"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </Card>
  );
}
```

## `contents/blocks/dashboard-ui/tables/7/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  Banknote,
  Check,
  CheckCheck,
  CreditCard,
  Landmark,
  ReceiptText,
  RotateCcw,
  Trash2,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type ClaimStatus = "reimbursed" | "approved" | "pending";
type PayoutMethod = "payroll" | "card" | "bank";
type Category = "Travel" | "Meals" | "Software" | "Equipment";

type Claim = {
  id: string;
  employee: string;
  category: Category;
  submitted: string;
  method: PayoutMethod;
  status: ClaimStatus;
  amount: number;
};

const initialClaims: Claim[] = [
  { id: "EXP-2041", employee: "Maya Holloway", category: "Travel", submitted: "2026-10-02", method: "payroll", status: "pending", amount: 1184.3 },
  { id: "EXP-2040", employee: "Daniel Osei", category: "Meals", submitted: "2026-10-01", method: "card", status: "approved", amount: 86.5 },
  { id: "EXP-2039", employee: "Lucia Ferraro", category: "Equipment", submitted: "2026-09-29", method: "bank", status: "pending", amount: 649 },
  { id: "EXP-2038", employee: "Ben Kowalski", category: "Software", submitted: "2026-09-27", method: "card", status: "reimbursed", amount: 240 },
  { id: "EXP-2037", employee: "Grace Adeyemi", category: "Travel", submitted: "2026-09-25", method: "bank", status: "approved", amount: 932.75 },
  { id: "EXP-2036", employee: "Oscar Lindahl", category: "Meals", submitted: "2026-09-24", method: "payroll", status: "reimbursed", amount: 54.2 },
  { id: "EXP-2035", employee: "Priya Raman", category: "Equipment", submitted: "2026-09-22", method: "payroll", status: "pending", amount: 389.99 },
];

const statusMeta: Record<ClaimStatus, { label: string; className: string; dot: string }> = {
  reimbursed: {
    label: "Reimbursed",
    className: "text-green-600 dark:text-green-400",
    dot: "bg-green-600 dark:bg-green-400",
  },
  approved: {
    label: "Approved",
    className: "text-foreground",
    dot: "bg-primary",
  },
  pending: {
    label: "Pending",
    className: "text-muted-foreground",
    dot: "bg-muted-foreground",
  },
};

const methodMeta: Record<PayoutMethod, { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  payroll: { label: "Payroll", icon: Banknote },
  card: { label: "Card refund", icon: CreditCard },
  bank: { label: "Bank transfer", icon: Landmark },
};

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

const sum = (items: Claim[]) => items.reduce((total, claim) => total + claim.amount, 0);

export default function ExpenseClaimsTable() {
  const [claims, setClaims] = React.useState<Claim[]>(initialClaims);
  const [selected, setSelected] = React.useState<string[]>([]);
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  const selectedClaims = claims.filter((claim) => selected.includes(claim.id));
  const allSelected = claims.length > 0 && selected.length === claims.length;
  const someSelected = selected.length > 0 && !allSelected;
  const openClaims = claims.filter((claim) => claim.status !== "reimbursed");
  const payableSelected = selectedClaims.filter((claim) => claim.status !== "reimbursed").length;
  const pendingSelected = selectedClaims.filter((claim) => claim.status === "pending").length;

  const toggleRow = (id: string, checked: boolean) =>
    setSelected((prev) => (checked ? [...prev, id] : prev.filter((item) => item !== id)));

  const toggleAll = (checked: boolean) => setSelected(checked ? claims.map((claim) => claim.id) : []);

  const approveSelected = () => {
    setClaims((prev) =>
      prev.map((claim) =>
        selected.includes(claim.id) && claim.status === "pending" ? { ...claim, status: "approved" } : claim,
      ),
    );
    setSelected([]);
  };

  const reimburseSelected = () => {
    setClaims((prev) =>
      prev.map((claim) => (selected.includes(claim.id) ? { ...claim, status: "reimbursed" } : claim)),
    );
    setSelected([]);
  };

  const deleteSelected = () => {
    setClaims((prev) => prev.filter((claim) => !selected.includes(claim.id)));
    setSelected([]);
    setConfirmOpen(false);
  };

  const reset = () => {
    setClaims(initialClaims);
    setSelected([]);
  };

  return (
    <Card className="mx-auto w-full max-w-4xl shadow-none">
      <CardHeader>
        <CardTitle className="text-lg">Expense claims</CardTitle>
        <CardDescription>
          {openClaims.length > 0
            ? `${currency.format(sum(openClaims))} waiting to be reimbursed across ${openClaims.length} ${openClaims.length === 1 ? "claim" : "claims"}`
            : "Every claim has been reimbursed"}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div
          className={cn(
            "bg-muted/50 flex min-h-12 flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2",
            selected.length === 0 && "hidden",
          )}
          aria-live="polite"
        >
          <p className="text-sm">
            <span className="font-medium">{selected.length} selected</span>
            <span className="text-muted-foreground"> · {currency.format(sum(selectedClaims))}</span>
          </p>
          <div className="flex items-center gap-1.5">
            <Button size="sm" variant="outline" onClick={approveSelected} disabled={pendingSelected === 0}>
              <Check />
              Approve
            </Button>
            <Button size="sm" onClick={reimburseSelected} disabled={payableSelected === 0}>
              <CheckCheck />
              Reimburse
            </Button>
            <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
              <AlertDialogTrigger asChild>
                <Button size="sm" variant="outline" aria-label="Delete selected claims">
                  <Trash2 />
                  <span className="hidden sm:inline">Delete</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    Delete {selected.length} {selected.length === 1 ? "claim" : "claims"}?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {currency.format(sum(selectedClaims))} in expense claims will be removed from this list. You
                    can restore the sample data afterwards.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction variant="destructive" onClick={deleteSelected}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => setSelected([])}
              aria-label="Clear selection"
            >
              <X />
            </Button>
          </div>
        </div>

        {claims.length === 0 ? (
          <Empty className="border border-dashed">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <ReceiptText />
              </EmptyMedia>
              <EmptyTitle>No claims left</EmptyTitle>
              <EmptyDescription>You removed every expense claim from this list.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" size="sm" onClick={reset}>
                <RotateCcw />
                Restore sample claims
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-10">
                  <Checkbox
                    checked={allSelected || (someSelected && "indeterminate")}
                    onCheckedChange={(value) => toggleAll(value === true)}
                    aria-label="Select all claims"
                  />
                </TableHead>
                <TableHead className="text-muted-foreground">Employee</TableHead>
                <TableHead className="text-muted-foreground hidden md:table-cell">Payout</TableHead>
                <TableHead className="text-muted-foreground hidden sm:table-cell">Submitted</TableHead>
                <TableHead className="text-muted-foreground hidden sm:table-cell">Status</TableHead>
                <TableHead className="text-muted-foreground text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {claims.map((claim) => {
                const isSelected = selected.includes(claim.id);
                const status = statusMeta[claim.status];
                const method = methodMeta[claim.method];
                const MethodIcon = method.icon;
                return (
                  <TableRow key={claim.id} data-state={isSelected ? "selected" : undefined}>
                    <TableCell>
                      <Checkbox
                        checked={isSelected}
                        onCheckedChange={(value) => toggleRow(claim.id, value === true)}
                        aria-label={`Select ${claim.id} from ${claim.employee}`}
                      />
                    </TableCell>
                    <TableCell className="whitespace-normal">
                      <div className="flex min-w-0 flex-col">
                        <span className="font-medium">{claim.employee}</span>
                        <span className="text-muted-foreground text-xs">
                          {claim.id}
                          <span className="hidden sm:inline"> · {claim.category}</span>
                          <span className={cn("sm:hidden", status.className)}> · {status.label}</span>
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-muted-foreground flex items-center gap-2">
                        <MethodIcon className="size-4" />
                        {method.label}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground hidden sm:table-cell">
                      {formatDate(claim.submitted)}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge variant="outline" className={cn("gap-1.5", status.className)}>
                        <span className={cn("size-1.5 rounded-full", status.dot)} aria-hidden />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {currency.format(claim.amount)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
            <TableFooter>
              <TableRow className="hover:bg-transparent">
                <TableCell />
                <TableCell className="font-medium">Total</TableCell>
                <TableCell className="hidden md:table-cell" />
                <TableCell className="hidden sm:table-cell" />
                <TableCell className="hidden sm:table-cell" />
                <TableCell className="text-right font-medium tabular-nums">
                  {currency.format(sum(claims))}
                </TableCell>
              </TableRow>
            </TableFooter>
            <TableCaption className="text-left">
              {claims.length} claims, {claims.length - openClaims.length} reimbursed. Select rows to
              approve, reimburse or remove them in bulk.
            </TableCaption>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
```

## `contents/components/data-table/1/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronDown,
  ColumnsIcon,
  MoreHorizontal,
  SearchIcon,
  Trash2,
  Download,
  Copy,
  FileText
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";

const data: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com"
  },
  {
    id: "3u1reuv4",
    amount: 242,
    status: "success",
    email: "Abe45@example.com"
  },
  {
    id: "derv1ws0",
    amount: 837,
    status: "processing",
    email: "Monserrat44@example.com"
  },
  {
    id: "5kma53ae",
    amount: 874,
    status: "success",
    email: "Silas22@example.com"
  },
  {
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com"
  }
];

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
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
    enableHiding: false
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Email
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));

      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);

      return <div className="text-right font-medium">{formatted}</div>;
    }
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <div className="text-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(payment.id)}>
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
  }
];

export default function DataTableDemo() {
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

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="flex items-center gap-2">
        <InputGroup>
          <InputGroupInput
            placeholder="Filter emails..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {table.getFilteredSelectedRowModel().rows.length} selected
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Copy />
                  Copy selected IDs
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText />
                  Copy as JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Download />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 />
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ColumnsIcon />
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
      </div>
      <div className="flex items-center justify-end space-x-2">
        <div className="text-muted-foreground flex-1 text-sm">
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

## `contents/components/data-table/2/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type ExpandedState,
  type RowSelectionState,
  type SortingState,
  type VisibilityState
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  ColumnsIcon,
  MoreHorizontal,
  SearchIcon,
  Trash2,
  Download,
  Copy,
  FileText
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";

function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}

const data = [
  {
    id: "ord_m5gr84i9",
    orderNumber: "SO-1001",
    status: "processing",
    createdAt: "2024-01-15",
    customer: {
      name: "Ken Adams",
      email: "ken99@example.com"
    },
    payment: {
      method: "Card",
      last4: "4242",
      status: "paid"
    },
    shipping: {
      method: "Standard",
      address: "123 Main St, New York, NY"
    },
    totals: {
      currency: "USD",
      subtotal: 316,
      shipping: 12,
      tax: 24,
      total: 352
    },
    items: [
      { sku: "SKU-001", name: "Starter Kit", quantity: 1, unitPrice: 199 },
      { sku: "SKU-014", name: "Pro Components Pack", quantity: 1, unitPrice: 117 }
    ]
  },
  {
    id: "ord_3u1reuv4",
    orderNumber: "SO-1002",
    status: "fulfilled",
    createdAt: "2024-01-16",
    customer: {
      name: "Abe Stone",
      email: "abe45@example.com"
    },
    payment: {
      method: "PayPal",
      last4: null,
      status: "paid"
    },
    shipping: {
      method: "Express",
      address: "456 Oak Ave, Los Angeles, CA"
    },
    totals: {
      currency: "USD",
      subtotal: 242,
      shipping: 18,
      tax: 19,
      total: 279
    },
    items: [{ sku: "SKU-008", name: "Marketing Blocks Bundle", quantity: 1, unitPrice: 242 }]
  },
  {
    id: "ord_derv1ws0",
    orderNumber: "SO-1003",
    status: "pending",
    createdAt: "2024-01-17",
    customer: {
      name: "Monserrat Lee",
      email: "monserrat44@example.com"
    },
    payment: {
      method: "Card",
      last4: "0101",
      status: "unpaid"
    },
    shipping: {
      method: "Standard",
      address: "789 Pine Rd, Chicago, IL"
    },
    totals: {
      currency: "USD",
      subtotal: 837,
      shipping: 0,
      tax: 67,
      total: 904
    },
    items: [
      { sku: "SKU-021", name: "Ecommerce Blocks", quantity: 1, unitPrice: 399 },
      { sku: "SKU-033", name: "Dashboard Template", quantity: 1, unitPrice: 438 }
    ]
  },
  {
    id: "ord_5kma53ae",
    orderNumber: "SO-1004",
    status: "fulfilled",
    createdAt: "2024-01-18",
    customer: {
      name: "Silas Chen",
      email: "silas22@example.com"
    },
    payment: {
      method: "Card",
      last4: "7284",
      status: "paid"
    },
    shipping: {
      method: "Standard",
      address: "321 Elm St, Houston, TX"
    },
    totals: {
      currency: "USD",
      subtotal: 874,
      shipping: 14,
      tax: 71,
      total: 959
    },
    items: [
      { sku: "SKU-055", name: "Full UI Kit", quantity: 1, unitPrice: 599 },
      { sku: "SKU-089", name: "Premium Support (1 month)", quantity: 1, unitPrice: 275 }
    ]
  },
  {
    id: "ord_bhqecj4p",
    orderNumber: "SO-1005",
    status: "cancelled",
    createdAt: "2024-01-19",
    customer: {
      name: "Carmella Diaz",
      email: "carmella@example.com"
    },
    payment: {
      method: "Card",
      last4: "1193",
      status: "refunded"
    },
    shipping: {
      method: "Standard",
      address: "654 Maple Dr, Phoenix, AZ"
    },
    totals: {
      currency: "USD",
      subtotal: 721,
      shipping: 0,
      tax: 0,
      total: 721
    },
    items: [{ sku: "SKU-034", name: "Templates Pack", quantity: 1, unitPrice: 721 }]
  }
];

export type Order = (typeof data)[number];

export const columns: ColumnDef<Order>[] = [
  {
    id: "expand",
    header: () => null,
    cell: ({ row }) => (
      <Button
        variant="ghost"
        size="sm"
        onClick={(event) => {
          event.stopPropagation();
          row.toggleExpanded();
        }}
        aria-label={row.getIsExpanded() ? "Collapse row" : "Expand row"}
        className="h-8 w-8 p-0">
        <ChevronRight
          className={`transition-transform ${row.getIsExpanded() ? "rotate-90" : ""}`}
        />
      </Button>
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    id: "select",
    header: ({ table }) => (
      <div onClick={(event) => event.stopPropagation()}>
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
      <div onClick={(event) => event.stopPropagation()}>
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
    enableSorting: false,
    enableHiding: false
  },
  {
    accessorKey: "orderNumber",
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
        Order
        <ArrowUpDown />
      </Button>
    ),
    cell: ({ row }) => <div className="font-medium">{row.getValue("orderNumber")}</div>
  },
  {
    id: "customer",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Customer
          <ArrowUpDown />
        </Button>
      );
    },
    accessorFn: (row) => row.customer.email,
    cell: ({ row }) => (
      <div className="space-y-0.5">
        <div className="font-medium">{row.original.customer.name}</div>
        <div className="text-muted-foreground text-sm lowercase">{row.original.customer.email}</div>
      </div>
    )
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    id: "date",
    header: "Date",
    accessorFn: (row) => row.createdAt,
    cell: ({ row }) => <div className="text-muted-foreground">{row.original.createdAt}</div>
  },
  {
    id: "total",
    header: () => <div className="text-right">Total</div>,
    accessorFn: (row) => row.totals.total,
    cell: ({ row }) => {
      const order = row.original;
      return (
        <div className="text-right font-medium">
          {formatCurrency(order.totals.total, order.totals.currency)}
        </div>
      );
    }
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const order = row.original;

      return (
        <div className="text-end" onClick={(event) => event.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(order.id)}>
                Copy order ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View order</DropdownMenuItem>
              <DropdownMenuItem>View customer</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
  }
];

export default function DataTableDemo() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [expanded, setExpanded] = React.useState<ExpandedState>({});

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
    onExpandedChange: setExpanded,
    getRowCanExpand: () => true,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      expanded
    }
  });

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="flex items-center gap-2">
        <InputGroup>
          <InputGroupInput
            placeholder="Filter orders..."
            value={(table.getColumn("orderNumber")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("orderNumber")?.setFilterValue(event.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {table.getFilteredSelectedRowModel().rows.length} selected
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Copy />
                  Copy selected order IDs
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText />
                  Copy as JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Download />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 />
                  Cancel selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ColumnsIcon />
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
                <React.Fragment key={row.id}>
                  <TableRow
                    data-state={row.getIsSelected() && "selected"}
                    onClick={() => row.toggleExpanded()}
                    className="cursor-pointer">
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && (
                    <TableRow>
                      <TableCell colSpan={columns.length} className="bg-muted/50">
                        <div className="space-y-3 py-4">
                          <div className="text-sm font-semibold">Order details</div>
                          <div className="grid gap-3 text-sm">
                            <div className="grid grid-cols-[120px_1fr] gap-2">
                              <span className="text-muted-foreground">Order ID</span>
                              <span className="font-medium">{row.original.id}</span>
                            </div>
                            <div className="grid grid-cols-[120px_1fr] gap-2">
                              <span className="text-muted-foreground">Created</span>
                              <span>{row.original.createdAt}</span>
                            </div>
                            <div className="grid grid-cols-[120px_1fr] gap-2">
                              <span className="text-muted-foreground">Payment</span>
                              <span>
                                {row.original.payment.method}
                                {row.original.payment.last4
                                  ? ` •••• ${row.original.payment.last4}`
                                  : ""}
                                {" · "}
                                <span className="capitalize">{row.original.payment.status}</span>
                              </span>
                            </div>
                            <div className="grid grid-cols-[120px_1fr] gap-2">
                              <span className="text-muted-foreground">Shipping</span>
                              <span>
                                {row.original.shipping.method}
                                {" · "}
                                {row.original.shipping.address}
                              </span>
                            </div>
                            <div className="grid grid-cols-[120px_1fr] gap-2">
                              <span className="text-muted-foreground">Items</span>
                              <div className="space-y-2">
                                {row.original.items.map((item) => (
                                  <div
                                    key={item.sku}
                                    className="flex items-start justify-between gap-4">
                                    <div className="min-w-0">
                                      <div className="font-medium">{item.name}</div>
                                      <div className="text-muted-foreground text-xs">
                                        {item.sku}
                                      </div>
                                    </div>
                                    <div className="text-right">
                                      <div className="text-muted-foreground text-xs">
                                        Qty {item.quantity}
                                      </div>
                                      <div className="font-medium">
                                        {formatCurrency(
                                          item.unitPrice * item.quantity,
                                          row.original.totals.currency
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="grid grid-cols-[120px_1fr] gap-2">
                              <span className="text-muted-foreground">Totals</span>
                              <div className="space-y-1">
                                <div className="flex justify-between gap-4">
                                  <span className="text-muted-foreground">Subtotal</span>
                                  <span>
                                    {formatCurrency(
                                      row.original.totals.subtotal,
                                      row.original.totals.currency
                                    )}
                                  </span>
                                </div>
                                <div className="flex justify-between gap-4">
                                  <span className="text-muted-foreground">Shipping</span>
                                  <span>
                                    {formatCurrency(
                                      row.original.totals.shipping,
                                      row.original.totals.currency
                                    )}
                                  </span>
                                </div>
                                <div className="flex justify-between gap-4">
                                  <span className="text-muted-foreground">Tax</span>
                                  <span>
                                    {formatCurrency(
                                      row.original.totals.tax,
                                      row.original.totals.currency
                                    )}
                                  </span>
                                </div>
                                <div className="flex justify-between gap-4 pt-1 font-medium">
                                  <span>Total</span>
                                  <span>
                                    {formatCurrency(
                                      row.original.totals.total,
                                      row.original.totals.currency
                                    )}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  )}
                </React.Fragment>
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
      </div>
      <div className="flex items-center justify-end space-x-2">
        <div className="text-muted-foreground flex-1 text-sm">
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

## `contents/components/data-table/3/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronDown,
  ColumnsIcon,
  MoreHorizontal,
  SearchIcon,
  Trash2,
  Download,
  Copy,
  FileText
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";

const data: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com"
  },
  {
    id: "3u1reuv4",
    amount: 242,
    status: "success",
    email: "Abe45@example.com"
  },
  {
    id: "derv1ws0",
    amount: 837,
    status: "processing",
    email: "Monserrat44@example.com"
  },
  {
    id: "5kma53ae",
    amount: 874,
    status: "success",
    email: "Silas22@example.com"
  },
  {
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com"
  },
  {
    id: "a1b2c3d4",
    amount: 523,
    status: "success",
    email: "john.doe@example.com"
  },
  {
    id: "e5f6g7h8",
    amount: 689,
    status: "processing",
    email: "jane.smith@example.com"
  },
  {
    id: "i9j0k1l2",
    amount: 445,
    status: "pending",
    email: "bob.wilson@example.com"
  },
  {
    id: "m3n4o5p6",
    amount: 912,
    status: "success",
    email: "alice.brown@example.com"
  },
  {
    id: "q7r8s9t0",
    amount: 278,
    status: "failed",
    email: "charlie.davis@example.com"
  }
];

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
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
    enableHiding: false
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Email
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));

      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);

      return <div className="text-right font-medium">{formatted}</div>;
    }
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <div className="text-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(payment.id)}>
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
  }
];

export default function DataTableDemo() {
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

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="flex items-center gap-2">
        <InputGroup>
          <InputGroupInput
            placeholder="Filter emails..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {table.getFilteredSelectedRowModel().rows.length} selected
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Copy />
                  Copy selected IDs
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText />
                  Copy as JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Download />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 />
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ColumnsIcon />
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
      </div>
      <div className="overflow-auto rounded-md border [&>div]:max-h-80">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id} className="bg-background! z-10 sticky top-0">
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
      </div>
      <div className="flex items-center justify-end space-x-2">
        <div className="text-muted-foreground flex-1 text-sm">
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

## `contents/components/data-table/4/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState,
  type Row
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronDown,
  ColumnsIcon,
  MoreHorizontal,
  SearchIcon,
  Trash2,
  Download,
  Copy,
  FileText,
  GripVertical
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";

const initialData: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com"
  },
  {
    id: "3u1reuv4",
    amount: 242,
    status: "success",
    email: "Abe45@example.com"
  },
  {
    id: "derv1ws0",
    amount: 837,
    status: "processing",
    email: "Monserrat44@example.com"
  },
  {
    id: "5kma53ae",
    amount: 874,
    status: "success",
    email: "Silas22@example.com"
  },
  {
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com"
  }
];

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

function DragHandle({ id }: { id: string }) {
  const { attributes, listeners } = useSortable({
    id
  });

  return (
    <Button
      {...attributes}
      {...listeners}
      variant="ghost"
      size="icon"
      className="h-7 w-7 text-muted-foreground hover:bg-transparent">
      <GripVertical className="h-4 w-4 text-muted-foreground" />
      <span className="sr-only">Drag to reorder</span>
    </Button>
  );
}

function DraggableRow({ row }: { row: Row<Payment> }) {
  const { transform, transition, setNodeRef, isDragging } = useSortable({
    id: row.original.id
  });

  return (
    <TableRow
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition: transition
      }}
      data-state={row.getIsSelected() && "selected"}
      data-dragging={isDragging}
      className={`relative z-0 ${isDragging ? "z-10 opacity-80" : ""}`}>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}

export const columns: ColumnDef<Payment>[] = [
  {
    id: "drag",
    header: () => null,
    cell: ({ row }) => <DragHandle id={row.original.id} />,
    enableSorting: false,
    enableHiding: false
  },
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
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
    enableHiding: false
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Email
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));

      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);

      return <div className="text-right font-medium">{formatted}</div>;
    }
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <div className="text-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(payment.id)}>
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
  }
];

export default function DataTableDemo() {
  const [data, setData] = React.useState<Payment[]>(initialData);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  const dataIds = React.useMemo<UniqueIdentifier[]>(
    () => data?.map(({ id }) => id) || [],
    [data]
  );

  const table = useReactTable({
    data,
    columns,
    getRowId: (row) => row.id,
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

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (active && over && active.id !== over.id) {
      setData((data) => {
        const oldIndex = dataIds.indexOf(active.id);
        const newIndex = dataIds.indexOf(over.id);
        return arrayMove(data, oldIndex, newIndex);
      });
    }
  }

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="flex items-center gap-2">
        <InputGroup>
          <InputGroupInput
            placeholder="Filter emails..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {table.getFilteredSelectedRowModel().rows.length} selected
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Copy />
                  Copy selected IDs
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText />
                  Copy as JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Download />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 />
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ColumnsIcon />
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
      </div>
      <div className="overflow-hidden rounded-md border">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToVerticalAxis]}
          onDragEnd={handleDragEnd}>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} colSpan={header.colSpan}>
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
                <SortableContext items={dataIds} strategy={verticalListSortingStrategy}>
                  {table.getRowModel().rows.map((row) => (
                    <DraggableRow key={row.id} row={row} />
                  ))}
                </SortableContext>
              ) : (
                <TableRow>
                  <TableCell colSpan={columns.length} className="h-24 text-center">
                    No results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </DndContext>
      </div>
      <div className="flex items-center justify-end space-x-2">
        <div className="text-muted-foreground flex-1 text-sm">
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

## `contents/components/data-table/5/index.tsx`

```tsx
"use client";

import * as React from "react";
import type { CSSProperties } from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Cell,
  type ColumnDef,
  type ColumnFiltersState,
  type Header,
  type SortingState,
  type VisibilityState
} from "@tanstack/react-table";
import {
  ChevronDown,
  ColumnsIcon,
  MoreHorizontal,
  SearchIcon,
  Trash2,
  Download,
  Copy,
  FileText,
  GripVertical,
  ArrowUpDown
} from "lucide-react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent
} from "@dnd-kit/core";
import { restrictToHorizontalAxis } from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  useSortable,
  horizontalListSortingStrategy
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";

const initialData: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com"
  },
  {
    id: "3u1reuv4",
    amount: 242,
    status: "success",
    email: "Abe45@example.com"
  },
  {
    id: "derv1ws0",
    amount: 837,
    status: "processing",
    email: "Monserrat44@example.com"
  },
  {
    id: "5kma53ae",
    amount: 874,
    status: "success",
    email: "Silas22@example.com"
  },
  {
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com"
  }
];

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

function DraggableHeader({ header }: { header: Header<Payment, unknown> }) {
  const isSelectColumn = header.column.id === "select";
  const isActionsColumn = header.column.id === "actions";
  const isNonDraggable = isSelectColumn || isActionsColumn;
  const { attributes, isDragging, listeners, setNodeRef, transform, transition } = useSortable({
    id: header.column.id,
    disabled: isNonDraggable
  });

  const style: CSSProperties = {
    opacity: isDragging ? 0.8 : 1,
    position: "relative",
    transform: CSS.Translate.toString(transform),
    transition,
    whiteSpace: "nowrap",
    width: header.column.getSize(),
    zIndex: isDragging ? 1 : 0
  };

  if (isNonDraggable) {
    return (
      <TableHead
        className="relative h-10 border-t"
        style={{ width: header.column.getSize() }}
        colSpan={header.colSpan}>
        <div className={isSelectColumn ? "flex items-center" : ""}>
          {header.isPlaceholder
            ? null
            : flexRender(header.column.columnDef.header, header.getContext())}
        </div>
      </TableHead>
    );
  }

  return (
    <TableHead
      ref={setNodeRef}
      className="relative h-10 border-t"
      style={style}
      colSpan={header.colSpan}>
      <div className="flex items-center justify-start gap-0.5">
        <Button
          size="icon"
          variant="ghost"
          className="h-7 w-7"
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder">
          <GripVertical className="h-3 w-3 opacity-60" aria-hidden="true" />
        </Button>
        {header.column.getCanSort() && (
          <Button
            size="icon"
            variant="ghost"
            className="group h-7 w-7"
            onClick={header.column.getToggleSortingHandler()}
            aria-label="Toggle sorting">
            <ArrowUpDown className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
          </Button>
        )}
        <span className="ms-1 grow truncate">
          {header.isPlaceholder
            ? null
            : flexRender(header.column.columnDef.header, header.getContext())}
        </span>
      </div>
    </TableHead>
  );
}

function DragAlongCell({ cell }: { cell: Cell<Payment, unknown> }) {
  const isSelectColumn = cell.column.id === "select";
  const isActionsColumn = cell.column.id === "actions";
  const isNonDraggable = isSelectColumn || isActionsColumn;
  const { isDragging, setNodeRef, transform, transition } = useSortable({
    id: cell.column.id,
    disabled: isNonDraggable
  });

  const style: CSSProperties = {
    opacity: isDragging ? 0.8 : 1,
    position: "relative",
    transform: CSS.Translate.toString(transform),
    transition,
    width: cell.column.getSize(),
    zIndex: isDragging ? 1 : 0
  };

  if (isNonDraggable) {
    return (
      <TableCell
        className={isSelectColumn ? "w-[50px]" : ""}
        style={{ width: cell.column.getSize() }}>
        <div className={isSelectColumn ? "flex items-center" : ""}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </div>
      </TableCell>
    );
  }

  return (
    <TableCell ref={setNodeRef} className="truncate" style={style}>
      {flexRender(cell.column.columnDef.cell, cell.getContext())}
    </TableCell>
  );
}

const baseColumns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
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
    size: 50,
    minSize: 50,
    maxSize: 50
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div>Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));

      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);

      return <div>{formatted}</div>;
    }
  },
  {
    id: "actions",
    enableHiding: false,
    header: () => <div className="text-end">Actions</div>,
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <div className="text-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(payment.id)}>
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
  }
];

export default function DataTableDemo() {
  const [data] = React.useState<Payment[]>(initialData);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [columnOrder, setColumnOrder] = React.useState<string[]>(() =>
    baseColumns
      .map((col) => (col.id || ("accessorKey" in col ? col.accessorKey : null)) as string)
      .filter((id) => id && id !== "select" && id !== "actions")
  );
  const sortableId = React.useId();

  const sensors = useSensors(
    useSensor(MouseSensor, {}),
    useSensor(TouchSensor, {}),
    useSensor(KeyboardSensor, {})
  );

  const columns = React.useMemo<ColumnDef<Payment>[]>(() => {
    const selectColumn = baseColumns.find((col) => col.id === "select");
    const actionsColumn = baseColumns.find((col) => col.id === "actions");
    const otherColumns = columnOrder
      .map((colId) =>
        baseColumns.find(
          (col) => col.id === colId || ("accessorKey" in col && col.accessorKey === colId)
        )
      )
      .filter((col): col is ColumnDef<Payment> => col !== undefined);
    const result: ColumnDef<Payment>[] = [];
    if (selectColumn) result.push(selectColumn);
    result.push(...otherColumns);
    if (actionsColumn) result.push(actionsColumn);
    return result;
  }, [columnOrder]);

  const fullColumnOrder = React.useMemo<string[]>(() => {
    return ["select", ...columnOrder, "actions"];
  }, [columnOrder]);

  const table = useReactTable({
    data,
    columns,
    columnResizeMode: "onChange",
    getRowId: (row) => row.id,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onColumnOrderChange: (updater) => {
      const newOrder = typeof updater === "function" ? updater(fullColumnOrder) : updater;
      const filteredOrder = newOrder.filter((id: string) => id !== "select" && id !== "actions");
      setColumnOrder(filteredOrder);
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      columnOrder: fullColumnOrder
    }
  });

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (
      active &&
      over &&
      active.id !== over.id &&
      active.id !== "select" &&
      active.id !== "actions" &&
      over.id !== "select" &&
      over.id !== "actions"
    ) {
      setColumnOrder((order) => {
        const oldIndex = order.indexOf(active.id as string);
        const newIndex = order.indexOf(over.id as string);
        return arrayMove(order, oldIndex, newIndex);
      });
    }
  }

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="flex items-center gap-2">
        <InputGroup>
          <InputGroupInput
            placeholder="Filter emails..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {table.getFilteredSelectedRowModel().rows.length} selected
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Copy />
                  Copy selected IDs
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText />
                  Copy as JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Download />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 />
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ColumnsIcon />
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
      </div>
      <div className="overflow-hidden rounded-md border">
        <DndContext
          id={sortableId}
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToHorizontalAxis]}
          onDragEnd={handleDragEnd}>
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id} className="bg-muted/50 [&>th]:border-t-0">
                  <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                    {headerGroup.headers.map((header) => (
                      <DraggableHeader key={header.id} header={header} />
                    ))}
                  </SortableContext>
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                    <SortableContext items={columnOrder} strategy={horizontalListSortingStrategy}>
                      {row.getVisibleCells().map((cell) => (
                        <DragAlongCell key={cell.id} cell={cell} />
                      ))}
                    </SortableContext>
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
        </DndContext>
      </div>
      <div className="flex items-center justify-end space-x-2">
        <div className="text-muted-foreground flex-1 text-sm">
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

## `contents/components/data-table/6/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type ColumnFiltersState,
  type SortingState,
  type VisibilityState
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronDown,
  ColumnsIcon,
  MoreHorizontal,
  SearchIcon,
  Trash2,
  Download,
  Copy,
  FileText,
  Edit
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { InputGroup, InputGroupInput, InputGroupAddon } from "@/components/ui/input-group";

const data: Payment[] = [
  {
    id: "m5gr84i9",
    amount: 316,
    status: "success",
    email: "ken99@example.com"
  },
  {
    id: "3u1reuv4",
    amount: 242,
    status: "success",
    email: "Abe45@example.com"
  },
  {
    id: "derv1ws0",
    amount: 837,
    status: "processing",
    email: "Monserrat44@example.com"
  },
  {
    id: "5kma53ae",
    amount: 874,
    status: "success",
    email: "Silas22@example.com"
  },
  {
    id: "bhqecj4p",
    amount: 721,
    status: "failed",
    email: "carmella@example.com"
  }
];

export type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
};

export const columns: ColumnDef<Payment>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")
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
    enableHiding: false
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <div className="capitalize">{row.getValue("status")}</div>
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
          Email
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>
  },
  {
    accessorKey: "amount",
    header: () => <div className="text-right">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));

      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
      }).format(amount);

      return <div className="text-right font-medium">{formatted}</div>;
    }
  },
  {
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const payment = row.original;

      return (
        <div className="flex items-center justify-end gap-2 text-end">
          <Button
            variant="ghost"
            className="h-8 w-8 p-0"
            onClick={() => {
              console.log("Edit payment:", payment.id);
            }}>
            <span className="sr-only">Edit</span>
            <Edit />
          </Button>
          <Button
            variant="ghost"
            className="text-destructive hover:text-destructive h-8 w-8 p-0"
            onClick={() => {
              console.log("Delete payment:", payment.id);
            }}>
            <span className="sr-only">Delete</span>
            <Trash2 />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => navigator.clipboard.writeText(payment.id)}>
                Copy payment ID
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View customer</DropdownMenuItem>
              <DropdownMenuItem>View payment details</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }
  }
];

export default function DataTableDemo() {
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

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="flex items-center gap-2">
        <InputGroup>
          <InputGroupInput
            placeholder="Filter emails..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) => table.getColumn("email")?.setFilterValue(event.target.value)}
          />
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
        </InputGroup>
        <div className="ml-auto flex items-center gap-2">
          {table.getFilteredSelectedRowModel().rows.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  Actions
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  {table.getFilteredSelectedRowModel().rows.length} selected
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Copy />
                  Copy selected IDs
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText />
                  Copy as JSON
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Download />
                  Export as CSV
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <Trash2 />
                  Delete selected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ColumnsIcon />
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
      </div>
      <div className="flex items-center justify-end space-x-2">
        <div className="text-muted-foreground flex-1 text-sm">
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

## `contents/blocks/dashboard-ui/modal-dialogs/16/index.tsx`

```tsx
"use client";

import * as React from "react";
import { ReceiptTextIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ReceiptUploadedDialog() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className="flex h-screen w-full items-center justify-center px-4">
      <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-8">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">Send my receipt</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md" showCloseButton={false}>
            <div className="flex flex-col items-center gap-4 py-4 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-muted">
                <ReceiptTextIcon className="size-6 text-green-600" />
              </span>

              <DialogHeader className="items-center gap-2">
                <DialogTitle className="text-lg">
                  Transfer Slip Uploaded
                </DialogTitle>
                <DialogDescription className="max-w-xs">
                  We have received your transfer slip! Course access will
                  unlock once our team confirms the payment!
                </DialogDescription>
              </DialogHeader>

              <Button
                className="mt-2 rounded-full px-8"
                onClick={() => setOpen(false)}
              >
                Great, Thanks!
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
```

## `contents/blocks/dashboard-ui/sign-in-forms/1/index.tsx`

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GithubIcon, TwitterIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

export default function LoginPage() {
  return (
    <section className="flex min-h-screen w-full items-center justify-center py-4 lg:py-20">
      <div className="w-full max-w-sm space-y-6">
        <h2 className="mt-6 font-bold text-3xl">Sign in to your account</h2>
        <form action="#" className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-1"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Checkbox id="rememberMe" />
              <label
                htmlFor="rememberMe"
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Remember me
              </label>
            </div>

            <Link href="#" className="text-sm hover:underline">
              Forgot your password?
            </Link>
          </div>

          <div>
            <Button type="submit" className="w-full">
              Signin
            </Button>
          </div>
        </form>

        <div className="space-y-6 lg:mt-10">
          <div className="w-full max-w-sm">
            <div className="relative flex items-center gap-2">
              <Separator className="flex-1" />
              <span className="text-muted-foreground shrink-0 text-sm">
                or continue with
              </span>
              <Separator className="flex-1" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Button variant="outline">
              <GithubIcon />
              <span className="sr-only">GitHub</span>
            </Button>
            <Button variant="outline">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                width="24"
                height="24"
              >
                <path d="M12 2a9.96 9.96 0 0 1 6.29 2.226a1 1 0 0 1 .04 1.52l-1.51 1.362a1 1 0 0 1 -1.265 .06a6 6 0 1 0 2.103 6.836l.001 -.004h-3.66a1 1 0 0 1 -.992 -.883l-.007 -.117v-2a1 1 0 0 1 1 -1h6.945a1 1 0 0 1 .994 .89c.04 .367 .061 .737 .061 1.11c0 5.523 -4.477 10 -10 10s-10 -4.477 -10 -10s4.477 -10 10 -10z"></path>
              </svg>
              <span className="sr-only">Google</span>
            </Button>
            <Button variant="outline">
              <TwitterIcon />
              <span className="sr-only">Twitter</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
```

## `contents/examples/cards/review/10/index.tsx`

```tsx
import { StarIcon } from "lucide-react";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center justify-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-5">
            <StarIcon className="size-5 fill-muted text-muted" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-5 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard() {
  return (
    <div className="flex items-center justify-center rounded-2xl bg-gradient-to-br from-violet-950 via-purple-900 to-violet-950 p-8 md:p-12">
      <div className="relative w-full max-w-sm pt-8">

        <div className="relative rounded-2xl bg-card px-7 pb-7 pt-12 text-center shadow-xl">
          <div className="absolute -top-8 left-1/2 z-10 -translate-x-1/2">
            <div className="rounded-full p-[3px] ring-2 ring-violet-400 bg-violet-950">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face"
                alt="Alex Reynolds"
                className="size-16 rounded-full object-cover"
              />
            </div>
          </div>

          <h3 className="text-xl font-extrabold uppercase tracking-wide">
            Alex Reynolds
          </h3>
          <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
            Senior Product Manager
          </p>

          <div className="mt-3">
            <Stars value={3.5} />
          </div>

          <div className="relative mt-4 px-6 py-2 text-left">
            <span className="absolute left-0 top-0 font-serif text-5xl leading-none text-violet-500">&ldquo;</span>
            <span className="absolute bottom-0 right-0 font-serif text-5xl leading-none text-violet-500">&rdquo;</span>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Switched to this product after years of trying different options
              and the difference was immediately noticeable. Setup took less than
              five minutes, the interface is intuitive, and the results have been
              consistently reliable. Customer support actually answered my
              questions without sending me to a FAQ page. Genuinely one of the
              better purchases I have made this year.
            </p>
          </div>

          <div className="absolute -bottom-3 left-10 size-6 rotate-45 bg-card" />
        </div>
      </div>
    </div>
  );
}
```

## `contents/examples/cards/review/11/index.tsx`

```tsx
"use client";

import * as React from "react";
import { StarIcon, ThumbsUpIcon, ThumbsDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-4">
            <StarIcon className="size-4 fill-muted text-muted" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-4 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard() {
  const [likes, setLikes] = React.useState(35);
  const [dislikes, setDislikes] = React.useState(2);
  const [vote, setVote] = React.useState<"like" | "dislike" | null>(null);

  function handleVote(type: "like" | "dislike") {
    if (vote === type) {
      setVote(null);
      type === "like" ? setLikes((n) => n - 1) : setDislikes((n) => n - 1);
    } else {
      if (vote === "like") setLikes((n) => n - 1);
      if (vote === "dislike") setDislikes((n) => n - 1);
      setVote(type);
      type === "like" ? setLikes((n) => n + 1) : setDislikes((n) => n + 1);
    }
  }

  return (
    <div className="w-full space-y-6 md:w-[520px]">
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face"
            alt="Ann D."
            className="size-10 rounded-full object-cover"
          />
          <div>
            <span className="text-sm font-semibold">Ann D.</span>
            <span className="ml-2 text-xs text-muted-foreground">2 days ago</span>
          </div>
        </div>

        <Stars value={3.5} />

        <div className="space-y-1">
          <p className="text-sm font-semibold">Great everyday sneakers</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            These shoes are incredibly comfortable right out of the box. I wore
            them on a full day of errands and my feet felt great the whole time.
            The material feels durable and the sole provides solid grip on both
            wet and dry surfaces. Really happy with this purchase.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0 text-xs text-muted-foreground hover:text-foreground">
            Reply
          </Button>
          <button
            onClick={() => handleVote("like")}
            className={cn(
              "flex items-center gap-1 text-xs transition-colors",
              vote === "like"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}>
            <ThumbsUpIcon
              className={cn("size-3.5", vote === "like" && "fill-foreground")}
            />
            {likes}
          </button>
          <button
            onClick={() => handleVote("dislike")}
            className={cn(
              "flex items-center gap-1 text-xs transition-colors",
              vote === "dislike"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}>
            <ThumbsDownIcon
              className={cn("size-3.5", vote === "dislike" && "fill-foreground")}
            />
            {dislikes}
          </button>
        </div>
      </div>

      <div className="ml-10 space-y-2 border-l-2 pl-5">
        <div className="flex items-center gap-2.5">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face"
            alt="Andrew G."
            className="size-9 rounded-full object-cover"
          />
          <div>
            <span className="text-sm font-semibold">Andrew G.</span>
            <span className="ml-2 text-xs text-muted-foreground">2 days ago</span>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Are these suitable for running or more casual use? I'm looking for
          something I can use on light jogs but also wear daily without looking
          too sporty.
        </p>
      </div>
    </div>
  );
}
```

## `contents/examples/cards/review/12/index.tsx`

```tsx
"use client";

import * as React from "react";
import { StarIcon, Share2Icon, ArrowUpIcon, ArrowDownIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-4">
            <StarIcon className="size-4 fill-muted text-muted" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-4 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

const advantages = [
  "Fast and reliable shipping",
  "Excellent build quality",
  "Great value for money",
];

const disadvantages = [
  "Limited color options",
  "Slightly bulky design",
  "No carrying case included",
];

export default function ReviewCard() {
  const [votes, setVotes] = React.useState(12);
  const [vote, setVote] = React.useState<"up" | "down" | null>(null);

  function handleVote(type: "up" | "down") {
    if (vote === type) {
      setVote(null);
      type === "up" ? setVotes((n) => n - 1) : setVotes((n) => n + 1);
    } else {
      if (vote === "up") setVotes((n) => n - 1);
      if (vote === "down") setVotes((n) => n + 1);
      setVote(type);
      type === "up" ? setVotes((n) => n + 1) : setVotes((n) => n - 1);
    }
  }

  return (
    <Card className="w-full shadow-none md:w-[380px]">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
              alt="Joe Hawkins"
              className="size-10 rounded-full object-cover"
            />
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-sm font-semibold">Joe Hawkins</span>
                <span className="text-sm text-muted-foreground">gave it</span>
                <Stars value={4.5} />
              </div>
              <p className="text-xs text-muted-foreground">Nov 15, 2023</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="icon"
            className="size-8 shrink-0 rounded-full text-primary">
            <Share2Icon className="size-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <p className="text-sm font-semibold">Price</p>
            <p className="text-sm font-medium text-primary">Competitive</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Build Quality</p>
            <p className="text-sm font-medium text-primary">Excellent</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold">Advantages</p>
            {advantages.map((item) => (
              <p key={item} className="text-xs text-muted-foreground">
                &bull; {item}
              </p>
            ))}
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold">Disadvantages</p>
            {disadvantages.map((item) => (
              <p key={item} className="text-xs text-muted-foreground">
                &bull; {item}
              </p>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-semibold">Comment</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Ordered these for a long-haul trip and they held up perfectly. Sound
            quality is impressive for the price point, and the noise cancellation
            works well in busy environments. Battery life exceeded expectations
            on back-to-back travel days.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 pt-1">
          <Button
            variant="secondary"
            size="icon"
            className={cn(
              "size-9 rounded-full",
              vote === "up" && "bg-primary/10 text-primary"
            )}
            onClick={() => handleVote("up")}>
            <ArrowUpIcon className="size-4" />
          </Button>
          <span className="min-w-6 text-center text-sm font-medium">{votes}</span>
          <Button
            variant="secondary"
            size="icon"
            className={cn(
              "size-9 rounded-full",
              vote === "down" && "bg-primary/10 text-primary"
            )}
            onClick={() => handleVote("down")}>
            <ArrowDownIcon className="size-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
```

## `contents/examples/cards/review/13/index.tsx`

```tsx
import { StarIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function ReviewCard() {
  return (
    <Card className="w-full shadow-none md:w-[680px]">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face"
              alt="Sabri S."
              className="size-11 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-semibold">Sabri S.</p>
              <p className="text-xs text-muted-foreground">CEO at Nexora Group</p>
              <p className="text-xs text-muted-foreground">Review on 12 Mar 2025</p>
            </div>
          </div>
          <Badge variant="outline" className="flex items-center gap-1.5 rounded-full px-3 py-1">
            <GoogleIcon />
            <span className="text-xs font-medium">Google Review</span>
          </Badge>
        </div>

        <Separator />

        <div className="flex items-end gap-6">
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
            The team managed our entire platform rebuild from discovery to
            launch. Their expertise spanned UX research, frontend engineering,
            and cloud infrastructure, all delivered under tight timelines without
            cutting corners on quality. The final product exceeded expectations
            and our users have noticed the difference. Communication throughout
            was clear and proactive. Among every vendor we have worked with,
            this team stands out as a true partner rather than just a supplier.
          </p>
          <Separator orientation="vertical" className="self-stretch" />
          <div className="shrink-0 text-right">
            <p className="text-3xl font-bold leading-none">5.0</p>
            <div className="mt-1.5 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="size-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

## `contents/examples/cards/review/4/index.tsx`

```tsx
import { StarIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-6">
            <StarIcon className="size-6 fill-muted text-muted" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-6 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard() {
  return (
    <Card className="w-full shadow-none md:w-[420px]">
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face"
            alt="Shasha Kamala"
            className="size-14 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">Shasha Kamala</p>
            <p className="text-sm text-muted-foreground">Verified Customer</p>
          </div>
        </div>

        <Stars value={3.5} />

        <p className="text-muted-foreground leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
          Scelerisque eleifend donec pretium vulputate.
        </p>
      </CardContent>
    </Card>
  );
}
```

## `contents/examples/cards/review/5/index.tsx`

```tsx
"use client";

import * as React from "react";
import { StarIcon, ReplyIcon, Share2Icon, ThumbsUpIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-5">
            <StarIcon className="size-5 fill-muted text-muted" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-5 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard() {
  const [likes, setLikes] = React.useState(20);
  const [liked, setLiked] = React.useState(false);

  function toggle() {
    setLiked((v) => !v);
    setLikes((n) => (liked ? n - 1 : n + 1));
  }

  return (
    <Card className="w-full shadow-none md:w-[600px]">
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face"
              alt="Guy Hawkins"
              className="size-11 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold">Guy Hawkins</p>
              <p className="text-sm text-muted-foreground">22 Oct, 2020</p>
            </div>
          </div>
          <Stars value={3.5} />
        </div>

        <p className="text-muted-foreground leading-relaxed">
          Customer reviews influence choices, providing insights on product
          quality, service, and satisfaction. Honest feedback guides decisions,
          shaping consumer experiences.
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
              <ReplyIcon className="size-4" />
              Reply
            </Button>
            <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground">
              <Share2Icon className="size-4" />
              Share
            </Button>
          </div>
          <button
            onClick={toggle}
            className={cn(
              "flex items-center gap-1.5 text-sm transition-colors",
              liked ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}>
            <span>{likes}</span>
            <ThumbsUpIcon className={cn("size-4", liked && "fill-foreground")} />
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
```

## `contents/examples/cards/review/6/index.tsx`

```tsx
"use client";

import * as React from "react";
import { StarIcon, MessageSquareIcon, SendIcon, HeartIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-5">
            <StarIcon className="size-5 fill-muted text-muted" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-5 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard() {
  const [liked, setLiked] = React.useState(false);

  return (
    <Card className="w-full shadow-none md:w-[700px]">
      <CardContent>
        <div className="flex gap-5">
          <div className="flex shrink-0 flex-col items-center gap-2">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face"
              alt="Towhidur Rahman"
              className="size-16 rounded-xl object-cover"
            />
            <div className="text-center">
              <p className="text-sm font-bold leading-tight">
                Towhidur
                <br />
                Rahman
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Total Spend: <span className="font-bold text-foreground">$200</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Total Review: <span className="font-bold text-foreground">14</span>
              </p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <Stars value={3} />
              <span className="text-sm text-muted-foreground">24-10-2022</span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              My first and only order on Etsy, and I'm beyond delighted! I
              requested a custom piece based on two stones I was called to invite
              together in this kind of creation. The fun and genuine joy I invite
              together in this kind of creation. The fun and genuine joy.
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full gap-1.5">
                  <MessageSquareIcon className="size-3.5" />
                  Public Comment
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full gap-1.5">
                  <SendIcon className="size-3.5" />
                  Direct Message
                </Button>
              </div>
              <button
                onClick={() => setLiked((v) => !v)}
                className="text-muted-foreground transition-colors hover:text-foreground">
                <HeartIcon
                  className={cn(
                    "size-5",
                    liked && "fill-red-500 text-red-500"
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

## `contents/examples/cards/review/7/index.tsx`

```tsx
"use client";

import * as React from "react";
import {
  StarIcon,
  ThumbsUpIcon,
  ThumbsDownIcon,
  MoreHorizontalIcon,
  CheckCircleIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const reviewImages = [
  "https://images.unsplash.com/photo-1545454675-3531b543be5d?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&h=200&fit=crop",
];

export default function ReviewCard() {
  const [helpful, setHelpful] = React.useState(1);
  const [unhelpful, setUnhelpful] = React.useState(3);
  const [vote, setVote] = React.useState<"helpful" | "unhelpful" | null>(null);

  function handleVote(type: "helpful" | "unhelpful") {
    if (vote === type) {
      setVote(null);
      type === "helpful" ? setHelpful((n) => n - 1) : setUnhelpful((n) => n - 1);
    } else {
      if (vote === "helpful") setHelpful((n) => n - 1);
      if (vote === "unhelpful") setUnhelpful((n) => n - 1);
      setVote(type);
      type === "helpful" ? setHelpful((n) => n + 1) : setUnhelpful((n) => n + 1);
    }
  }

  return (
    <Card className="w-full shadow-none md:w-[360px]">
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face"
              alt="Somalie"
              className="size-9 rounded-full object-cover"
            />
            <span className="text-sm font-medium">By Somalie</span>
          </div>
          <Button variant="ghost" size="icon" className="size-7 text-muted-foreground">
            <MoreHorizontalIcon className="size-4" />
          </Button>
        </div>

        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon
              key={i}
              className={cn(
                "size-4",
                i < 1 ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"
              )}
            />
          ))}
        </div>

        <div className="space-y-1.5">
          <p className="font-semibold">Best Audio Upgrade</p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            The soundbar with subwoofer has significantly upgraded my home
            theater system. The sound quality is incredible, and the setup was
            very straightforward. I love the wireless connectivity and the rich
            bass. Totally worth it.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>1 year ago</span>
          <span>•</span>
          <CheckCircleIcon className="size-3.5 text-emerald-500" />
          <span>Verified Purchase</span>
        </div>

        <div className="flex gap-2">
          {reviewImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Review photo ${i + 1}`}
              className="size-16 rounded-lg object-cover"
            />
          ))}
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleVote("helpful")}
              className={cn(
                "flex items-center gap-1.5 text-sm transition-colors",
                vote === "helpful"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}>
              <ThumbsUpIcon
                className={cn("size-4", vote === "helpful" && "fill-foreground")}
              />
              Helpful ({helpful})
            </button>
            <button
              onClick={() => handleVote("unhelpful")}
              className={cn(
                "flex items-center gap-1.5 text-sm transition-colors",
                vote === "unhelpful"
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}>
              <ThumbsDownIcon
                className={cn("size-4", vote === "unhelpful" && "fill-foreground")}
              />
              Unhelpful ({unhelpful})
            </button>
          </div>
          <button className="text-sm font-medium text-primary hover:underline">
            Report
          </button>
        </div>
      </CardContent>
    </Card>
  );
}
```

## `contents/examples/cards/review/8/index.tsx`

```tsx
import { StarIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.min(Math.max(value - i, 0), 1);
        return (
          <span key={i} className="relative inline-block size-5">
            <StarIcon className="size-5 fill-muted text-muted" />
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}>
              <StarIcon className="size-5 fill-amber-400 text-amber-400" />
            </span>
          </span>
        );
      })}
    </div>
  );
}

export default function ReviewCard() {
  return (
    <Card className="w-full shadow-none md:w-[360px]">
      <CardContent className="space-y-5">
        <div className="flex items-start justify-between">
          <span className="font-serif text-5xl leading-none text-muted-foreground/40 select-none">
            &ldquo;
          </span>
          <Stars value={4.5} />
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique. Duis cursus, mi quis viverra
          ornare. Suspendisse varius enim in eros elementum tristique."
        </p>

        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=80&h=80&fit=crop&crop=face"
            alt="Mamad Ahmadi"
            className="size-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold">Mamad Ahmadi</p>
            <p className="text-xs text-muted-foreground">Position, Company name</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```
