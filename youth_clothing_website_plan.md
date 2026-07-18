# 📋 Youth Clothing Brand Website — Build Plan (PostgreSQL Edition)

A comprehensive plan for building a modern, youthful clothing brand website with a black & gold identity, dark/light mode toggle, WhatsApp-only ordering, and PostgreSQL as the database.

---

## 1. Brand Identity & Visual System

### Color Palette

| Role | Dark Mode | Light Mode |
|------|-----------|------------|
| Primary Background | `#0A0A0A` (Deep Black) | `#F5F0E8` (Warm Cream) |
| Secondary Background | `#141414` (Soft Black) | `#FFFFFF` (Pure White) |
| Primary Accent | `#D4AF37` (Classic Gold) | `#B8860B` (Dark Goldenrod) |
| Secondary Accent | `#FFD700` (Bright Gold for hover) | `#DAA520` (Goldenrod for hover) |
| Text Primary | `#FFFFFF` | `#1A1A1A` |
| Text Secondary | `#A0A0A0` | `#6B6B6B` |
| Border/Divider | `#2A2A2A` | `#E0E0E0` |
| Success | `#00C853` | `#00C853` |
| Error | `#FF1744` | `#FF1744` |

### Typography

| Purpose | Font | Weight | Size |
|---------|------|--------|------|
| Brand Logo | **Montserrat** or **Bebas Neue** | 700 | 28–36px |
| Headings (H1) | **Inter** | 800 | 48–64px |
| Headings (H2) | **Inter** | 700 | 32–40px |
| Body Text | **Inter** | 400 | 16px, line-height 1.6 |
| Buttons | **Inter** | 600 | 14px uppercase, letter-spacing 1.5px |
| Prices | **Space Grotesk** | 700 | 20–24px |
| Captions/Tags | **Inter** | 500 | 12px uppercase |

### Visual Style Principles

- **Minimalist but bold**: Lots of negative space, single focal points
- **Gold as accent only**: Never large gold backgrounds — thin lines, icons, hover states, badges
- **High contrast**: Black/white photography with gold overlays
- **Micro-interactions**: Subtle glow on hover, smooth transitions (300ms ease)
- **Youthful edge**: Slight tilt on cards, asymmetric grids, bold product photography

---

## 2. Site Architecture & Page Structure

```
/
├── Home (/)
│   ├── Hero Section
│   ├── Trending Now (3–4 featured items)
│   ├── New Arrivals carousel
│   ├── Categories Grid
│   └── Instagram/Social Proof
│
├── Shop (/shop)
│   ├── Filter Sidebar (Size, Color, Price, Category)
│   ├── Product Grid (lazy-loaded)
│   └── Sort Dropdown
│
├── Product Detail (/product/:slug)
│   ├── Image Gallery (zoom + swipe)
│   ├── Product Info
│   ├── Size Guide
│   └── WhatsApp Order CTA
│
├── Categories (/category/:slug)
│   └── Filtered product listings
│
├── About (/about)
│   ├── Brand Story
│   ├── Values
│   └── Team/Founder
│
├── Size Guide (/size-guide)
│   └── Interactive measurement charts
│
├── FAQ (/faq)
│   └── Accordion-style Q&A
│
├── Contact (/contact)
│   ├── WhatsApp direct link
│   ├── Email
│   └── Social links
│
└── Order Confirmation (/order-confirmation)
    └── Thank you + order summary
```

---

## 3. Core Features & Functionality

### A. Theme Toggle (Dark/Light Mode)

- **Placement**: Top-right corner, sticky navbar
- **Icon**: Sun/Moon toggle with smooth CSS transition
- **Persistence**: `localStorage` saves user preference
- **System detection**: Respect `prefers-color-scheme` on first visit
- **Transition**: 400ms CSS transition on all color properties

### B. Product Catalog System

