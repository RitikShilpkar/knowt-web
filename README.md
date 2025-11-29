# Knowt - Marketing Website

A beautiful, modern, premium-quality landing page for **Knowt** — an AI-powered study app that lets students chat with their PDFs, documents, and notes.

## 🎨 Design Overview

This website features a **clean, modern design** inspired by top startups like Notion, Duolingo, Quizlet, and Figma. It's built with:

- **Ultra-clean UI** with premium aesthetics
- **Mobile-first responsive design**
- **Smooth animations** using Framer Motion
- **Modern gradient backgrounds** and visual effects
- **Gen-Z friendly** design language

## 🚀 Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom brand colors)
- **Framer Motion** (animations)
- **Lucide React** (icons)

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
knowt-web/
├── app/
│   ├── layout.tsx          # Root layout with metadata & fonts
│   ├── page.tsx             # Main landing page
│   └── globals.css          # Global styles & Tailwind imports
├── components/
│   ├── Navbar.tsx           # Navigation bar with mobile menu
│   ├── Hero.tsx             # Hero section with CTA
│   ├── HowItWorks.tsx       # 3-step process section
│   ├── Features.tsx         # Feature grid (8 cards)
│   ├── FeatureCard.tsx     # Reusable feature card component
│   ├── DeepDive.tsx         # 4 detailed feature sections
│   ├── Testimonials.tsx     # Student testimonials grid
│   ├── DownloadCTA.tsx      # App download section
│   └── Footer.tsx           # Footer with links
├── public/                  # Static assets (images, icons)
├── tailwind.config.ts       # Tailwind config with brand colors
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies
```

## 🎨 Brand Colors

The website uses a custom color palette defined in `tailwind.config.ts`:

- **Primary Blue:** `#3A5AFF`
- **Primary Purple:** `#8E7CFF`
- **Primary Teal:** `#00D1C8`
- **Neutral Dark:** `#1C1C1E`
- **Neutral Light:** `#F4F4F5`
- **White:** `#FFFFFF`

## 📱 Sections

1. **Hero Section** - Eye-catching headline with gradient background
2. **How It Works** - 3-step process explanation
3. **Features Grid** - 8 core features in a card layout
4. **Deep Dive** - 4 detailed feature explanations with mockups
5. **Testimonials** - Student reviews and ratings
6. **Download CTA** - App Store & Google Play buttons
7. **Footer** - Links, social media, copyright

## 🖼️ Image & Illustration Suggestions

### Hero Section
- **Option 1:** Phone mockup showing Knowt's chat UI
- **Option 2:** Student illustration chatting with AI bubble
- **Option 3:** 3D illustration of documents transforming into AI

**Recommended Sources:**
- [Undraw.co](https://undraw.co) - Search "education", "study", "chat"
- [Storyset](https://storyset.com) - Animated illustrations
- [Sapiens](https://sapiens.ui8.net) - Premium illustrations
- Custom Figma designs matching the brand

### Feature Icons
- Use **Lucide React** icons (already integrated)
- For custom illustrations, create SVG files in `/public/icons/`

### Mockups
- Create phone/tablet mockups in Figma
- Export as PNG/SVG and place in `/public/mockups/`
- Recommended dimensions: 800x1600px (phone), 1200x800px (tablet)

## 🎯 SEO & Meta Tags

The website includes:
- ✅ Complete meta tags in `app/layout.tsx`
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card metadata
- ✅ Structured data ready for implementation

**To add Open Graph image:**
1. Create a 1200x630px image
2. Save as `/public/og-image.png`
3. The meta tags will automatically reference it

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms
```bash
npm run build
npm start
```

## 📝 Customization

### Update Colors
Edit `tailwind.config.ts` → `theme.extend.colors`

### Update Content
- **Hero:** Edit `components/Hero.tsx`
- **Features:** Edit `components/Features.tsx`
- **Testimonials:** Edit `components/Testimonials.tsx`

### Add Animations
All components use Framer Motion. Add animations by:
```tsx
import { motion } from 'framer-motion'

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>
```

## 🎨 Design Notes

### Typography
- **Headings:** Poppins (bold, large sizes)
- **Body:** Inter (regular, high readability)
- Fonts loaded via Next.js Google Fonts

### Spacing
- Consistent padding: `py-24 md:py-32` for sections
- Max width: `max-w-7xl` for content containers
- Mobile-first breakpoints: `sm:`, `md:`, `lg:`

### Animations
- Smooth scroll behavior
- Fade-in on scroll (using `whileInView`)
- Hover effects on interactive elements
- Floating animations for hero elements

## 🔧 Development

### Linting
```bash
npm run lint
```

### Type Checking
TypeScript is configured with strict mode. Check types:
```bash
npx tsc --noEmit
```

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ for Knowt**

