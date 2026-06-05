# Stackora Labs Website

Professional SaaS development studio website. Built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository** (if applicable)
```bash
cd stackora-labs
npm install
```

2. **Install shadcn/ui components**
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card badge input textarea select checkbox dropdown-menu sheet
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
```

4. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with navigation & footer
│   ├── page.tsx                # Homepage
│   ├── globals.css             # Global styles
│   ├── marketplace/
│   │   └── page.tsx            # Marketplace page
│   ├── how-it-works/
│   │   └── page.tsx            # Process explanation
│   ├── about/
│   │   └── page.tsx            # Team & company info
│   ├── contact/
│   │   └── page.tsx            # Contact form
│   └── start-project/
│       └── page.tsx            # Project registration form
├── components/
│   ├── Navigation.tsx          # Header navigation
│   └── Footer.tsx              # Footer component
public/                         # Static assets
tailwind.config.ts              # Tailwind configuration
tsconfig.json                   # TypeScript configuration
```

## 🎨 Design System

### Color Palette
- **Navy** (Primary): `#0a0d12` - `#1a2a3d`
- **Teal** (Secondary): `#14c7bb` - `#0a7c78`
- **Lime** (Accent): `#84d616` - `#a0ff44`

### Tailwind Classes
- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary outline button
- `.btn-ghost` - Ghost/transparent button
- `.gradient-text` - Gradient text effect
- `.section-container` - Max-width container with padding

## 🛠️ Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS
- **React Hook Form** - Form state management
- **Lucide React** - Icon library
- **shadcn/ui** - Component library

## 📄 Pages

### Homepage (`/`)
Hero section, stats, services showcase, process overview, testimonials, and CTA

### Marketplace (`/marketplace`)
Product grid with search and category filters, ratings, and purchase buttons

### How It Works (`/how-it-works`)
Detailed 4-phase development process with timeline and principles

### About Us (`/about`)
Company story, team members, values, statistics, and trust signals

### Contact (`/contact`)
Contact form, multiple contact methods, WhatsApp integration, and FAQ

### Start Project (`/start-project`)
Multi-step project registration form with client info and project brief

## 🔧 Configuration Files

### tailwind.config.ts
Extends Tailwind with custom color palette and animations. All colors are defined for the Stackora Labs brand.

### tsconfig.json
TypeScript configuration with path aliases (`@/*` maps to `src/`).

### postcss.config.js
PostCSS configuration for Tailwind CSS processing.

### next.config.js
Next.js configuration with React strict mode enabled.

## 📦 Building for Production

```bash
npm run build
npm start
```

The production build will be optimized and ready for deployment.

## 🚀 Deployment

This project is ready to deploy on:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- **Docker**
- Any Node.js hosting

### Vercel Deployment
```bash
npm install -g vercel
vercel
```

## 🎯 Features

✅ Fully responsive design  
✅ Dark theme with Stackora Labs brand colors  
✅ TypeScript for type safety  
✅ SEO optimized with meta tags  
✅ Google Fonts integration  
✅ Smooth animations and transitions  
✅ Contact forms with validation  
✅ WhatsApp integration  
✅ Mobile-first navigation  
✅ Production-ready code  

## 🔐 Environment Variables

See `.env.example` for all available configuration options.

Key variables:
- `NEXT_PUBLIC_APP_URL` - Your domain
- `NEXT_PUBLIC_CONTACT_EMAIL` - Email for contact form
- `NEXT_PUBLIC_WHATSAPP_NUMBER` - WhatsApp link

## 📝 Customization

### Change Contact Information
Update in:
- `src/components/Footer.tsx`
- `src/app/contact/page.tsx`
- `.env.local`

### Modify Colors
Edit color values in `tailwind.config.ts` under the `colors` theme extension.

### Update Content
All page content is in respective `page.tsx` files. Simply edit the JSX to customize text, images, and sections.

## ✉️ Support

For questions or issues, contact: hello@stackoralabs.com

---

**Built by Stackora Labs** - Your idea. Our Stack. Shipped.