- **No cart or checkout** — browsing only
- Each product has:
  - Name, price, 3–5 images, description, material, care instructions
  - Size selector (S, M, L, XL) — **required before WhatsApp CTA**
  - Color swatches (if applicable)
  - "Order on WhatsApp" button (prominent, gold, sticky on mobile)

### C. WhatsApp Order Flow

**Step 1 — Product Page:**
- User selects size & color
- Clicks **"Order on WhatsApp"**
- Pre-filled message auto-generated:

```
Hello! I'd like to order:

Product: [Product Name]
Size: [Selected Size]
Color: [Selected Color]
Price: [Price]
Product Link: [URL]

Please confirm availability. Thank you!
```

- Opens WhatsApp Web/App with message ready to send to **+20 10 35269808**

**Step 2 — Admin Dashboard:**
- View all incoming WhatsApp orders
- Mark orders as: **Pending → Confirmed → Shipped → Delivered**
- Track inventory levels
- Generate daily/weekly sales reports

**Step 3 — Customer Confirmation:**
- Auto-reply via WhatsApp Business API:

> "✅ Order received! We'll confirm availability within 2 hours. Your order ID: #ORD-00123"

---

## 4. Transaction Security & Guarantee System

### A. Order ID System

- Every WhatsApp inquiry gets an **auto-generated Order ID** (e.g., `ORD-240718-001`)
- Sent immediately to customer via WhatsApp
- Used to track the entire order lifecycle

### B. Digital Receipt Protocol

- After order confirmation, send a **digital receipt** via WhatsApp containing:
  - Order ID
  - Item details + images
  - Price breakdown
  - Estimated delivery date
  - Business registration number

### C. Trust Badges (Display on Site)

- "Cash on Delivery Available"
- "14-Day Return Policy"
- "Verified Business"
- "Secure Ordering via WhatsApp"

### D. Return & Refund Policy

- 14-day return window from delivery
- Unworn, tags attached
- Contact via WhatsApp → arrange pickup → refund via bank transfer/Vodafone Cash

### E. Social Proof

- Customer review section (curated from WhatsApp feedback)
- Instagram feed embed
- "X people ordered this today" counter

---

## 5. Tech Stack (PostgreSQL Integrated)

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend** | Next.js 14 (App Router) + TypeScript | SEO-friendly, fast, modern |
| **Styling** | Tailwind CSS + shadcn/ui | Rapid UI, dark/light mode easy |
| **State Management** | Zustand | Lightweight, simple |
| **Database** | **PostgreSQL 15+** | Relational data integrity, complex queries, JSON support |
| **ORM** | **Prisma** | Type-safe database access, migrations, schema management |
| **Hosting (DB)** | **Supabase** or **Railway** or **Neon** | Managed PostgreSQL with connection pooling |
| **Hosting (App)** | Vercel | Free tier, global CDN, perfect for Next.js |
| **Images** | Cloudinary or Vercel Blob | Optimized delivery, transformations |
| **Analytics** | Vercel Analytics + Google Analytics | Track behavior |
| **WhatsApp** | WhatsApp Business API (Meta) or wa.me links | Auto-replies and order management |
| **Admin Panel** | Next.js + Prisma + PostgreSQL | Full control, scalable |

---

## 6. PostgreSQL Database Schema

### 6.1 Core Tables

