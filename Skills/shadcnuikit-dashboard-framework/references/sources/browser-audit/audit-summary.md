# ego-browser 实机渲染、布局几何与 Computed Styles 审计报告

- 测量环境：Chromium（ego-browser），桌面主视口 `1440×900`（`ecommerce` / `hospital-management` 另测 `1024×900` 响应式折叠）
- 实机采样页面总数：**18** 个

## 1. App Shell 与基础排版实测（以 `/dashboard/default` 为基准）

- **Sidebar 实测**：`{'x': 0, 'y': 0, 'w': 256, 'h': 1336}`
- **Header 实测**：`{'x': 257, 'y': 9, 'w': 1164, 'h': 48}`
- **Main 实测**：`{'x': 256, 'y': 8, 'w': 1166, 'h': 1320}`，padding=`0px`
- **Body**：bg=`rgba(0, 0, 0, 0)`，fontFamily=`Geist, "Geist Fallback"`
- **H1 排版**：`{'text': 'Dashboard', 'style': {'fontSize': '18px', 'fontWeight': '600', 'lineHeight': '28px'}}`

## 2. Light vs Dark CSS Custom Properties（实机 `:root` / `.dark` 读取）

| Token | Light (`:root`) | Dark (`.dark`) |
|---|---|---|
| `--background` | `lab(100% 0 0)` | `lab(2.75381% 0 0)` |
| `--foreground` | `lab(2.75381% 0 0)` | `—` |
| `--card` | `lab(100% 0 0)` | `lab(7.78201% -.0000149012 0)` |
| `--card-foreground` | `lab(2.75381% 0 0)` | `—` |
| `--popover` | `lab(100% 0 0)` | `—` |
| `--primary` | `lab(7.78201% -.0000149012 0)` | `lab(90.952% 0 -.0000119209)` |
| `--primary-foreground` | `lab(98.26% 0 0)` | `—` |
| `--secondary` | `lab(96.52% -.0000298023 .0000119209)` | `—` |
| `--muted` | `lab(96.52% -.0000298023 .0000119209)` | `lab(15.204% 0 -.00000596046)` |
| `--muted-foreground` | `lab(48.496% 0 0)` | `lab(66.128% -.0000298023 .0000119209)` |
| `--accent` | `lab(96.52% -.0000298023 .0000119209)` | `—` |
| `--destructive` | `lab(48.4493% 77.4328 61.5452)` | `—` |
| `--border` | `lab(90.952% 0 -.0000119209)` | `lab(100% 0 0/.1)` |
| `--input` | `lab(90.952% 0 -.0000119209)` | `—` |
| `--ring` | `lab(66.128% -.0000298023 .0000119209)` | `—` |
| `--radius` | `.625rem` | `—` |
| `--chart-1` | `lab(84.92% 0 -.0000119209)` | `lab(84.92% 0 -.0000119209)` |
| `--chart-2` | `lab(48.496% 0 0)` | `lab(48.496% 0 0)` |
| `--chart-3` | `lab(34.924% 0 0)` | `—` |
| `--chart-4` | `lab(27.036% 0 0)` | `—` |
| `--chart-5` | `lab(15.204% 0 -.00000596046)` | `—` |
| `--sidebar` | `lab(98.26% 0 0)` | `lab(7.78201% -.0000149012 0)` |
| `--sidebar-foreground` | `lab(2.75381% 0 0)` | `—` |
| `--sidebar-border` | `lab(90.952% 0 -.0000119209)` | `—` |

## 3. Round 1 代表页卡片几何与二维栅格还原（1440×900）

### `default` (https://shadcnuikit.com/dashboard/default)
- Cards: 7 | Charts: 3 | Tables: 1 | MainWidth: 1166px
- 首张卡片样式：radius=`14px`, padding=`16px 0px`, bg=`lab(100 0 0)`, border=`lab(90.952 0 -0.0000119209)`, shadow=`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`, gap=`12px`
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table | Title Style | KPI Style |
|---:|---|---|---|---|---|---|
| 0 | Team Members | — | (273,121) 367×244 | — | 14px/600 | — |
| 1 | Subscriptions | +4,850 | (656,121) 367×244 | Chart | 14px/600 | 24px/600/tabular-nums |
| 2 | Total Revenue | $15,231.89 | (1038,121) 367×244 | Chart | 14px/600 | 24px/600/tabular-nums |
| 3 | — | — | (273,381) 367×335 | — | — | — |
| 4 | Exercise Minutes | — | (656,381) 749×335 | Chart | 14px/600 | — |
| 5 | Latest Payments | — | (273,732) 749×578 | Table | 14px/600 | — |
| 6 | Payment Method | — | (1038,732) 367×578 | — | 14px/600 | — |

