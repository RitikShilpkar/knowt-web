# Knowt Website - Design Documentation

## 🎨 Design Philosophy

The Knowt marketing website is designed to feel **premium, modern, and student-friendly**. It combines:

- **Clean minimalism** (like Notion)
- **Playful energy** (like Duolingo)
- **Educational clarity** (like Quizlet)
- **Modern aesthetics** (like Figma)

## 📐 Visual Hierarchy

### Typography Scale
- **H1 (Hero):** 4xl → 7xl (responsive)
- **H2 (Sections):** 3xl → 5xl
- **H3 (Subsections):** 2xl → 4xl
- **Body:** Base (16px) → XL (20px)
- **Small:** SM (14px)

### Spacing System
- **Section Padding:** 24 (mobile) → 32 (desktop)
- **Component Gap:** 6 → 8 → 12 (responsive)
- **Container Max Width:** 7xl (1280px)

## 🎨 Color Usage

### Primary Colors
- **Electric Blue (#3A5AFF):** Primary CTAs, links, accents
- **Purple (#8E7CFF):** Secondary accents, gradients
- **Teal (#00D1C8):** Tertiary accents, highlights

### Gradient Combinations
1. **Hero Gradient:** Blue → Purple → Teal (full spectrum)
2. **Soft Gradient:** Blue → Purple (subtle sections)
3. **Feature Gradients:** Rotating between all three colors

### Neutral Usage
- **Dark (#1C1C1E):** Primary text, backgrounds
- **Light (#F4F4F5):** Section backgrounds, cards
- **White (#FFFFFF):** Main background, card surfaces

## 🖼️ Component Design Patterns

### Cards
- **Border Radius:** 2xl (16px) or 3xl (24px)
- **Shadow:** `shadow-md` → `shadow-xl` on hover
- **Padding:** 6 → 8 (responsive)

### Buttons
- **Primary:** Gradient background, white text, rounded-full
- **Secondary:** White/transparent background, border, rounded-full
- **Hover:** Scale 1.05, enhanced shadow

### Icons
- **Size:** 5 → 7 (responsive)
- **Container:** Gradient background, rounded-xl
- **Spacing:** Consistent 4-unit spacing

## ✨ Animation Strategy

### Entrance Animations
- **Fade + Slide Up:** Most content sections
- **Stagger:** Feature grids (0.1s delay per item)
- **Scale:** Icons and buttons

### Interactive Animations
- **Hover:** Scale (1.05), shadow enhancement, color transitions
- **Tap:** Scale (0.95) for tactile feedback
- **Scroll:** `whileInView` triggers for performance

### Background Animations
- **Floating Elements:** 6-10s infinite loops
- **Pulse:** Slow, subtle (4s duration)
- **Gradient Shifts:** Opacity changes for depth

## 📱 Responsive Breakpoints

- **Mobile:** < 640px (default)
- **Tablet:** 640px+ (sm:)
- **Desktop:** 768px+ (md:)
- **Large Desktop:** 1024px+ (lg:)

### Mobile-First Approach
- All styles start mobile
- Progressive enhancement for larger screens
- Touch-friendly targets (min 44x44px)

## 🎯 Section-by-Section Design

### 1. Navbar
- **Fixed position** with backdrop blur on scroll
- **Logo:** Gradient K in speech bubble
- **Links:** Smooth scroll, hover underline
- **Mobile:** Hamburger menu with slide animation

### 2. Hero
- **Full viewport height** with gradient background
- **Animated background elements** (floating orbs)
- **Centered content** with large typography
- **Dual CTAs:** Primary (Download) + Secondary (Demo)
- **Phone mockup placeholder** (replace with actual design)

### 3. How It Works
- **Light background** for contrast
- **3-column grid** (stacks on mobile)
- **Numbered badges** on cards
- **Connecting line** (desktop only)

### 4. Features Grid
- **4-column grid** (2 on tablet, 1 on mobile)
- **Gradient icons** rotating colors
- **Hover lift effect** (-8px translate)
- **Consistent card heights**

### 5. Deep Dive
- **Alternating layout** (left/right)
- **Large mockup placeholders**
- **Feature lists** with checkmarks
- **Gradient badges** for subtitles

### 6. Testimonials
- **2-column grid** (1 on mobile)
- **Quote icons** for visual interest
- **Star ratings** displayed
- **Avatar placeholders** (emoji for now)

### 7. Download CTA
- **Gradient background** matching hero
- **Centered content**
- **App Store buttons** with icons
- **Trust indicators** (rating, users)

### 8. Footer
- **Dark background** for contrast
- **5-column grid** (stacks on mobile)
- **Social icons** with hover effects
- **Minimal, clean layout**

## 🖼️ Illustration & Image Guidelines

### Hero Section
**Recommended:**
- Phone mockup showing Knowt chat interface
- Student illustration with AI bubble
- 3D render of documents → AI transformation

**Dimensions:** 1200x800px (desktop), 800x600px (mobile)
**Format:** PNG with transparency or SVG

### Feature Mockups
**Recommended:**
- Chat interface screenshots
- AI personality slider UI
- Exam prep calendar view
- Flashcard flip animation

**Dimensions:** 600x400px per mockup
**Style:** Consistent with app design

### Icons
- Use **Lucide React** for consistency
- Custom icons: SVG format, 24x24px base size
- Gradient backgrounds for visual interest

## 🎨 Logo Concepts

The website uses a simple **"K" in a speech bubble** design. For production:

1. **Speech Bubble K** (current)
2. **Notebook + Chat** (alternative)
3. **Brain + Spark** (alternative)
4. **Pen-stroke K** (minimal)

## 📊 Performance Considerations

- **Lazy loading** for images
- **Optimized animations** (GPU-accelerated)
- **Code splitting** via Next.js
- **Font optimization** via next/font

## 🔄 Future Enhancements

1. **Dark mode** toggle
2. **Interactive demo** embed
3. **Video backgrounds** for hero
4. **Parallax scrolling** effects
5. **Micro-interactions** on hover
6. **Loading states** for CTAs

---

**Design System Version:** 1.0  
**Last Updated:** 2024