```sql
-- Users table (for admin accounts)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'admin',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    image_url TEXT,
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products table
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    price DECIMAL(10, 2) NOT NULL,
    compare_at_price DECIMAL(10, 2),
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    sku VARCHAR(100) UNIQUE,
    material VARCHAR(255),
    care_instructions TEXT,
    is_featured BOOLEAN DEFAULT false,
    is_new_arrival BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    weight_kg DECIMAL(8, 3),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Product images table
CREATE TABLE product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text VARCHAR(255),
    sort_order INTEGER DEFAULT 0,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Product sizes table
CREATE TABLE product_sizes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    size VARCHAR(50) NOT NULL,
    stock_quantity INTEGER DEFAULT 0,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(product_id, size)
);

-- Product colors table
CREATE TABLE product_colors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    color_name VARCHAR(100) NOT NULL,
    hex_code VARCHAR(7),
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(product_id, color_name)
);

-- Orders table (manual entry from WhatsApp)
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    customer_email VARCHAR(255),
    customer_address TEXT,
    status VARCHAR(50) DEFAULT 'pending',
    total_amount DECIMAL(10, 2) NOT NULL,
    shipping_cost DECIMAL(10, 2) DEFAULT 0,
    payment_method VARCHAR(50) DEFAULT 'cash_on_delivery',
    notes TEXT,
    whatsapp_chat_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    confirmed_at TIMESTAMP WITH TIME ZONE,
    shipped_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE
);

-- Order items table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    product_name VARCHAR(255) NOT NULL,
    product_image TEXT,
    size VARCHAR(50) NOT NULL,
    color VARCHAR(100),
    quantity INTEGER DEFAULT 1,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Order status history (audit trail)
CREATE TABLE order_status_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL,
    notes TEXT,
    changed_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customer reviews (curated from WhatsApp feedback)
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    customer_name VARCHAR(255),
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    is_approved BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Site settings (for theme, contact info, etc.)
CREATE TABLE site_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key VARCHAR(255) UNIQUE NOT NULL,
    value TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Activity log (for admin actions)
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(100),
    entity_id UUID,
    details JSONB,
    ip_address INET,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 6.2 Indexes for Performance

```sql
-- Speed up product lookups
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_featured ON products(is_featured) WHERE is_featured = true;
CREATE INDEX idx_products_new_arrival ON products(is_new_arrival) WHERE is_new_arrival = true;
CREATE INDEX idx_products_active ON products(is_active) WHERE is_active = true;

-- Speed up order queries
CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_orders_phone ON orders(customer_phone);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created ON orders(created_at);

-- Speed up product image lookups
CREATE INDEX idx_product_images_product ON product_images(product_id);

-- Speed up order item lookups
CREATE INDEX idx_order_items_order ON order_items(order_id);

-- Full-text search on products
CREATE INDEX idx_products_search ON products USING gin(to_tsvector('english', name || ' ' || COALESCE(description, '')));
```

### 6.3 Prisma Schema

```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String    @map("password_hash")
  fullName      String?   @map("full_name")
  role          String    @default("admin")
  isActive      Boolean   @default(true) @map("is_active")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")

  activityLogs  ActivityLog[]
  orderChanges  OrderStatusHistory[]

  @@map("users")
}

model Category {
  id          String    @id @default(uuid())
  name        String
  slug        String    @unique
  description String?
  imageUrl    String?   @map("image_url")
  sortOrder   Int       @default(0) @map("sort_order")
  isActive    Boolean   @default(true) @map("is_active")
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")

  products    Product[]

  @@map("categories")
}

model Product {
  id                String    @id @default(uuid())
  name              String
  slug              String    @unique
  description       String?
  shortDescription  String?   @map("short_description")
  price             Decimal   @db.Decimal(10, 2)
  compareAtPrice    Decimal?  @map("compare_at_price") @db.Decimal(10, 2)
  categoryId        String?   @map("category_id")
  sku               String?   @unique
  material          String?
  careInstructions  String?   @map("care_instructions")
  isFeatured        Boolean   @default(false) @map("is_featured")
  isNewArrival      Boolean   @default(false) @map("is_new_arrival")
  isActive          Boolean   @default(true) @map("is_active")
  weightKg          Decimal?  @map("weight_kg") @db.Decimal(8, 3)
  createdAt         DateTime  @default(now()) @map("created_at")
  updatedAt         DateTime  @updatedAt @map("updated_at")

  category      Category?       @relation(fields: [categoryId], references: [id])
  images        ProductImage[]
  sizes         ProductSize[]
  colors        ProductColor[]
  orderItems    OrderItem[]
  reviews       Review[]

  @@index([categoryId])
  @@index([slug])
  @@map("products")
}