### `ecommerce` (https://shadcnuikit.com/dashboard/ecommerce)
- Cards: 11 | Charts: 6 | Tables: 2 | MainWidth: 1166px
- 首张卡片样式：radius=`14px`, padding=`16px 0px`, bg=`lab(100 0 0)`, border=`lab(90.952 0 -0.0000119209)`, shadow=`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`, gap=`12px`
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table | Title Style | KPI Style |
|---:|---|---|---|---|---|---|
| 0 | Revenue | $15,231.89 | (273,121) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 1 | MRR | $34.1K | (560,121) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 2 | Active Users | 500.1K | (847,121) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 3 | User Growth | 11.3% | (1134,121) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 4 | Total Revenue | — | (273,252) 558×329 | Chart | 14px/600 | — |
| 5 | Returning Rate | — | (847,252) 558×329 | Chart | 14px/600 | — |
| 6 | Sales by Location | — | (273,598) 367×438 | — | 14px/600 | — |
| 7 | Store Visits by Source | — | (656,598) 367×438 | Chart | 14px/600 | — |
| 8 | Customer Reviews | — | (1038,598) 367×438 | — | 14px/600 | — |
| 9 | Recent Orders | — | (273,1052) 654×646 | Table | 14px/600 | — |
| 10 | Best Selling Products | — | (943,1052) 462×646 | Table | 14px/600 | — |
- **1024×900 响应式实测**：sidebar={'x': 0, 'y': 0, 'w': 256, 'h': 3190}, mainW=750, 卡片宽分布=[350, 350, 350, 350, 716, 716, 350, 350]

### `crm` (https://shadcnuikit.com/dashboard/crm)
- Cards: 6 | Charts: 2 | Tables: 1 | MainWidth: 1166px
- 首张卡片样式：radius=`14px`, padding=`16px 0px 0px`, bg=`lab(100 0 0)`, border=`lab(90.952 0 -0.0000119209)`, shadow=`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`, gap=`12px`
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table | Title Style | KPI Style |
|---:|---|---|---|---|---|---|
| 0 | Performance Overview | 48% | (273,121) 1132×172 | — | 14px/600 | 24px/600/tabular-nums |
| 1 | Leads by Source | — | (273,309) 367×385 | Chart | 14px/600 | — |
| 2 | Tasks | — | (656,309) 367×385 | — | 14px/600 | — |
| 3 | Sales Pipeline | — | (1038,309) 367×385 | — | 14px/600 | — |
| 4 | Leads | — | (273,710) 749×605 | Table | 14px/600 | — |
| 5 | Top Sales Reps | — | (1038,710) 367×605 | — | 14px/600 | — |

### `finance` (https://shadcnuikit.com/dashboard/finance)
- Cards: 10 | Charts: 6 | Tables: 1 | MainWidth: 1166px
- 首张卡片样式：radius=`14px`, padding=`16px 0px`, bg=`lab(100 0 0)`, border=`lab(90.952 0 -0.0000119209)`, shadow=`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`, gap=`12px`
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table | Title Style | KPI Style |
|---:|---|---|---|---|---|---|
| 0 | My balance | $125,430 | (273,121) 271×163 | — | 14px/400 | 24px/600/tabular-nums |
| 1 | Net profit | $38,700 | (560,121) 271×163 | — | 14px/400 | 24px/600/tabular-nums |
| 2 | Expenses | $26,450 | (847,121) 271×163 | — | 14px/400 | 24px/600/tabular-nums |
| 3 | Pending invoices | $3,200 | (1134,121) 271×163 | Chart | 14px/400 | 24px/600/tabular-nums |
| 4 | Income Sources | $92,000 | (273,300) 367×445 | — | 14px/600 | 30px/600/tabular-nums |
| 5 | Monthly Expenses | $26,450 | (656,300) 367×445 | Chart | 14px/600 | 30px/600/tabular-nums |
| 6 | Spending Summary | — | (1038,300) 367×445 | Chart | 14px/600 | — |
| 7 | Transactions | — | (273,761) 673×529 | Table | 14px/600 | — |
| 8 | Saving Goal | $1,052.98 | (962,761) 443×148 | — | 14px/600 | 30px/600/tabular-nums |
| 9 | My Wallet | $5,325.57 | (962,925) 443×365 | — | 14px/600 | 24px/600/tabular-nums |

