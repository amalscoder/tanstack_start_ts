# Syrian House - Restaurant Website

A modern restaurant website built with TanStack Start, featuring a full menu, reservation system, and menu filtering capabilities.

## ✨ Features

- **Responsive Design** - Beautiful mobile-first layout with modern aesthetics
- **Full Menu** - Browsable menu with 8 categories and 60+ dishes
- **Menu Filtering** - Search and filter by dietary preferences (vegetarian, vegan, gluten-free, halal, spicy)
- **Reservation System** - Book tables online with date/time selection and availability tracking
- **Dietary Options** - Comprehensive dietary restriction handling
- **Reviews Section** - Customer testimonials and 4.8★ ratings
- **Arabic Support** - Bilingual content with proper typography
- **SEO Optimized** - Meta tags, Open Graph, and structured data

## 🚀 Tech Stack

- **Framework**: TanStack Start + React 19
- **Styling**: Tailwind CSS 4 with oklch color system
- **Routing**: TanStack Router
- **Forms**: React Hook Form + Zod validation
- **UI Components**: Radix UI primitives
- **State Management**: TanStack Query (React Query)
- **Icons**: Lucide React
- **Notifications**: Sonner toast notifications
- **Type Safety**: TypeScript

## 📋 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/amalscoder/tanstack_start_ts.git
cd tanstack_start_ts

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📁 Project Structure

```
src/
├── routes/                # Page routes
│   ├── __root.tsx        # Root layout
│   └── index.tsx         # Home page
├── components/           # Reusable components
│   ├── MenuFilter.tsx    # Menu filtering UI
│   └── ReservationModal.tsx # Reservation form
├── lib/                  # Utilities and helpers
│   ├── reservation.ts    # Reservation logic
│   ├── menu-items.ts     # Menu metadata
│   └── lovable-error-reporting.ts
├── types/               # TypeScript definitions
│   └── reservation.ts    # Reservation types
├── assets/              # Images
└── styles.css           # Global styles
```

## 🎨 Features Detail

### Menu Filtering
- **Search**: Real-time search through menu items
- **Dietary Filters**: 
  - Vegetarian
  - Vegan
  - Gluten-free
  - Halal
  - Spicy
- **Smart Filtering**: Items must match ALL selected dietary filters
- **Active Indicators**: Visual display of active filters with clear buttons
- **No Results Handling**: Helpful message when no items match filters

### Reservation System
- **Date Selection**: Book up to 3 months in advance
- **Smart Time Slots**: 
  - Opens 5 PM, closes 11:30 PM
  - 30-minute intervals
  - Automatic conflict detection
- **Guest Management**: Support for 1-12 guests
- **Seating Options**:
  - Open table (communal atmosphere)
  - Private family booth (intimate setting)
- **Dietary Tracking**: Record guest dietary restrictions
- **Special Requests**: Notes field for birthday celebrations, allergies, etc.
- **Validation**: Full form validation with helpful error messages
- **Persistence**: Reservations stored in localStorage
- **Notifications**: Toast confirmation with reservation details

## 🎯 Menu Categories

1. **Cold Starters** - Hummus, moutabal, vine leaves, halloumi
2. **Hot Starters** - Falafel, shawarma, foul, batata harra
3. **Charcoal Grill** - Lamb chops, kofta, shish taouk, chicken
4. **Lamb & Chicken Dishes** - Lamb mandi, shoulder, kofta b'siniyah
5. **Seafood** - Sea bass, salmon fillet
6. **Salads & Sides** - Fattoush, tabbouleh, rice, bread
7. **Wraps & Shawarma** - Various shawarma and wrap options
8. **Desserts & Drinks** - Knafeh, baklava, Arabic coffee, fresh juices

## 🎨 Design System

### Color Palette (oklch)
- **Cream**: `oklch(0.97 0.012 75)` - Background
- **Ink**: `oklch(0.18 0.022 38)` - Dark text
- **Brass**: `oklch(0.72 0.13 75)` - Accent color
- **Spice**: `oklch(0.48 0.18 38)` - Highlight color

### Typography
- **Display**: Cormorant Garamond (elegant headings)
- **Body**: Inter (modern sans-serif)
- **Arabic**: Amiri (traditional serif for Arabic)

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect TanStack Start and configure build settings
5. Click Deploy

```bash
# Or deploy via CLI
npm i -g vercel
vercel
```

## 📞 Restaurant Info

**Syrian House** - بيت الشام

📍 **Address**  
392 Coventry Rd, Small Heath  
Birmingham B10 0UF, UK

📱 **Phone**  
0121 448 5575

⏰ **Hours**  
Open daily until 11:30 PM

💰 **Price Range**  
£10–20 per person

✅ **Certifications**  
Halal • Vegan options available

⭐ **Rating**  
4.8/5 from 1,001+ Google reviews

## 🔐 Data Storage

- Reservations are stored in browser's localStorage
- No backend server required
- Data persists across sessions
- Perfect for development and small-scale deployments

## 📝 Customization

### Add Menu Items
Edit `src/lib/menu-items.ts` and add entries to `MENU_ITEM_METADATA`

### Change Colors
Modify CSS variables in `src/styles.css` `:root` section

### Update Restaurant Info
Edit the `Visit` component in `src/routes/index.tsx`

## 🐛 Troubleshooting

### Reservation Modal doesn't appear
- Clear browser cache
- Check browser console for errors
- Ensure all imports are correct

### Menu filters not working
- Verify menu item names match exactly in metadata
- Check browser localStorage isn't full
- Try clearing filters and reloading

### Styling issues
- Ensure Tailwind CSS is properly installed
- Check that `src/styles.css` is imported in root layout
- Verify oklch color support (modern browsers required)

## 📄 License

MIT License - feel free to use this project for commercial purposes

## 🙏 Credits

Built with TanStack Start, Tailwind CSS, Radix UI, and love for authentic Syrian cuisine.

---

**Ready to serve great food and great experiences! 🍽️**