import { TourStep } from './dashboardTypes';

export const STOCK_CREATIVE_IMAGES = [
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80'
];

export const BULK_TEMPLATES = [
  {
    name: "👗 Fashion & Apparel Boutique",
    id: "fashion",
    description: "Premium essentials for modern clothing & fashion stores.",
    items: [
      {
        title: "Bespoke Linen Dress",
        price: 15000,
        category: "Clothing",
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        description: "Elegant, lightweight organic linen dress designed for everyday comfort."
      },
      {
        title: "Classic Denim Jacket",
        price: 18500,
        category: "Clothing",
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
        description: "Vintage-washed sturdy denim jacket with signature button details."
      },
      {
        title: "Handcrafted Silk Scarf",
        price: 6500,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80",
        description: "Pure mulberry silk with vibrant organic dye patterns."
      },
      {
        title: "Premium Chelsea Boots",
        price: 29900,
        category: "Footwear",
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        description: "Water-resistant genuine suede leather boots with elastic side panels."
      }
    ]
  },
  {
    name: "🔌 Tech Essentials & Gadgets",
    id: "tech",
    description: "Must-have smart devices and charging accessories.",
    items: [
      {
        title: "Pro Wireless Earbuds",
        price: 22000,
        category: "Audio",
        imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
        description: "Active noise cancellation, deep bass, and 30-hour total battery life."
      },
      {
        title: "Smart Sports Watch Active",
        price: 35000,
        category: "Wearables",
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
        description: "Real-time heart rate tracking, oxygen sensor, and built-in workout modes."
      },
      {
        title: "Fast GaN Wall Charger 65W",
        price: 8500,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        description: "Ultra-compact Gallium Nitride tech with dual USB-C ports."
      },
      {
        title: "Aluminum Phone & Tablet Stand",
        price: 4800,
        category: "Accessories",
        imageUrl: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80",
        description: "Fully adjustable multi-angle stand with soft anti-slip silicone pads."
      }
    ]
  },
  {
    name: "💄 Cosmetics & Personal Care",
    id: "beauty",
    description: "Daily self-care, skincare serums, and premium cosmetics.",
    items: [
      {
        title: "Hyaluronic Acid Glow Serum",
        price: 9500,
        category: "Skincare",
        imageUrl: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
        description: "Provides multi-depth hydration and visible plumping for all skin types."
      },
      {
        title: "Matte Liquid Lipstick Set",
        price: 11000,
        category: "Makeup",
        imageUrl: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=80",
        description: "Smudge-proof, highly pigmented liquid lipsticks in 4 signature shades."
      },
      {
        title: "Volcanic Clay Detox Mask",
        price: 7200,
        category: "Skincare",
        imageUrl: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=600&q=80",
        description: "Sourced from real volcanic minerals, deep-cleans pores and brightens tone."
      },
      {
        title: "Nourishing Night Face Cream",
        price: 13500,
        category: "Skincare",
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        description: "Infused with peptide complex and shea butter for intense overnight cell repair."
      }
    ]
  },
  {
    name: "🍪 Food, Bakery & Pantry",
    id: "food",
    description: "Delicious gourmet food items, spices, and baked goods.",
    items: [
      {
        title: "Gourmet Chocolate Chip Cookies",
        price: 3200,
        category: "Bakery",
        imageUrl: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=600&q=80",
        description: "Freshly baked daily with real dark chocolate chunks and sea salt flakes."
      },
      {
        title: "Honey Roasted Cashew Nuts",
        price: 4500,
        category: "Pantry",
        imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
        description: "Honey-glazed organic cashews roasted to golden crispy deliciousness."
      },
      {
        title: "Premium Herbal Tea Blend",
        price: 3900,
        category: "Beverages",
        imageUrl: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=600&q=80",
        description: "Calming blend of organic lavender, wild chamomile flowers, and lemongrass."
      },
      {
        title: "Signature Hot Chili Sauce",
        price: 2500,
        category: "Pantry",
        imageUrl: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=600&q=80",
        description: "Spicy and tangy habanero-infused chili hot sauce, small-batch crafted."
      }
    ]
  }
];

export const TOUR_STEPS: TourStep[] = [
  {
    title: "🚀 Welcome to your Vendorkit Dashboard!",
    description: "Let's take a quick 1-minute guided tour through the core features designed to automate and scale your WhatsApp business.",
    tab: "overview",
    badge: "Getting Started"
  },
  {
    title: "📈 Real-Time Order & Sales Analytics",
    description: "View dynamic performance analytics such as Store Views, Incoming Cart Clicks, and Awaiting Chat checkout states. Filters by custom timeline ranges.",
    tab: "overview",
    badge: "Dashboard Analytics"
  },
  {
    title: "🛍️ Fast Mapped Storefront Catalog",
    description: "No more sending long PDFs in chat! Create item categories, list brand-new products with images, set custom prices, or toggle items out-of-stock with one click.",
    tab: "inventory",
    badge: "Catalog Manager"
  },
  {
    title: "📦 Structured Incoming Order Tickets",
    description: "Track checkouts in real-time. Copy automated order details directly, dispatch order packages, and update customer ticket workflows easily.",
    tab: "orders",
    badge: "Order Pipeline"
  },
  {
    title: "✨ Instant AI Status Copywriting",
    description: "Automatically generate catchy WhatsApp Status captions, promotional copy, and product highlights using our embedded AI template engine.",
    tab: "ai_magic",
    badge: "AI Auto-Writer"
  },
  {
    title: "📣 SME Viral Rocket Marketing",
    description: "Squeeze massive virality out of your store! Create high-resolution tabletop display posters for cashier desks, customize gorgeous Instagram story flyers, or broadcast grand launch coupons in 1 tap.",
    tab: "viral_launch",
    badge: "Viral Growth Suite"
  },
  {
    title: "💎 Pro Strategy & ROI Center",
    description: "Upgrade to the Pro tier for unlimited products and advanced tools. Calculate custom savings to visualize why our pricing is optimized for small merchants.",
    tab: "billing",
    badge: "Pro Plan Perks"
  }
];