### `project-management` (https://shadcnuikit.com/dashboard/project-management)
- Cards: 10 | Charts: 12 | Tables: 1 | MainWidth: 1166px
- 首张卡片样式：radius=`14px`, padding=`16px 0px`, bg=`lab(100 0 0)`, border=`lab(90.952 0 -0.0000119209)`, shadow=`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`, gap=`12px`
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table | Title Style | KPI Style |
|---:|---|---|---|---|---|---|
| 0 | Total Revenue | $45,231.89 | (273,177) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 1 | Active Projects | 1,423 | (560,177) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 2 | New Leads | 3,500 | (847,177) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 3 | Time Spent | 168h 40m | (1134,177) 271×115 | — | 14px/400 | 24px/600/tabular-nums |
| 4 | Projects Overview | — | (273,308) 749×274 | Chart | 14px/600 | — |
| 5 | Team | 357 | (1038,308) 367×274 | — | 14px/600 | 24px/600/tabular-nums |
| 6 | Reminders | — | (273,599) 1132×415 | — | 14px/600 | — |
| 7 | Achievement by Year | 57projects | (273,1030) 558×401 | Chart | 14px/600 | 24px/600/tabular-nums |
| 8 | Project Efficiency | — | (847,1030) 558×401 | Chart | 14px/600 | — |
| 9 | Recent Projects | — | (273,1447) 1132×495 | Table | 14px/600 | — |

### `hospital-management` (https://shadcnuikit.com/dashboard/hospital-management)
- Cards: 8 | Charts: 4 | Tables: 2 | MainWidth: 1166px
- 首张卡片样式：radius=`14px`, padding=`0px`, bg=`lab(100 0 0)`, border=`lab(90.952 0 -0.0000119209)`, shadow=`rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.145 -0.00000143796 0.00000340492 / 0.1) 0px 0px 0px 1px, rgba(0, 0, 0, 0) 0px 0px 0px 0px`, gap=`12px`
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table | Title Style | KPI Style |
|---:|---|---|---|---|---|---|
| 0 | — | 2,350 | (273,177) 1132×112 | — | — | 24px/600/tabular-nums |
| 1 | Patient Visits by Gender | — | (273,305) 640×458 | Chart | 14px/600 | — |
| 2 | Patients by Department | — | (929,305) 476×458 | Chart | 14px/600 | — |
| 3 | — | — | (273,779) 367×495 | Table | — | — |
| 4 | Notes | — | (656,779) 367×495 | — | 14px/600 | — |
| 5 | Top Treatment | 3,278 | (1038,779) 367×495 | — | 14px/600 | 30px/600/tabular-nums |
| 6 | Upcoming Appointments | — | (273,1291) 640×486 | Table | 14px/600 | — |
| 7 | Patients with Last Procedure | — | (929,1291) 476×486 | — | 14px/600 | — |
- **1024×900 响应式实测**：sidebar={'x': 0, 'y': 0, 'w': 256, 'h': 2332}, mainW=750, 卡片宽分布=[716, 402, 298, 350, 350, 350, 402, 298]

## 4. Round 2 扩展页 & 客户端水合补采实测（1440×900）