model ProductImage {
  id          String    @id @default(uuid())
  productId   String    @map("product_id")
  imageUrl    String    @map("image_url")
  altText     String?   @map("alt_text")
  sortOrder   Int       @default(0) @map("sort_order")
  isPrimary   Boolean   @default(false) @map("is_primary")
  createdAt   DateTime  @default(now()) @map("created_at")

  product     Product   @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@index([productId])
  @@map("product_images")
}

model ProductSize {
  id              String    @id @default(uuid())
  productId       String    @map("product_id")
  size            String
  stockQuantity   Int       @default(0) @map("stock_quantity")
  isAvailable     Boolean   @default(true) @map("is_available")
  createdAt       DateTime  @default(now()) @map("created_at")

  product         Product   @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([productId, size])
  @@map("product_sizes")
}

model ProductColor {
  id          String    @id @default(uuid())
  productId   String    @map("product_id")
  colorName   String    @map("color_name")
  hexCode     String?   @map("hex_code")
  imageUrl    String?   @map("image_url")
  createdAt   DateTime  @default(now()) @map("created_at")

  product     Product   @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@unique([productId, colorName])
  @@map("product_colors")
}

model Order {
  id                String    @id @default(uuid())
  orderNumber       String    @unique @map("order_number")
  customerName      String    @map("customer_name")
  customerPhone     String    @map("customer_phone")
  customerEmail     String?   @map("customer_email")
  customerAddress   String?   @map("customer_address")
  status            String    @default("pending")
  totalAmount       Decimal   @map("total_amount") @db.Decimal(10, 2)
  shippingCost      Decimal   @default(0) @map("shipping_cost") @db.Decimal(10, 2)
  paymentMethod     String    @default("cash_on_delivery") @map("payment_method")
  notes             String?
  whatsappChatUrl   String?   @map("whatsapp_chat_url")
  createdAt         DateTime  @default(now()) @map("created_at")
  updatedAt         DateTime  @updatedAt @map("updated_at")
  confirmedAt       DateTime? @map("confirmed_at")
  shippedAt         DateTime? @map("shipped_at")
  deliveredAt       DateTime? @map("delivered_at")

  items             OrderItem[]
  statusHistory     OrderStatusHistory[]

  @@index([orderNumber])
  @@index([customerPhone])
  @@index([status])
  @@map("orders")
}

model OrderItem {
  id            String    @id @default(uuid())
  orderId       String    @map("order_id")
  productId     String?   @map("product_id")
  productName   String    @map("product_name")
  productImage  String?   @map("product_image")
  size          String
  color         String?
  quantity      Int       @default(1)
  unitPrice     Decimal   @map("unit_price") @db.Decimal(10, 2)
  totalPrice    Decimal   @map("total_price") @db.Decimal(10, 2)
  createdAt     DateTime  @default(now()) @map("created_at")

  order         Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product       Product?  @relation(fields: [productId], references: [id])

  @@index([orderId])
  @@map("order_items")
}

model OrderStatusHistory {
  id          String    @id @default(uuid())
  orderId     String    @map("order_id")
  status      String
  notes       String?
  changedBy   String?   @map("changed_by")
  createdAt   DateTime  @default(now()) @map("created_at")

  order       Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  user        User?     @relation(fields: [changedBy], references: [id])

  @@index([orderId])
  @@map("order_status_history")
}

model Review {
  id          String    @id @default(uuid())
  productId   String?   @map("product_id")
  customerName String?  @map("customer_name")
  rating      Int
  comment     String?
  isApproved  Boolean   @default(false) @map("is_approved")
  createdAt   DateTime  @default(now()) @map("created_at")

  product     Product?  @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@map("reviews")
}

model SiteSetting {
  id          String    @id @default(uuid())
  key         String    @unique
  value       String?
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")

  @@map("site_settings")
}

