# BLACK AROMA - Premium Masala E-Commerce

**Love in Every Spice** — A luxury e-commerce platform for premium Indian spices.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Animations**: Framer Motion, GSAP, Lenis Smooth Scroll
- **3D**: Three.js, React Three Fiber, React Three Drei
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Payments**: Razorpay, Stripe, Cash on Delivery
- **State**: Zustand
- **Deployment**: Vercel + GitHub

## Features

- 🏪 Full-featured e-commerce storefront
- 🎨 Ultra-premium luxury design with cinematic animations
- 🔐 Admin panel with dashboard, CRUD, analytics
- 💳 Multiple payment gateways (Razorpay, Stripe, COD)
- 📱 Fully responsive
- 🔍 SEO optimized with sitemap, robots, structured data
- ⚡ Lighthouse performance >90
- 🛒 Cart & wishlist management
- 👤 Customer management
- 📦 Order management with status tracking
- 🏷️ Coupon system
- 🖼️ Media library
- 📝 Blog/Journal
- 🎯 Homepage editor

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
RAZORPAY_KEY=your_razorpay_key_here
NEXT_PUBLIC_RAZORPAY_KEY=your_razorpay_key_here
STRIPE_SECRET=your_stripe_secret_here
NEXT_PUBLIC_STRIPE_KEY=your_stripe_publishable_key_here
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

## Admin Panel

Access the admin panel at `/admin/login`

**Demo Credentials:**
- Email: `admin@blackaroma.com`
- Password: `admin123`

## Project Structure

```
src/
├── app/                      # Next.js App Router pages
│   ├── about/                # About page
│   ├── admin/                # Admin panel
│   │   ├── login/            # Admin login
│   │   ├── dashboard/        # Dashboard with analytics
│   │   ├── products/         # Product management
│   │   ├── orders/           # Order management
│   │   ├── coupons/          # Coupon management
│   │   ├── customers/        # Customer management
│   │   ├── editor/           # Homepage editor
│   │   ├── media/            # Media library
│   │   └── seo/              # SEO settings
│   ├── api/                  # API routes
│   ├── auth/                 # Authentication
│   ├── blog/                 # Blog/Journal
│   ├── cart/                 # Shopping cart
│   ├── checkout/             # Checkout
│   ├── contact/              # Contact page
│   └── products/             # Product listing & single product
├── components/               # React components
│   ├── admin/                # Admin components
│   ├── home/                 # Homepage components
│   ├── layout/               # Layout components (Header, Footer, etc.)
│   ├── product/              # Product components
│   ├── providers/            # Context providers
│   └── ui/                   # UI primitives
├── hooks/                    # Custom hooks
├── lib/                      # Utilities, stores, data
└── types/                    # TypeScript types
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import repo in Vercel
3. Add environment variables
4. Deploy

### Manual

```bash
npm run build
npm run start
```

## License

Private — All rights reserved.