### `ai-analytics` (https://shadcnuikit.com/dashboard/ai-analytics)
- H1: `AI Analytics` | Cards: 12 | Charts: 10 | Tables: 1 | FlowCanvas: False
- Tabs: Last 24 hours, Last 7 days, Last 30 days, Tokens, Cost, All, 7d, 1m, 6m, 1y, All, 7d, 1m, 6m, 1y
- Table Headers: User, Role, Requests, Tokens used, Estimated cost, Change, Actions
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | Volume | 2,450,230 | (273,161) 271×141 | — |
| 1 | Activity | 14,302 | (560,161) 271×141 | — |
| 2 | Cost | $245.80 | (847,161) 271×141 | — |
| 3 | Efficiency | 68.4% | (1134,161) 271×141 | — |
| 4 | Daily token consumption | — | (273,318) 1132×401 | Chart |
| 5 | Additional Tokens | — | (273,736) 367×302 | Chart |
| 6 | Usage by Model | — | (656,736) 367×302 | Chart |
| 7 | Requests | — | (1038,736) 367×302 | — |
| 8 | Cost Breakdown | — | (273,1054) 367×546 | Chart |
| 9 | Token Usage | 339,170 | (656,1054) 367×546 | Chart |
| 10 | Model usage comparison | — | (1038,1054) 367×546 | — |
| 11 | Member usage | — | (273,1616) 1132×386 | Table |

### `workflow-automation` (https://shadcnuikit.com/dashboard/workflow-automation)
- H1: `Order processing` | Cards: 0 | Charts: 0 | Tables: 0 | FlowCanvas: True
- Headings: ['H2:Steps', 'H1:Order processing', 'H2:Add step']
- VisibleTextSample: `Shadcn Outlet Download Toggle theme Steps Click or drag onto the canvas. Favorites 2 ChatGPT Analyze and generate output Slack Send message Triggers 6 S Stripe Payment succeeded S Stripe Checkout completed Webhook Receive incoming webhook Schedule Run on a schedule Form New form submission Email New email received Actions 6 Google Sheets Add row ChatGPT Analyze and generate output Email Send email Slack Send message HS HubSpot Create or update co`

### `sales` (https://shadcnuikit.com/dashboard/sales)
- H1: `Sales Dashboard` | Cards: 9 | Charts: 4 | Tables: 1 | FlowCanvas: False
- Tabs: Daily, Weekly, Monthly
- Table Headers: ID, Customer Name, Qty Items, Amount, Payment Method, Status
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | Revenue Chart | — | (273,121) 558×293 | Chart |
| 1 | Total Balance | $103,045 | (847,121) 271×139 | — |
| 2 | Total Income | $78,000 | (1134,121) 271×139 | — |
| 3 | Total Expense | $15,010 | (847,276) 271×139 | — |
| 4 | Total Sales Tax | $9,090 | (1134,276) 271×139 | — |
| 5 | Customer Orders | 45,637 | (273,430) 367×369 | Chart |
| 6 | Sales by Countries | — | (656,430) 749×369 | — |
| 7 | Best Selling Product | — | (273,816) 367×620 | — |
| 8 | Track Order Status | 43 | (656,816) 749×620 | Table |

### `logistics` (https://shadcnuikit.com/dashboard/logistics)
- H1: `Logistics` | Cards: 8 | Charts: 2 | Tables: 1 | FlowCanvas: False
- Tabs: 7d, 14d
- Table Headers: Shipment, Route, Vehicle, Next stop, Progress, Status
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | — | 7 | (273,137) 1132×104 | — |
| 1 | Live fleet | — | (273,257) 756×680 | — |
| 2 | Operations | — | (1045,257) 360×187 | — |
| 3 | Alerts | — | (1045,460) 360×477 | — |
| 4 | Deliveries | — | (273,953) 367×287 | Chart |
| 5 | On-time by zone | — | (656,953) 367×287 | — |
| 6 | Fleet status | — | (1038,953) 367×287 | — |
| 7 | Active shipments | — | (273,1257) 1132×501 | Table |

### `crypto` (https://shadcnuikit.com/dashboard/crypto)
- H1: `Crypto Dashboard` | Cards: 5 | Charts: 4 | Tables: 0 | FlowCanvas: False
- Tabs: Buy, Sell, 1M, 2M, 6M, Max
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | Overview | $46,200 | (273,121) 367×378 | Chart |
| 1 | Digital Wallets | — | (656,121) 367×378 | — |
| 2 | $46,200 | $46,200 | (1038,121) 367×378 | — |
| 3 | Recent Activities | — | (273,515) 367×459 | — |
| 4 | Portfolio Value | $46,200 | (656,515) 749×459 | Chart |

