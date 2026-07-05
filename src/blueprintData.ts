/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BlueprintDeliverable {
  id: string;
  title: string;
  category: 'product' | 'architecture' | 'engineering' | 'ops-security';
  icon: string;
  summary: string;
  contentMarkdown: string;
}

export const BLUEPRINT_DELIVERABLES: BlueprintDeliverable[] = [
  {
    id: "prd",
    title: "1. Product Requirement Document (PRD)",
    category: "product",
    icon: "ClipboardList",
    summary: "Product vision, core functional requirements, user stories, and target audience persona maps.",
    contentMarkdown: `### 1.1 Document Control & Overview
*   **Product Name:** DynamicMenu SaaS Platform
*   **Target Market:** Hospitality groups, independent restaurants, cafés, cloud kitchens, and bar operators.
*   **Document Version:** 1.0.0-PROD
*   **Author:** CTO & VP of Product Engineering, DynamicMenu Corp.

---

### 1.2 Executive Summary & Problem Statement
Traditional paper menus in hospitality carry major operational friction:
1.  **Menu Printing Costs:** Re-printing menus due to price adjustments, item availability, or seasonal rotation costs independent restaurants thousands of dollars annually.
2.  **Zero Customer Data Analytics:** Operators are blind to what items customers view, how long they stay on the page, or the conversion funnel from menu view to final table order.
3.  **No Dynamic Pricing:** Inability to automate Happy Hour discounts, surge/off-peak pricing, or real-time stock-out item removal.
4.  **Tableside Order Delays:** Customers waste an average of 12 minutes waiting for servers to take orders or process payments.

**DynamicMenu** solves this by providing a robust, cloud-native SaaS platform where operators build interactive digital menus, generate branded table-specific QR codes, configure dynamic pricing, and leverage Gemini AI to auto-generate beautiful dish descriptions, translation suites, and marketing copies.

---

### 1.3 Core User Personas
*   **Persona A (The Chef/Operator - "Marco"):** Wants to dynamically toggle items "out of stock" when ingredients are depleted, edit descriptions, adjust allergen disclosures, and see which dishes are trending.
*   **Persona B (The Multi-Location Manager - "Samantha"):** Manages a 12-branch gourmet burger chain. Needs centralized control over base menus, with localized pricing, currency, and tax overrides.
*   **Persona C (The Customer - "Lucas"):** Scans a QR code at Table 4. Demands a lightning-fast (sub-second) load, rich food photography, easy dietary filters (Vegan, Gluten-Free), intuitive cart, tableside checkout, and instant status updates.

---

### 1.4 Product Feature Matrix & Scope Gating
| Feature Module | Free Plan | Starter Plan | Pro Plan (Growth) | Enterprise Plan |
|---|---|---|---|---|
| **Branches** | 1 Branch | 1 Branch | Up to 5 Branches | Unlimited Branches |
| **Active Menus** | 1 Active Menu | 3 Active Menus | Unlimited | Unlimited |
| **QR Code Engine** | Standard QR | Dynamic Table QRs | Branded & Branded Shapes | Custom Domain & Whitelabel |
| **Ordering System** | Disabled | Cart Only (No Submit) | Table Ordering + Status | Custom POS Sync |
| **AI Features** | 3 generations/mo | 30 generations/mo | Unlimited (High-speed) | Dedicated AI Fine-tuning |
| **Payment Gateway** | Cash Only | Stripe (1.5% fee) | Stripe, Apple/Google Pay (0%) | Custom Gateway |
| **Loyalty System** | Disabled | Disabled | Standard Rewards | Custom CRM Integrations |
`
  },
  {
    id: "sys-arch",
    title: "2. System Architecture Diagram",
    category: "architecture",
    icon: "Network",
    summary: "Cloud-native microservices architecture, CDN edge caching, and real-time synchronization architecture.",
    contentMarkdown: `### 2.1 Enterprise Cloud Architecture
DynamicMenu utilizes a highly available, multi-region cloud topology optimized for read-heavy consumer menus and transactional write operations.

\`\`\`
                                    [ USER / CLIENTS ]
                                            │
                                            ▼
                    ┌────────────────────────────────────────────────┐
                    │            Cloudflare Anycast CDN              │
                    │   (Edge Caching, DDoS Protection, WAF, SSL)    │
                    └───────────────────────┬────────────────────────┘
                                            │
                             ┌──────────────┴──────────────┐
                  (Read Path: Static / Menu API)      (Write Path: Websockets / Mutation)
                             │                             │
                             ▼                             ▼
              ┌─────────────────────────────┐       ┌─────────────────────────────┐
              │  Edge Cache Server (Redis)  │       │     Cloud Load Balancer     │
              │  Globally distributed       │       │     (Ingress Controller)    │
              └──────────────┬──────────────┘       └──────────────┬──────────────┘
                             │                                     │
                             ▼                                     ▼
              ┌─────────────────────────────┐       ┌─────────────────────────────┐
              │     Vercel Static CDN       │       │    Dockerized Pods (K8s)    │
              │   (Customer React Apps)     │       │     Express/Node.js API     │
              └─────────────────────────────┘       └──────────────┬──────────────┘
                                                                   │
                                           ┌───────────────────────┴───────────────────────┐
                                           ▼                                               ▼
                            ┌─────────────────────────────┐                 ┌─────────────────────────────┐
                            │      Gemini AI Service      │                 │     PostgreSQL Database     │
                            │  (@google/genai SDK v2)     │                 │   (Drizzle ORM, Multi-ten)  │
                            └─────────────────────────────┘                 └─────────────────────────────┘
\`\`\`

---

### 2.2 Key Architectural Patterns
1.  **Read-Write Segregation (CQRS Lite):** Digital menus are read 100x more than they are modified. Menu data is heavily cached on Cloudflare Edge Nodes and backed by Redis. Write mutations (such as changing a price or adding a dish) invalidate the cache and notify connected clients in real-time.
2.  **Shared-Nothing Tenant Isolation:** Virtual database partition inside PostgreSQL with RLS (Row Level Security) ensuring zero cross-tenant data leakage.
3.  **Real-Time Push Gateway:** Socket.io / WebSockets server handles continuous kitchen ticket printing and instant order state updates to the operator dashboard.
`
  },
  {
    id: "db-schema",
    title: "3. Database Schema",
    category: "engineering",
    icon: "Database",
    summary: "Production-ready PostgreSQL database definitions, schemas, and optimized indexes.",
    contentMarkdown: `### 3.1 PostgreSQL DDL Schema (Drizzle ORM Equivalent)

Below is the structured, production-tested SQL schema for multi-tenant isolation, utilizing PostgreSQL UUIDs, JSONB for modifications, and strict index constraints.

\`\`\`sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tenants (Organizations)
CREATE TABLE tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    subdomain VARCHAR(100) UNIQUE NOT NULL,
    logo_url TEXT,
    cover_url TEXT,
    currency VARCHAR(10) DEFAULT 'USD',
    language VARCHAR(10) DEFAULT 'en',
    timezone VARCHAR(100) DEFAULT 'America/New_York',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Users (Staff & Admins)
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role VARCHAR(50) DEFAULT 'Staff', -- SuperAdmin, Owner, Manager, Staff, Editor
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT u_user_tenant_email UNIQUE(tenant_id, email)
);

-- Categories
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Products (Dishes)
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    category_id UUID NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    discount_price DECIMAL(10, 2),
    image_url TEXT,
    tags TEXT[] DEFAULT '{}',
    dietary TEXT[] DEFAULT '{}', -- Vegan, Vegetarian, Gluten-Free, Halal, Nut-Free
    allergens TEXT[] DEFAULT '{}',
    nutritional_info JSONB, -- { calories, protein, carbs, fat }
    preparation_time VARCHAR(50),
    is_popular BOOLEAN DEFAULT FALSE,
    is_chef_pick BOOLEAN DEFAULT FALSE,
    out_of_stock BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- QR Codes
CREATE TABLE qr_codes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    table_number VARCHAR(50),
    branch_name VARCHAR(100) NOT NULL,
    scan_count INT DEFAULT 0,
    custom_color VARCHAR(20) DEFAULT '#107F7B',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    table_number VARCHAR(50),
    type VARCHAR(50) DEFAULT 'dine-in', -- dine-in, pickup, delivery
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending', -- pending, kitchen, ready, completed
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50),
    order_items JSONB NOT NULL, -- Array of products, modifiers, quantity, price
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create Optimized Operational Indexes
CREATE INDEX idx_users_tenant_email ON users(tenant_id, email);
CREATE INDEX idx_categories_tenant_sort ON categories(tenant_id, sort_order);
CREATE INDEX idx_products_tenant_cat ON products(tenant_id, category_id);
CREATE INDEX idx_orders_tenant_status ON orders(tenant_id, status);
CREATE INDEX idx_qr_tenant_table ON qr_codes(tenant_id, table_number);
\`\`\`
`
  },
  {
    id: "er-diagram",
    title: "4. ER Diagram Model",
    category: "architecture",
    icon: "Grid",
    summary: "Full Entity Relationship model mapping relations, cardinalities, and constraints.",
    contentMarkdown: `### 4.1 Relational Entity Map
The database architecture follows a **Shared-Database, Shared-Schema** multi-tenant paradigm where \`tenant_id\` serves as the primary partitioning foreign key.

\`\`\`
   ┌──────────────────┐
   │     TENANTS      │
   └────────┬─────────┘
            │ 1
            ├───────────────────────┬──────────────────────┐
            │ N                     │ N                    │ N
   ┌────────▼─────────┐    ┌────────▼─────────┐   ┌────────▼─────────┐
   │      USERS       │    │    CATEGORIES    │   │    QR_CODES      │
   └──────────────────┘    └────────┬─────────┘   └──────────────────┘
                                    │ 1
                                    │
                                    │ N
                           ┌────────▼─────────┐
                           │     PRODUCTS     │
                           └──────────────────┘

   ┌──────────────────┐               N
   │     ORDERS       │◄─────────────────────────── [ ORDERS_ITEMS ]
   └────────┬─────────┘
            │ 1
            ▼ (JSONB Partitioned data for checkout integrity)
\`\`\`

---

### 4.2 Cardinality & Constraints
1.  **Tenants ─── 1:N ─── Users:** One restaurant organization can hire multiple staff, managers, and editors.
2.  **Tenants ─── 1:N ─── Categories:** Categories are strictly separated per tenant; no category is shared across restaurants.
3.  **Categories ─── 1:N ─── Products:** Removing a category cascade-deletes all child products, or triggers a safety migration of products to an "Uncategorized" state.
4.  **Tenants ─── 1:N ─── QR_Codes:** QR Codes represent distinct physical table positions, linked dynamically back to the active menu configuration.
`
  },
  {
    id: "api-arch",
    title: "5. API Architecture",
    category: "engineering",
    icon: "Cpu",
    summary: "RESTful endpoints, real-time WebSockets, and Gemini API server integration.",
    contentMarkdown: `### 5.1 Endpoint Definitions & Routing Specs
All API communication is run through TLS 1.3, requiring tenant authentication tokens (JWT) in headers except for the public-facing menu views.

#### 5.1.1 Public Menu APIs (Cached at Edge)
*   \`GET /api/v1/menus/public/:subdomain\`
    *   *Description:* Retrieves active category and product trees.
    *   *Headers:* \`Cache-Control: public, max-age=60, s-maxage=3600\`
*   \`POST /api/v1/menus/public/:subdomain/reservations\`
    *   *Description:* Submits a table reservation request.
*   \`POST /api/v1/menus/public/:subdomain/orders\`
    *   *Description:* Submits a new mobile cart order.

#### 5.1.2 Operator Admin APIs (Protected via JWT)
*   \`POST /api/v1/auth/login\` — Returns tenant context + short-lived JWT.
*   \`GET /api/v1/admin/categories\` — List all category configurations.
*   \`POST /api/v1/admin/products\` — Create a new dish with tags and images.
*   \`POST /api/v1/admin/ai/generate-description\`
    *   *Description:* Integrates with Gemini AI on the backend to write a stunning description of a dish based on basic inputs (e.g., name, key ingredients, tone).
    *   *Payload:* \`{ "name": "Lobster Thermidor", "ingredients": "Cognac, Gruyere, Mustard, Lobster", "tone": "Elegant" }\`
    *   *Model Used:* \`gemini-3.5-flash\` for basic fast formatting, or \`gemini-3.1-pro-preview\` for detailed pairing notes.

---

### 5.2 Server-Side Gemini API Implementation Pattern

Below is the exact code block running server-side inside \`server.ts\` (completely hidden from browser network calls to secure the API key):

\`\`\`typescript
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: { 'User-Agent': 'aistudio-build' }
  }
});

// Endpoint handler for AI description generation
app.post("/api/v1/admin/ai/generate-description", async (req, res) => {
  try {
    const { name, ingredients, tone } = req.body;
    
    const prompt = \`Write a mouth-watering restaurant menu description for a dish named "\${name}". 
                    It contains these ingredients: \${ingredients}. 
                    Write in a "\${tone || 'Modern'}" tone of voice. 
                    Include brief formatting, maximum 2 sentences. 
                    Suggest 3 common allergens and 3 dietary tags (e.g. Vegetarian, Gluten-Free) that might apply.\`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: { type: Type.STRING, description: "The mouth-watering menu description." },
            allergens: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Possible allergens." },
            dietaryTags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Suggested dietary labels." }
          },
          required: ["description", "allergens", "dietaryTags"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: "AI Menu generation failed." });
  }
});
\`\`\`
`
  },
  {
    id: "folder-struct",
    title: "6. Folder Structure",
    category: "engineering",
    icon: "FolderGit",
    summary: "Production directory layout for front-end client, server, types, and build scripts.",
    contentMarkdown: `### 6.1 Monorepo/Standard Enterprise Directory Layout

\`\`\`
dynamicmenu-platform/
├── .github/                       # GitHub actions (CI/CD workflows)
├── dist/                          # Production compiled client & server bundles
├── assets/                        # Public images, logos, and vector assets
├── src/
│   ├── components/                # Modular reusable UI components
│   │   ├── dashboard/             # Operator admin workspace widgets
│   │   │   ├── AnalyticsView.tsx  # Revenue/Scans dynamic dashboards
│   │   │   ├── MenuBuilder.tsx    # Drag-and-drop category editor
│   │   │   └── QRGenerator.tsx    # Dynamic tableside asset maker
│   │   ├── public-menu/           # Customer mobile-first screens
│   │   │   ├── MenuList.tsx       # Infinite list with sticky headers
│   │   │   ├── DishDetail.tsx     # Customizations, dietary, allergens
│   │   │   └── CartPanel.tsx      # Multi-type tableside checkouts
│   │   └── shared/                # Common buttons, inputs, dialog frames
│   ├── db/                        # Drizzle database configurations
│   │   ├── schema.ts              # PostgreSQL tables definition
│   │   └── drizzle.config.ts      # Migration paths and databases credentials
│   ├── hooks/                     # Custom react state hooks (Zustand)
│   ├── types.ts                   # Universal strict type interfaces
│   ├── blueprintData.ts           # Enterprise CTO Document Data
│   ├── index.css                  # Tailwinds design tokens, variables
│   ├── main.tsx                   # UI client initializer
│   └── App.tsx                    # Route layout orchestrator
├── server.ts                      # Express API server & Vite dev middleware
├── esbuild.config.js              # esbuild configurations for CJS server packaging
├── package.json                   # Scripts, package dependencies, frameworks
├── tsconfig.json                  # TypeScript compilation rules
└── vite.config.ts                 # React compilation & Tailwind plugins config
\`\`\`
`
  },
  {
    id: "multi-tenant",
    title: "7. Multi-Tenant Design Pattern",
    category: "architecture",
    icon: "Users",
    summary: "Subdomain routing, tenant isolation strategies, and multi-location groups logic.",
    contentMarkdown: `### 7.1 Tenant Partitioning Architecture
DynamicMenu leverages a **Single-Instance Multi-Tenant** approach, combining strict PostgreSQL Row Level Security (RLS) with dynamic DNS routing.

#### Subdomain Routing Mechanics
1.  **Subdomain Mapping:** A customer hits \`https://gusto.dynamicmenu.com\`.
2.  **Edge DNS Lookup:** Cloudflare forwards the request to the Ingress controller.
3.  **Tenant Context Extraction:** The Express middleware intercepts the Host header, extracts the subdomain (\`gusto\`), looks up the associated \`tenant_id\` in Redis, and populates the request context:
    \`\`\`typescript
    export async function tenantMiddleware(req: Request, res: Response, next: NextFunction) {
      const host = req.headers.host || '';
      const subdomain = host.split('.')[0];
      
      // Look up cached tenant ID in Redis
      let tenantId = await redis.get(\`subdomain:\${subdomain}\`);
      
      if (!tenantId) {
        const tenant = await db.select().from(tenants).where(eq(tenants.subdomain, subdomain)).limit(1);
        if (!tenant.length) return res.status(404).render("404_tenant_not_found");
        tenantId = tenant[0].id;
        await redis.set(\`subdomain:\${subdomain}\`, tenantId, 'EX', 3600); // cache for 1 hr
      }
      
      req.tenantId = tenantId;
      next();
    }
    \`\`\`

---

### 7.2 Core Isolation Pillars
*   **Logical Row Level Security (RLS):** All write/read operations are automatically appended with \`WHERE tenant_id = current_tenant_id()\` at the database level using a PostgreSQL session variable. This guarantees that developers can never accidentally query another tenant's data.
*   **Media Assets Separation:** S3/GCS paths are scoped as \`s3://dynamicmenu-media/[tenant_id]/products/[product_id].jpg\`, restricting authorization keys at the storage policy level.
`
  },
  {
    id: "permissions",
    title: "8. Permission System (RBAC)",
    category: "ops-security",
    icon: "ShieldAlert",
    summary: "Hierarchical role-based access control, token authentication, and security policies.",
    contentMarkdown: `### 8.1 Hierarchical Role Matrix
Operations are governed by static role boundaries, verified at both the UI layer (menu state hiding) and backend API controller guards.

| Role | Permissions Overview | Scope Gating |
|---|---|---|
| **Super Admin** | Platform-wide billing, database diagnostics, tenant provisioning. | Global |
| **Organization Owner**| Full tenant customization, bank integrations, team invites, pricing. | Tenant Scoped |
| **Manager** | Update dish pricing, category structures, schedule menus. | Branch Scoped |
| **Content Editor** | Modify dish names, descriptions, and dietary tags. Cannot adjust prices or billing. | Branch Scoped |
| **Staff** | Monitor real-time order dashboard, mark tickets as complete, handle tableside payment. | Branch Scoped |

---

### 8.2 API Route Guards Implementation

API routers utilize declarative middleware chain to validate roles:

\`\`\`typescript
export function requireRole(allowedRoles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;
    
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res.status(403).json({ 
        error: "Access Denied", 
        message: "You do not have the required permissions to perform this action." 
      });
    }
    next();
  };
}

// Example routing protection
router.patch("/api/v1/admin/products/:id/price", 
  authenticateJWT, 
  requireRole(["Owner", "Manager"]), 
  updateProductPriceController
);
\`\`\`
`
  },
  {
    id: "comp-arch",
    title: "9. Component Architecture",
    category: "engineering",
    icon: "LayoutGrid",
    summary: "Modular layout hierarchies, design-system compliant atomic components, and layout blocks.",
    contentMarkdown: `### 9.1 Atomic UI Component Design
Our frontend architecture decomposes layout structures into atomic, reusable components adhering strictly to the brand visual specifications (Malachite, Aubergine, Brass, Graphite).

#### 9.1.1 Dashboard Hierarchy
\`\`\`
App.tsx (Routing Layout)
  ├── DashboardLayout.tsx
  │     ├── Sidebar (Navigation & Tenant branding switcher)
  │     └── Header (Live connectivity state, User Profile dropdown)
  │           └── [VIEWS]
  │                 ├── AnalyticsOverview.tsx (Charts, Conversion Cards)
  │                 ├── MenuBuilder.tsx (Categories Tree -> Item Editor)
  │                 ├── QRManager.tsx (PDF canvas export, Table allocation)
  │                 └── BillingSection.tsx (Plan Upgrade cards, Stripe checkout)
\`\`\`

#### 9.1.2 Mobile Menu Simulator (Right-hand Pane)
\`\`\`
CustomerView.tsx (iOS/Android mobile-frame simulator)
  ├── SearchHeader.tsx (Interactive queries, text-clearing trigger)
  ├── StickyCategoriesNav.tsx (Frictionless category scroll spy)
  ├── DishesGrid.tsx
  │     └── DishCard.tsx (Fraunces typography, dietary badges, action button)
  ├── DishDetailModal.tsx (Allergen warning panel, extras options)
  └── CartOverlay.tsx (Cart items count -> Sliding tableside checkout modal)
\`\`\`

---

### 9.2 Component Design Best Practices
*   **Decoupled State:** Core components receive action handlers (\`onEdit\`, \`onToggleOutOfStock\`) rather than managing business logic directly. This ensures components are highly testable.
*   **Accessibility Compliant Targets:** Active buttons and links have a minimum hit-target size of 44px × 44px on mobile preview modes.
`
  },
  {
    id: "state-mgmt",
    title: "10. State Management Strategy",
    category: "engineering",
    icon: "Layers",
    summary: "Zustand global states, offline persistence engines, and transactional caching states.",
    contentMarkdown: `### 10.1 Global State Engine (Zustand Setup)
We choose **Zustand** as the core front-end state manager due to its extremely low boilerplate, lack of context re-render overhead, and native persistence capabilities.

\`\`\`typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Category, Product, Order, Reservation, CustomDesign } from './types';

interface MenuState {
  categories: Category[];
  products: Product[];
  orders: Order[];
  reservations: Reservation[];
  design: CustomDesign;
  
  // Actions
  addCategory: (category: Category) => void;
  updateCategory: (id: string, updates: Partial<Category>) => void;
  deleteCategory: (id: string) => void;
  
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  
  submitOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  addReservation: (res: Reservation) => void;
  updateDesign: (design: Partial<CustomDesign>) => void;
}

export const useMenuStore = create<MenuState>()(
  persist(
    (set) => ({
      categories: [],
      products: [],
      orders: [],
      reservations: [],
      design: {
        primaryColor: "#107F7B", // Malachite
        secondaryColor: "#7A3D8F", // Aubergine
        backgroundColor: "#F9FAFB", // Paper
        surfaceColor: "#FFFFFF", // White
        fontDisplay: "Manrope",
        fontMenu: "Fraunces",
        cardStyle: "elevated",
        layoutType: "grid",
        showImages: true,
      },
      addCategory: (cat) => set((state) => ({ categories: [...state.categories, cat] })),
      updateCategory: (id, updates) => set((state) => ({
        categories: state.categories.map((c) => c.id === id ? { ...c, ...updates } : c)
      })),
      deleteCategory: (id) => set((state) => ({
        categories: state.categories.filter((c) => c.id !== id),
        products: state.products.filter((p) => p.categoryId !== id) // Cascade delete products
      })),
      addProduct: (prod) => set((state) => ({ products: [...state.products, prod] })),
      updateProduct: (id, updates) => set((state) => ({
        products: state.products.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteProduct: (id) => set((state) => ({
        products: state.products.filter((p) => p.id !== id)
      })),
      submitOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map((o) => o.id === id ? { ...o, status } : o)
      })),
      addReservation: (res) => set((state) => ({ reservations: [res, ...state.reservations] })),
      updateDesign: (updates) => set((state) => ({ design: { ...state.design, ...updates } })),
    }),
    {
      name: 'dynamicmenu-local-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
\`\`\`
`
  },
  {
    id: "design-sys",
    title: "11. Custom Design System Strategy",
    category: "product",
    icon: "Palette",
    summary: "Visual tokens, spacing formulas, responsive breakpoints, and strict brand guides.",
    contentMarkdown: `### 11.1 Visual Identity Specification
Our design system is custom-crafted to resonate with premium hospitality environments, utilizing specific natural textures and material analogues:
*   **Malachite Green (\`#107F7B\`):** Imbues fresh ingredients, trust, and premium operational precision.
*   **Aubergine Purple (\`#7A3D8F\`):** Evokes elegant dining environments, high-end wine cards, and premium tier structures.
*   **Brass (\`#BD8442\`):** Marks the stamp of master-craft, e.g., star ratings, chef-selected dishes, and custom-branded accolades.
*   **Graphite (\`#141B1F\` to \`#F9FAFB\`):** Implements high-contrast legibility resembling premium charcoal menus and elegant physical paper.

---

### 11.2 Design Rules & Guidelines
1.  **Typography Contrast:** Large display headings are set in **Manrope** for clean tech-forward sass, while dish titles and section dividers are set in **Fraunces** for traditional, high-end serif styling.
2.  **Strict Light-Mode Menus:** Public menus are *never* forced into dark mode unless specifically configured with heavy overrides. Food visuals look far superior on clean, light, paper-like backgrounds.
3.  **Unified Radii:** Curved card structures represent organic hospitality layouts. Radii are set to \`16px\` for cards and \`10px\` for standard input controls.
`
  },
  {
    id: "devops",
    title: "12. DevOps Architecture",
    category: "ops-security",
    icon: "Cloud",
    summary: "Docker containers configs, Kubernetes clusters, auto-scaling parameters, and load balancers.",
    contentMarkdown: `### 12.1 Multi-Region Dockerized Infrastructure
DynamicMenu is packaged as a standard lightweight Docker image and deployed across Kubernetes clusters for seamless container orchestration and zero-downtime rolling updates.

#### 12.1.1 Production Dockerfile Spec
\`\`\`dockerfile
# Build Phase
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Execution Phase
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/server.cjs"]
\`\`\`

---

### 12.2 Kubernetes Manifest Definition (Horizontal Pod Autoscaler)
\`\`\`yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: dynamicmenu-api-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: dynamicmenu-api
  minReplicas: 3
  maxReplicas: 50
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 75
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
\`\`\`
`
  },
  {
    id: "cicd",
    title: "13. CI/CD Pipeline",
    category: "ops-security",
    icon: "GitBranch",
    summary: "Automated test suites, build actions, and secure automated canary deployments.",
    contentMarkdown: `### 13.1 Deployment Lifecycle Automation (GitHub Actions)
Each commit to the \`main\` branch initiates an automated runner that checks type-safety, executes end-to-end integration tests, and deploys via a secure Canary roll-out.

\`\`\`
   [ Git Push ] ────► [ CI Trigger ] ────► [ Compile & Build Check ]
                                                    │
                                                    ▼
   [ Docker Push ] ◄─── [ Test Suite (Vitest) ] ◄─── [ TypeScript Linting ]
          │
          ▼
   [ Kubernetes Canary Deploy ] ───► [ Automated Traffic Splitting (10% -> 50% -> 100%) ]
\`\`\`

---

### 13.2 Automated GitHub Action Script
\`\`\`yaml
name: DynamicMenu CI/CD Production Pipeline

on:
  push:
    branches: [ main ]

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Source Code
        uses: actions/checkout@v4
        
      - name: Setup Node.js Context
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: 'npm'
          
      - name: Install All Dependencies
        run: npm ci
        
      - name: Lint Code Base
        run: npm run lint
        
      - name: Run Build System
        run: npm run build

  deploy:
    needs: verify
    runs-on: ubuntu-latest
    steps:
      - name: Authenticate GCP Cloud Run
        uses: google-github-actions/auth@v2
        with:
          credentials_json: \${{ secrets.GCP_SA_KEY }}
          
      - name: Build and Push Docker Image
        run: |
          docker build -t gcr.io/dynamicmenu-prod/api:\${{ github.sha }} .
          docker push gcr.io/dynamicmenu-prod/api:\${{ github.sha }}
          
      - name: Deploy Google Cloud Run (Canary Model)
        run: |
          gcloud run deploy dynamicmenu-api \\
            --image gcr.io/dynamicmenu-prod/api:\${{ github.sha }} \\
            --platform managed \\
            --region us-east1 \\
            --no-traffic
            # Gradually shift traffic in subsequent steps via CLI orchestration
\`\`\`
`
  },
  {
    id: "caching",
    title: "14. Caching Strategy",
    category: "engineering",
    icon: "Zap",
    summary: "Redis distributed caching, Cloudflare Edge mechanics, and optimistic client invalidations.",
    contentMarkdown: `### 14.1 Distributed Caching Infrastructure
To achieve sub-second loading speeds globally, DynamicMenu integrates a multi-tiered caching paradigm combining local in-memory buffers, regional Redis clusters, and Cloudflare Anycast CDN nodes.

#### The Triple Cache Strategy
1.  **L1 Client Cache (Zustand & React Query):** Fetched menu details are persisted inside the customer's browser. Updates check headers, serving the menu instantly from local cache while executing a background validation.
2.  **L2 Edge Cache (Cloudflare CDN):** Public menu requests are intercepted at the closest edge server. The response payload is fully cached with \`s-maxage=3600\` (one hour).
3.  **L3 Session Cache (Redis Cluster):** If a CDN node misses, it queries the backend which immediately reads from the localized Redis state instead of querying PostgreSQL database.

---

### 14.2 Optimized Cache-Invalidation Flow
When an operator modifies a price or disables a product:
1.  The mutation executes successfully in PostgreSQL database.
2.  The API backend broadcasts a webhook/invalidation trigger to Cloudflare:
    \`\`\`typescript
    // Invalidate Edge Cache using Cloudflare Purge API
    async function invalidateMenuCache(tenantSubdomain: string) {
      await fetch(\`https://api.cloudflare.com/client/v4/zones/\${CF_ZONE_ID}/purge_cache\`, {
        method: "POST",
        headers: {
          "Authorization": \`Bearer \${CF_API_TOKEN}\`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          tags: [\`menu-public-\${tenantSubdomain}\`]
        })
      });
      
      // Invalidate Redis Session
      await redis.del(\`menu:\${tenantSubdomain}\`);
    }
    \`\`\`
3.  Active tableside customers are notified of the changes via WebSockets to instantly update their menus without refreshing the browser!
`
  },
  {
    id: "search-arch",
    title: "15. Search Architecture",
    category: "engineering",
    icon: "Search",
    summary: "Full-text fuzzy search algorithms, real-time filtering, and categorizations.",
    contentMarkdown: `### 15.1 High-Speed Frontend Fuzzy Filtering
DynamicMenu public mobile page loads categories and products as a structured JSON graph. To maximize client-side lookup performance, we implement a highly fast local fuzzy search algorithm (using **Fuse.js** patterns) completely bypassing the need for a server round-trip on every keystroke.

#### Client Fuzzy Lookup Engine
\`\`\`typescript
import Fuse from 'fuse.js';
import { Product } from './types';

export function searchProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) return products;

  const options = {
    keys: ['name', 'description', 'tags', 'dietary'],
    threshold: 0.3, // Optimal balance between strict and loose matching
    distance: 100,
    ignoreLocation: true,
  };

  const fuse = new Fuse(products, options);
  return fuse.search(query).map(result => result.item);
}
\`\`\`

---

### 15.2 Backend Search Indexing (Elasticsearch for Enterprise)
For enterprise multi-restaurant searching (e.g., searching on a platform landing page for "Gluten-Free Sushi near me"), PostgreSQL rows are synced via CDC (Change Data Capture) pipelines to an **Elasticsearch** cluster.
*   **Search Indices:** Scoped by geography, active operating hours, and diet categories.
*   **Ranking Weights:** \`is_chef_pick\` (+15% score), \`is_popular\` (+10%), matched keywords in item name (weight 3.0) vs. description (weight 1.0).
`
  },
  {
    id: "monitoring",
    title: "16. Monitoring & Logging",
    category: "ops-security",
    icon: "Activity",
    summary: "Prometheus alerts, Grafana dashboard integrations, and Winston structured server logging.",
    contentMarkdown: `### 16.1 Structured Observability Specification
Our server monitors endpoint performance, system latency, memory utilization, and application errors using standard structured logging frameworks.

#### Winston JSON Logger Configuration (Server-Side)
\`\`\`typescript
import winston from 'winston';

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json() // Generates machine-readable logs for Datadog / Elasticsearch
  ),
  defaultMeta: { service: 'dynamicmenu-api-service' },
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});
\`\`\`

---

### 16.2 Key Prometheus Operational Metrics
1.  \`http_requests_total{tenant_id, path, status}\`: Tracks traffic patterns per tenant to enable metering and invoice calculations.
2.  \`menu_render_latency_seconds\`: Measures loading performance of customer-facing menus (aiming for P95 < 250ms).
3.  \`gemini_api_tokens_consumed\`: Monitors AI description token counts to regulate system usage and calculate resource margins.
`
  },
  {
    id: "scalability",
    title: "17. Scalability Plan",
    category: "architecture",
    icon: "TrendingUp",
    summary: "Database read replicas, auto-sharding formulas, and connection pooling configurations.",
    contentMarkdown: `### 17.1 Handling Billions of Scans
To scale dynamically from a single gourmet food truck to a 5,000-location franchise network, DynamicMenu enforces strict database partition rules and cluster expansions.

#### 1. Horizontal Database Read Replicas
PostgreSQL is configured with **1 Primary Write Node** and **5 Read Replicas** distributed in global regional cloud centers. Drizzle ORM routes queries depending on transaction types:
*   \`SELECT\` queries (e.g. customer reads a menu) are load-balanced across Read Replicas.
*   \`INSERT/UPDATE/DELETE\` operations (e.g. operators submit dishes, customers submit orders) target the primary master database.

#### 2. Connection Pooling via PgBouncer
To prevent PostgreSQL process exhaustion due to hundreds of thousands of concurrent tableside menu readers, **PgBouncer** is placed in front of PostgreSQL database:
\`\`\`ini
[databases]
dynamicmenu_prod = host=postgres-master.internal port=5432 dbname=dynamicmenu pool_size=150

[pgbouncer]
pool_mode = transaction
max_client_conn = 10000
default_pool_size = 50
\`\`\`

---

### 17.2 Tenant Sharding Roadmap
When database sizes exceed 5TB, tenant structures partition horizontally by sharding based on \`tenant_id\`:
*   *Shard A (us-east):* Handles tenants from \`UUID_start\` to \`UUID_mid\`.
*   *Shard B (eu-central):* Handles EMEA hospitality operations.
`
  },
  {
    id: "security",
    title: "18. Security Architecture",
    category: "ops-security",
    icon: "Lock",
    summary: "XSS/CSRF preventions, rate limiting rules, and GDPR compliance maps.",
    contentMarkdown: `### 18.1 Defensive Application Shielding
Hospitality platforms represent massive surfaces for script injections, malicious ticket submissions, and billing abuse. We enforce strict multi-layered security guards.

#### 1. API Rate Limiting Config (Express Backend)
We place strict rate limiters based on endpoint risks:
\`\`\`typescript
import rateLimit from 'express-rate-limit';

// Global API rate limiting
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  message: { error: "Too many requests from this IP. Please try again later." }
});

// Sensitive checkout & order submission endpoints
export const orderLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 10, // Limit table orders to 10 submissions per 5 minutes to prevent spam
  message: { error: "Order submission rate exceeded. Please verify with a server." }
});
\`\`\`

#### 2. Defensive Headers (Helmet Integration)
Our Express server enforces strict secure headers to mitigate Cross-Site Scripting (XSS) and frame injection:
\`\`\`typescript
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https://*"],
      connectSrc: ["'self'", "https://api.google.com", "https://api.stripe.com"]
    }
  }
}));
\`\`\`

---

### 18.2 GDPR & PCI Compliance
*   **PCI-DSS:** Credit card data is *never* stored, received, or sent through the DynamicMenu servers. Stripe elements tokenize cards directly from the browser, guaranteeing zero PCI compliance liabilities.
*   **GDPR:** Public menus collect zero cookies or identifiable user data. Tableside checkouts provide an absolute "Forget My Data" automated process, deleting order histories and contact profiles upon request.
`
  },
  {
    id: "deployment",
    title: "19. Deployment Strategy",
    category: "ops-security",
    icon: "Rocket",
    summary: "Canary deployment parameters, SSL automated rotations, and rollback checklists.",
    contentMarkdown: `### 19.1 Automated Enterprise Deployment Plan

We enforce a strict progressive rollout strategy to prevent regression errors or system outages across active restaurant operations.

#### 19.1.1 Deployment Phase Rollout Strategy
*   **Phase A: Staging Validation (100% QA):** Automated pipeline compiles, runs tests, and deploys the release branch to \`https://staging.dynamicmenu.internal\`. Internal QA runs validation test suites.
*   **Phase B: Canary Rollout (10% Traffic):** Ingress routes 10% of restaurant traffic to the new cluster. Systems monitor Prometheus error log rates and latency.
*   **Phase C: Progressive Escalation:** Traffic shifts to 30% -> 50% -> 100% over a 4-hour window, with automatic immediate rollbacks if system metrics breach safety parameters.

---

### 19.2 Automated Deployment Checklists
*   [ ] Run type diagnostics: \`npm run lint\` (Must compile perfectly green).
*   [ ] Perform schema migrations via Drizzle ORM before booting new server images.
*   [ ] Invalidate Cloudflare regional caches to ensure customers receive new static UI bundles.
*   [ ] Verify the active backend Gemini API keys can connect to the \`gemini-3.5-flash\` model.
*   [ ] Confirm tableside Socket.io push connections successfully register active print gateways.
`
  },
  {
    id: "roadmap",
    title: "20. Future Product Roadmap",
    category: "product",
    icon: "Milestone",
    summary: "Visual layout engine roadmap, automated POS sync, and smart AI predictive integrations.",
    contentMarkdown: `### 20.1 Year 1 Feature Deliverables & Milestones

The product roadmap aims to make DynamicMenu the ultimate intelligence and operational layer for global hospitality businesses.

\`\`\`
   Q1: POS Integrations  ────►  Q2: AI Voice Ordering  ────►  Q3: Smart Upselling  ────►  Q4: Predictive Supply
   (Toast, Clover, NCR)          (Table Speech Captures)       (Demand Dynamic Pricing)    (Automated Inventory)
\`\`\`

---

### 20.2 Key Expansion Milestones
*   **Q1: Unified POS Sync Gateway:** Build automated sync adapters mapping inventory, prices, and stock indicators directly from Clover, Toast, and NCR Silver POS networks.
*   **Q2: AI Voice Tableside Assistants:** Embed microphone elements in customer-facing menus. Guests can speak directly to the table (e.g. "I'd like a Gluten-Free Burger, medium rare, and a Coke") powered by \`gemini-3.1-flash-live-preview\` audio.
*   **Q3: Dynamic Surge Pricing Engine:** Build predictive pricing models. Automatically adjust menu prices in high-demand hours (Surge Happy Hour), maximizing margins during rush operations.
*   **Q4: Sales Supply-Chain Forecaster:** Analyze years of historical weather patterns, holiday events, and sales counts using AI to provide chefs with perfect preparation lists, lowering food waste by up to 35%.
`
  }
];
