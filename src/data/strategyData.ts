import { StrategySection } from '../types';

export const STRATEGY_SECTIONS: StrategySection[] = [
  {
    id: "product-vision",
    title: "1. Product Vision & Marketplace Psychology",
    icon: "Compass",
    category: "vision",
    shortDesc: "The business value of WhatsApp ecommerce in emerging African markets.",
    content: `
      <h3>The Multi-Billion Dollar Informal Whatsapp Commerce Market</h3>
      <p>In countless African hubs like Lagos, Accra, Nairobi, and Johannesburg, the default search engine and shopping cart is <strong>WhatsApp Status</strong> or **Instagram DM**.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        <div class="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-r-lg">
          <h4 class="font-bold text-emerald-800 text-sm">The Native Channel</h4>
          <p class="text-xs text-emerald-700 mt-1">Data is expensive. Broadband is rare. But WhatsApp is often bundled free by telcos. High trust resides in chat, where conversational haggling, verification, and human touch occur naturally.</p>
        </div>
        <div class="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
          <h4 class="font-bold text-amber-800 text-sm">The High Friction Problem</h4>
          <p class="text-xs text-amber-700 mt-1">Vendors waste 4-5 hours a day typing out "Available in size 38", "The price is 15,000 Naira", or "Send your delivery address" over and over to tire-kickers.</p>
        </div>
      </div>

      <p class="mt-2 text-sm text-gray-600">
        <strong>WhatsApp Store Builder</strong> bridges the gap: It is a <strong>lightning-fast, zero-friction link</strong> (e.g. <code>store.me/vendor-name</code>) that acts as an catalog checkout. It empowers low-tech vendors with Shopify-like utility, and packages orders into a structured chat message with <strong>Itemized details, quantity, delivery type, and exact pricing</strong>.
      </p>
    `
  },
  {
    id: "mvp-features",
    title: "2. Launch-Ready MVP Scope",
    icon: "Zap",
    category: "product",
    shortDesc: "Lean, laser-focused features optimized for immediate user onboarding.",
    content: `
      <p class="text-sm text-gray-700 mb-2">We limit the MVP to zero-blockers so vendors can set up in under 3 minutes without requiring technical understanding.</p>
      <ul class="space-y-2 text-xs text-gray-600">
        <li class="flex items-start gap-2">
          <span class="text-emerald-500 font-bold">✓</span>
          <div><strong>Instant Mobile Shop Builder:</strong> Clean storefront that loads under 1.2 seconds, highly optimized for poor mobile networks.</div>
        </li>
        <li class="flex items-start gap-2">
          <span class="text-emerald-500 font-bold">✓</span>
          <div><strong>Clean Itemized Cart:</strong> Multi-select products with instant unit calculations.</div>
        </li>
        <li class="flex items-start gap-2">
          <span class="text-emerald-500 font-bold">✓</span>
          <div><strong>WhatsApp Direct Outbound Checkout:</strong> Encodes orders into structured templates, reducing merchant checkout handling down to one click.</div>
        </li>
        <li class="flex items-start gap-2">
          <span class="text-emerald-500 font-bold">✓</span>
          <div><strong>Paystack / Piggy-back Links:</strong> Direct attachment of Paystack/Stripe checkout links if the buyer wants to pay instantly online.</div>
        </li>
        <li class="flex items-start gap-2">
          <span class="text-emerald-500 font-bold">✓</span>
          <div><strong>Visitor Action Analytics:</strong> Simple visual analytics measuring item clicks and cart clicks to teach non-tech vendors their actual checkout rates.</div>
        </li>
      </ul>
    `
  },
  {
    id: "user-flow",
    title: "3. The 4-Step Velocity Onboarding Flow",
    icon: "Activity",
    category: "product",
    shortDesc: "A complete user journey mapping registration to first sale.",
    content: `
      <div class="relative pl-6 border-l border-gray-200 space-y-4 my-2 text-xs">
        <div class="relative">
          <div class="absolute -left-9 top-0 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold">1</div>
          <h4 class="font-bold text-gray-900">Brand Declaration</h4>
          <p class="text-gray-600">Vendor signs up with an Email/Phone and specifies store name which converts into a customized subdomain URL.</p>
        </div>
        <div class="relative">
          <div class="absolute -left-9 top-0 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold">2</div>
          <h4 class="font-bold text-gray-900">WhatsApp Destination Mapping</h4>
          <p class="text-gray-600">Vendor links their current WhatsApp Business phone number. Orders route here directly.</p>
        </div>
        <div class="relative">
          <div class="absolute -left-9 top-0 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold">3</div>
          <h4 class="font-bold text-gray-900">First Hero Catalog Item</h4>
          <p class="text-gray-600">Upload product image, title, and currency price. Ready-to-sell immediately.</p>
        </div>
        <div class="relative">
          <div class="absolute -left-9 top-0 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold">4</div>
          <h4 class="font-bold text-gray-900">Viral Link Launch</h4>
          <p class="text-gray-600">Vendor copies and posts the link onto their WhatsApp Status / Instagram bio. Customers start building direct cart drafts.</p>
        </div>
      </div>
    `
  },
  {
    id: "ui-ux",
    title: "4. UI/UX Design Directives",
    icon: "Eye",
    category: "marketing",
    shortDesc: "Visual guide optimized for low-bandwidth mobile views.",
    content: `
      <p class="text-xs text-gray-600 mb-2">Since 94% of our actual storefront views occur on mobile WebViews (inside Instagram/WhatsApp), our architectural approach must prioritize cellular rendering and visual touch density:</p>
      <div class="grid grid-cols-2 gap-2 text-xs">
        <div class="p-2 border border-gray-100 rounded bg-gray-50">
          <span class="font-bold block text-gray-800">Color System</span>
          <span class="text-gray-500">Dark emerald green (#075E54) representing trust, combined with a smooth beige/off-white background to match local cultural luxury tones.</span>
        </div>
        <div class="p-2 border border-gray-100 rounded bg-gray-50">
          <span class="font-bold block text-gray-800">Adaptive Typography</span>
          <span class="text-gray-500">Primary headlines in readable 'Outfit' or 'Space Grotesk' with generous sizes. Mono accents for item prices (using local symbols like ₦, KSh, ₵).</span>
        </div>
        <div class="p-2 border border-gray-100 rounded bg-gray-50">
          <span class="font-bold block text-gray-800">Instant Loading</span>
          <span class="text-gray-500">Zero bulky font packages. Inline SVG vectors only. Compact touch points for quick thumbs.</span>
        </div>
        <div class="p-2 border border-gray-100 rounded bg-gray-50">
          <span class="font-bold block text-gray-800">Call-to-Action Density</span>
          <span class="text-gray-500">Sticky checkout cart summary at the bottom. No customer account login required to order.</span>
        </div>
      </div>
    `
  },
  {
    id: "viral-marketing",
    title: "5. Growth Loops & Virality Integration",
    icon: "Share2",
    category: "marketing",
    shortDesc: "SaaS scale tactics to turn every checkout into a customer referral.",
    content: `
      <p class="text-xs text-gray-600">To scale to thousands of stores without buying Google/Facebook ads, we bake organic growth directly into the customer workflow:</p>
      <ul class="mt-2 space-y-2 text-xs text-gray-600">
        <li>
          <strong class="text-emerald-700">1. "Powered by WhatsApp Store Builder" (The Footprint loop)</strong>
          <span class="block text-gray-500">Every single consumer viewing a vendor catalog sees an elegant badge: *Need an online shop too? Create your store in 1 minute!* It serves as a passive funnel driver converting buyers into sellers.</span>
        </li>
        <li>
          <strong class="text-emerald-700">2. Instant WhatsApp QR Code Badge</strong>
          <span class="block text-gray-500">The platform auto-bundles a high-resolution QR card image that merchants can save and post as statuses, stories, or print on sticker tags for packages.</span>
        </li>
        <li>
          <strong class="text-emerald-700">3. Status Sharing Content Kit</strong>
          <span class="block text-gray-500">A "status slide card generator" which helps vendors create beautiful image cards of their top products directly to share as story updates.</span>
        </li>
      </ul>
    `
  },
  {
    id: "monetization",
    title: "6. Monetization & SaaS Packaging",
    icon: "DollarSign",
    category: "tech",
    shortDesc: "Pricing structures suited for micro-SMEs to larger sellers.",
    content: `
      <p class="text-xs text-gray-600">Standardizing billing around simple feature tiers tailored to merchants' order volume:</p>
      <div class="border border-gray-200 rounded mt-2 overflow-hidden text-xs">
        <table class="w-full text-left">
          <thead class="bg-gray-50 font-bold border-b border-gray-200 text-gray-700">
            <tr>
              <th class="p-2">Tier Name</th>
              <th class="p-2">Pricing</th>
              <th class="p-2">Features</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 text-gray-600">
            <tr>
              <td class="p-2 font-semibold text-gray-800">Starter Free</td>
              <td class="p-2">₦0 / forever</td>
              <td class="p-2">Up to 15 products, 30 orders/mo, standard template, watermarked checkout.</td>
            </tr>
            <tr>
              <td class="p-2 font-semibold text-sky-800">Basic</td>
              <td class="p-2">₦3,500 / mo (₦9k/qtr)</td>
              <td class="p-2">Up to 50 products, unlimited orders, branded short link, sales dashboard, 15 AI captions/mo.</td>
            </tr>
            <tr>
              <td class="p-2 font-semibold text-emerald-800">Pro</td>
              <td class="p-2">₦9,000 / mo (₦24k/qtr)</td>
              <td class="p-2">Up to 300 products, verified payment links, AI Logo &amp; 60 captions/mo, QR &amp; Story Posters, no watermark.</td>
            </tr>
            <tr>
              <td class="p-2 font-semibold text-purple-800">Premium / Enterprise</td>
              <td class="p-2">₦20,000 / mo (₦55k/qtr)</td>
              <td class="p-2">Unlimited products, unlimited AI Studio, multi-staff seats (up to 5), wholesale tiers, Custom Website upsell discount.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },
  {
    id: "db-schema",
    title: "7. Production Database Schema",
    icon: "Database",
    category: "tech",
    shortDesc: "Complete entity relational blueprint mapping users, stores, listings, and orders.",
    content: `
      <p class="text-xs text-gray-600 mb-2">A clean Postgres SQL schema modeled for rapid index reading and flexible scaling:</p>
      <pre class="bg-gray-900 text-emerald-400 p-2 rounded text-[10px] overflow-x-auto whitespace-pre leading-relaxed">
-- USERS TABLE
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone VARCHAR(20) UNIQUE,
  email VARCHAR(100) UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- STORES TABLE
CREATE TABLE stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  slug VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  niche VARCHAR(50),
  whatsapp_number VARCHAR(20) NOT NULL,
  currency VARCHAR(10) DEFAULT 'NGN',
  custom_theme VARCHAR(30) DEFAULT 'emerald_classic',
  paystack_merchant_id VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- PRODUCTS TABLE
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID REFERENCES stores(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  category VARCHAR(50),
  image_url TEXT,
  description TEXT,
  in_stock BOOLEAN DEFAULT TRUE,
  position INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ORDERS / CART RECORDS
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID REFERENCES stores(id) ON DELETE SET NULL,
  buyer_name VARCHAR(100) NOT NULL,
  buyer_phone VARCHAR(20) NOT NULL,
  buyer_address TEXT,
  delivery_type VARCHAR(20) DEFAULT 'delivery',
  total_amount DECIMAL(12, 2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  items JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
      </pre>
    `
  },
  {
    id: "competitors",
    title: "8. SaaS Competitor Differentiation Matrix",
    icon: "TrendingUp",
    category: "vision",
    shortDesc: "How WhatsApp Store Builder wins over heavyweight alternatives.",
    content: `
      <p class="text-xs text-gray-600 mb-2">Traditional ecommerce platforms are too heavy, overly complex, and require formal bank setups. Let's look at the comparisons:</p>
      <div class="border border-gray-100 rounded overflow-hidden text-xs">
        <table class="w-full text-left">
          <thead class="bg-gray-100 font-bold border-b border-gray-200">
            <tr>
              <th class="p-2">Service</th>
              <th class="p-2">Complexity</th>
              <th class="p-2">Mobile Load</th>
              <th class="p-2">Core Focus</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50 text-gray-500">
            <tr>
              <td class="p-2 font-bold text-gray-800">Shopify</td>
              <td class="p-2">Extreme. Requires themes, taxes, credit cards setup.</td>
              <td class="p-2 text-red-500">Slow in Africa</td>
              <td class="p-2">US/Western standard checkout layouts.</td>
            </tr>
            <tr>
              <td class="p-2 font-bold text-gray-800">Selar.co</td>
              <td class="p-2">Medium. Focused on digital items and automated delivery.</td>
              <td class="p-2 text-amber-500">Average</td>
              <td class="p-2">Direct downloads & payment processor splits.</td>
            </tr>
            <tr>
              <td class="p-2 font-bold text-emerald-800">Our App</td>
              <td class="p-2 font-bold text-emerald-600">Zero effort. Built for WhatsApp links in minutes.</td>
              <td class="p-2 font-bold text-emerald-600">Instant (SPA)</td>
              <td class="p-2">Reducing repetitive seller chats into structured cart messages.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  }
];