### `real-estate` (https://shadcnuikit.com/dashboard/real-estate)
- H1: `Real Estate Dashboard` | Cards: 13 | Charts: 2 | Tables: 2 | FlowCanvas: False
- Tabs: W, M, Y, All, Assigned, My Schedule
- Table Headers: Property, Type, Cost, Active Leads, Views, Status, Su, Mo, Tu, We, Th, Fr, Sa
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | Active Leads | 120 | (273,121) 271×115 | — |
| 1 | Total Revenue | $96.7M | (560,121) 271×115 | — |
| 2 | Active Listing | 23 | (847,121) 271×115 | — |
| 3 | Total Closed | 42 | (1134,121) 271×115 | — |
| 4 | Performance | — | (273,252) 558×371 | Chart |
| 5 | The Somerset | — | (847,252) 558×225 | — |
| 6 | Deals | — | (847,493) 558×130 | — |
| 7 | Reminders | — | (273,639) 558×381 | — |
| 8 | Leads | — | (273,1036) 271×290 | — |
| 9 | Sales Analytics | — | (560,1036) 558×290 | Chart |
| 10 | Property Overview | 1,232 | (1134,1036) 271×290 | — |
| 11 | Active Listings | — | (273,1342) 845×591 | Table |
| 12 | — | — | (1134,1342) 271×591 | Table |

### `real-estate-filter` (https://shadcnuikit.com/dashboard/real-estate/filter)
- H1: `Properties` | Cards: 10 | Charts: 0 | Tables: 0 | FlowCanvas: False
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | Filter | — | (273,73) 320×736 | — |
| 1 | The Somerset | — | (609,121) 255×291 | — |
| 2 | Old Trafford Homes | — | (880,121) 255×291 | — |
| 3 | Maple Ridge Residence | — | (1150,121) 255×291 | — |
| 4 | Bougenville House | — | (609,428) 255×291 | — |
| 5 | Sunset Villa Bali | — | (880,428) 255×291 | — |
| 6 | Medical Center Plaza | — | (1150,428) 255×291 | — |
| 7 | Modern Office Tower | — | (609,735) 255×291 | — |
| 8 | Cozy Apartment Surabaya | — | (880,735) 255×291 | — |
| 9 | Shophouse Heritage | — | (1150,735) 255×291 | — |

### `real-estate-list` (https://shadcnuikit.com/dashboard/real-estate/list)
- H1: `Properties` | Cards: 1 | Charts: 0 | Tables: 1 | FlowCanvas: False
- Table Headers: Property name, Status, Price, Sqft, Complaints
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | — | — | (273,121) 1132×962 | Table |

### `hotel-bookings` (https://shadcnuikit.com/dashboard/hotel/bookings)
- H1: `Bookings` | Cards: 0 | Charts: 0 | Tables: 0 | FlowCanvas: False
- Headings: ['H1:Bookings']
- VisibleTextSample: `Shadcn Outlet Download Toggle theme Bookings Tue, Dec 8 Booking Room Time 07:00 AM 08:00 AM 09:00 AM 10:00 AM 11:00 AM 12:00 AM 13:00 AM Room 1 ID1928309 Renata 07:00 PM - 08:00 PM Add ID1928312 Renata 09:00 PM - 10:00 PM Add ID1928314 Jauhari 11:00 PM - 12:00 PM Add Add Room 2 ID1928310 Marcel 07:00 PM - 08:00 PM Add ID1928313 Dr. Yosep 09:00 PM - 10:00 PM Add ID1928315 Anita 11:00 PM - 12:00 PM Add Add Room 3 ID1928311 Damar 07:00 PM - 10:00 PM`