model ActivityLog {
  id          String    @id @default(uuid())
  userId      String?   @map("user_id")
  action      String
  entityType  String?   @map("entity_type")
  entityId    String?   @map("entity_id")
  details     Json?
  ipAddress   String?   @map("ip_address")
  createdAt   DateTime  @default(now()) @map("created_at")

  user        User?     @relation(fields: [userId], references: [id])

  @@index([userId])
  @@index([entityType, entityId])
  @@map("activity_logs")
}
```

---

## 7. PostgreSQL Hosting Options

| Provider | Free Tier | Paid Tier | Best For |
|----------|-----------|-----------|----------|
| **Supabase** | 500MB, 2M requests/month | $25/month | Full backend, auth, storage, real-time |
| **Neon** | 500MB, 190 compute hours | $19/month | Serverless, auto-scaling, branching |
| **Railway** | $5 free credit/month | ~$5–15/month | Simple deployment, good for small projects |
| **Render** | 1GB storage | $15/month | Easy setup, free SSL |
| **AWS RDS** | 12 months free (t3.micro) | ~$15+/month | Enterprise scale, full AWS integration |

**Recommendation**: Start with **Supabase** or **Neon** — both offer generous free tiers, connection pooling, and excellent Next.js integration.

---

## 8. API Layer Design (Next.js App Router)

### 8.1 Route Structure

```
app/
├── api/
│   ├── products/
│   │   ├── route.ts          # GET /api/products (list with filters)
│   │   └── [slug]/
│   │       └── route.ts      # GET /api/products/[slug] (single product)
│   ├── categories/
│   │   └── route.ts          # GET /api/categories
│   ├── orders/
│   │   ├── route.ts          # GET/POST /api/orders
│   │   └── [id]/
│   │       └── route.ts      # GET/PATCH /api/orders/[id]
│   ├── admin/
│   │   ├── dashboard/
│   │   │   └── route.ts      # GET /api/admin/dashboard (stats)
│   │   └── products/
│   │       ├── route.ts      # POST /api/admin/products
│   │       └── [id]/
│   │           └── route.ts    # PATCH/DELETE /api/admin/products/[id]
│   └── contact/
│       └── route.ts          # POST /api/contact
```

### 8.2 Key API Patterns

```typescript
// Example: GET /api/products with filtering
// Supports: ?category=hoodies&size=M&minPrice=500&maxPrice=2000&sort=newest&page=1

// Example: POST /api/orders
// Body: { customerName, customerPhone, items: [{productId, size, color, quantity}] }
// Response: { orderId, orderNumber, whatsappUrl }
```

---

## 9. Admin Dashboard Features

### Dashboard Overview
- Total orders today/this week/this month
- Revenue summary
- Low stock alerts
- Recent orders table

### Product Management
- Add/edit/delete products
- Upload images (drag & drop)
- Manage sizes and stock
- Toggle featured/new arrival flags

### Order Management
- View all orders with filters (status, date, phone)
- Update order status with notes
- Send WhatsApp message directly from dashboard
- Print order details

### Customer Management
- View customer history by phone number
- Repeat customer identification

### Reports
- Sales by product
- Sales by category
- Sales by date range (export to CSV)

---

## 10. Data Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Customer  │────▶│  Next.js    │────▶│  PostgreSQL │
│  (Browser)  │◀────│   (App)     │◀────│  (Supabase) │
└─────────────┘     └──────┬──────┘     └─────────────┘
                           │
                    ┌──────▼──────┐
                    │  Prisma ORM │
                    │  (Type-safe)│
                    └─────────────┘
                           │
                    ┌──────▼──────┐
                    │   WhatsApp  │
                    │  Business   │
                    │    API      │
                    └─────────────┘
                           │
                    ┌──────▼──────┐
                    │  Admin Panel │
                    │  (Next.js)   │
                    └─────────────┘
```

---

## 11. Environment Variables (.env)

