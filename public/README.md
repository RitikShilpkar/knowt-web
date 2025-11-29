# Public Assets Directory

This directory contains static assets for the Knowt website.

## Folder Structure

```
public/
├── icons/          # Custom SVG icons (if needed)
├── mockups/        # App screenshots and mockups
├── images/         # General images and illustrations
└── og-image.png    # Open Graph image (1200x630px)
```

## Required Assets

### 1. Open Graph Image
- **File:** `og-image.png`
- **Dimensions:** 1200x630px
- **Content:** Knowt logo + tagline + gradient background
- **Purpose:** Social media sharing preview

### 2. Hero Mockup
- **File:** `mockups/hero-phone.png` or `hero-phone.svg`
- **Dimensions:** 800x1600px (phone) or 1200x800px (landscape)
- **Content:** Knowt app interface mockup
- **Purpose:** Hero section visual

### 3. Feature Mockups (Optional)
- `mockups/chat-interface.png` - Chat with PDFs feature
- `mockups/ai-guide.png` - AI personality sliders
- `mockups/exam-prep.png` - Exam prep calendar
- `mockups/flashcards.png` - Flashcard interface

### 4. Grid Pattern (Optional)
- **File:** `grid.svg`
- **Purpose:** Background pattern for hero/CTA sections
- **Style:** Subtle dot grid or line grid

## Image Sources

### Free Illustration Resources
- [Undraw.co](https://undraw.co) - Search "education", "study", "chat"
- [Storyset](https://storyset.com) - Animated illustrations
- [Sapiens](https://sapiens.ui8.net) - Premium illustrations
- [Freepik](https://freepik.com) - Vectors and illustrations

### Mockup Tools
- [Figma](https://figma.com) - Design and export mockups
- [Mockup World](https://mockupworld.co) - Free device mockups
- [Angle](https://angle.sh) - 3D mockups

## Optimization

Before adding images:
1. **Compress PNGs:** Use [TinyPNG](https://tinypng.com)
2. **Convert to WebP:** Better compression for photos
3. **SVG for icons:** Scalable, small file size
4. **Lazy load:** Next.js Image component handles this

## Current Placeholders

The website currently uses:
- CSS gradients for backgrounds
- Emoji for avatars (testimonials)
- Placeholder divs for mockups
- Lucide React icons for features

Replace these with actual assets for production.