### `payment-transactions` (https://shadcnuikit.com/dashboard/payment/transactions)
- H1: `Transactions` | Cards: 1 | Charts: 0 | Tables: 1 | FlowCanvas: False
- Tabs: Latest, Upcoming
- Table Headers: Transaction, Status, Amount, Date
| # | Title | KPI Sample | Rect (x,y,w×h) | Chart/Table |
|---:|---|---|---|---|
| 0 | — | — | (273,169) 1142×679 | Table |

### `widgets-analytics` (https://shadcnuikit.com/dashboard/widgets/analytics)
- H1: `Widgets` | Cards: 0 | Charts: 0 | Tables: 0 | FlowCanvas: False
- Tabs: Fitness, E-commerce, Analytics
- Headings: ['H1:Widgets']
- VisibleTextSample: `Shadcn Outlet Download Toggle theme Widgets Ready-made cards you can drop into any dashboard. Fitness E-commerce Analytics Coming soon...`

### `widgets-ecommerce` (https://shadcnuikit.com/dashboard/widgets/ecommerce)
- H1: `Widgets` | Cards: 0 | Charts: 0 | Tables: 0 | FlowCanvas: False
- Tabs: Fitness, E-commerce, Analytics
- Headings: ['H1:Widgets']
- VisibleTextSample: `Shadcn Outlet Download Toggle theme Widgets Ready-made cards you can drop into any dashboard. Fitness E-commerce Analytics Coming soon...`

## 5. 壳层交互实测（Header / Sidebar / Command Palette / Tabs）

- `Ctrl+K` Command Palette：`{'open': True, 'text': 'SearchDashboardsClassic DashboardE-commercePayment DashboardHotel DashboardProject ManagementReal EstateSalesHRCRMWebsite AnalyticsAI AnalyticsFile ManagerCryptoAcademy/SchoolHospital ManagementFinance DashboardLogisticsAffiliateAppsKanbanNotesChatsSocial MediaWorkflow AutomationMailTodo List AppTas'}`
- Sidebar 分组标签：`['Dashboards', 'Apps', 'AI Apps', 'Pages', 'Others']`
- Sidebar 链接总数：`39`
- Header 控件按钮：`[{'i': 0, 'tag': 'BUTTON', 'text': '', 'aria': '', 'classes': 'group/button inline-flex shrink-0 items-center justify-center rounded-lg border '}, {'i': 1, 'tag': 'BUTTON', 'text': 'Shadcn Outlet', 'aria': '', 'classes': 'group/button inline-flex shrink-0 items-center justify-center border border-tran'}, {'i': 2, 'tag': 'A', 'text': 'Download', 'aria': '', 'classes': 'group/button inline-flex shrink-0 items-center justify-center border border-tran'}, {'i': 3, 'tag': 'BUTTON', 'text': '', 'aria': '', 'classes': 'group/button inline-flex shrink-0 items-center justify-center border border-tran'}, {'i': 4, 'tag': 'BUTTON', 'text': 'Toggle theme', 'aria': '', 'classes': 'group/button inline-flex shrink-0 items-center justify-center border border-tran'}, {'i': 5, 'tag': 'BUTTON', 'text': '', 'aria': '', 'classes': 'group/button inline-flex shrink-0 items-center justify-center border border-tran'}]`
- `ai-analytics` 初始 Tabs：`[{'text': 'Last 24 hours', 'state': 'active'}, {'text': 'Last 7 days', 'state': 'inactive'}, {'text': 'Last 30 days', 'state': 'inactive'}, {'text': 'Tokens', 'state': 'active'}, {'text': 'Cost', 'state': 'inactive'}, {'text': 'All', 'state': 'inactive'}]`

## 6. 重点实机发现备忘
- `widgets/analytics` 与 `widgets/ecommerce` 在线上实时访问仍显示 `Coming soon...` 占位文案，而非完整卡片集（仅 `widgets/fitness` 有 11 张真实渲染卡片）。
- `hotel/bookings` 实机渲染出房间×时段排期矩阵（无 `[data-slot='card']` 外壳），时间刻度存在 `13:00 AM`（与 `07:00 PM - 08:00 PM` 混用）的一手 Demo 瑕疵。
- `workflow-automation` 彻底放弃了 KPI Card + Chart + Table 布局，改为流程画布+左右步骤面板（0 Cards / 0 Charts / 0 Tables）。