```bash
# Database
DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"
DIRECT_URL="postgresql://user:password@host:5432/dbname?schema=public"

# Next.js
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NEXT_PUBLIC_WHATSAPP_NUMBER="201035269808"

# Admin
ADMIN_SECRET="your-very-secret-admin-key"

# Optional: Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Optional: WhatsApp Business API
WHATSAPP_ACCESS_TOKEN="your-token"
WHATSAPP_PHONE_NUMBER_ID="your-phone-number-id"
```

---

## 12. Key UI/UX Details

### Navbar (Sticky)
- Logo left | Links center | Theme toggle + WhatsApp icon right
- On scroll: Background becomes slightly translucent with blur (`backdrop-filter: blur(10px)`)
- Mobile: Hamburger menu, bottom tab bar with WhatsApp shortcut

### Hero Section
- Full-screen video or high-quality image
- Bold headline: "WEAR THE VIBE"
- Subheadline: "Youth fashion. No limits. Order directly on WhatsApp."
- CTA: "Shop Now" (scrolls to products) + WhatsApp floating button

### Product Cards
- Image hover: Second image reveal + quick "View" overlay
- Price in gold
- "Order on WhatsApp" button appears on hover (desktop) / always visible (mobile)
- Size quick-select before redirect

### WhatsApp Floating Button
- Fixed bottom-right on all pages
- Pulsing gold glow animation
- Tooltip: "Order via WhatsApp"
- Direct link to `https://wa.me/201035269808`

### Footer
- Newsletter signup (email collection for marketing)
- Quick links
- Social media icons
- Business info: Address, phone, email
- "Made with ❤️ in Egypt" badge

---

## 13. SEO & Performance Checklist

| Task | Implementation |
|------|---------------|
| Meta titles/descriptions | Dynamic per page, include keywords |
| Open Graph images | Auto-generated product cards |
| Structured data | Product schema, Organization schema |
| Sitemap | Auto-generated via Next.js |
| robots.txt | Allow all, point to sitemap |
| Image optimization | WebP format, lazy loading, blur placeholder |
| Core Web Vitals | Target: LCP <2.5s, CLS <0.1, FID <100ms |
| Mobile-first | Design for 375px first, scale up |

---

## 14. Launch Checklist

| Phase | Tasks |
|-------|-------|
| **Database Setup** | Create PostgreSQL instance, run Prisma migrations, seed categories |
| **Development** | Build frontend, API routes, admin panel |
| **Testing** | Test WhatsApp flow, verify order creation, check stock updates |
| **Content** | Upload 20–30 products with images, set categories |
| **Security** | Enable Row Level Security (RLS) on Supabase, set admin auth |
| **Backup** | Set up automated database backups |
| **Launch** | Deploy to Vercel, connect custom domain |
| **Monitor** | Set up error tracking (Sentry), monitor database performance |

---

## 15. Estimated Timeline & Costs

| Phase | Duration | Estimated Cost |
|-------|----------|----------------|
| Database Design & Setup | 2–3 days | $0 |
| Backend API Development | 1–1.5 weeks | $0 (DIY) |
| Frontend Development | 2–3 weeks | $0 (DIY) |
| Admin Panel | 1 week | $0 (DIY) |
| Content & Testing | 1 week | $0 |
| **PostgreSQL Hosting** | — | **$0–25/month** |
| Domain + Vercel | — | $20/year + $0/month |
| **Total DIY** | **5–7 weeks** | **~$20–320** |
| **With Freelancer** | **5–7 weeks** | **~$2,500–5,000** |

---

## 16. Brand Name Suggestions (Black & Gold Vibe)

- **AURUM** (Latin for gold)
- **NOCTURNE**
- **VELVET & GOLD**
- **ONYX LABEL**
- **MIDNIGHT LUXE**
- **GILDED YOUTH**
- **OBSIDIAN**

---

> **Note**: This plan integrates **PostgreSQL** as the backbone of the application, with Prisma as the ORM for type-safe database operations. The schema is designed to handle the WhatsApp-only order flow while maintaining data integrity and providing a solid foundation for growth. No payment gateway is required — all transactions are handled via WhatsApp at **+20 10 35269808**.
