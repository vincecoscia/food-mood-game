# 🍽️ What Are We Craving?

A couples' game to discover what you're *really* hungry for. No more "I don't know, what do you want?" — this app digs into how you're feeling to find the perfect meal for both of you.

![Game Preview](preview.png)

## The Problem

You're hungry. Your partner is hungry. Neither of you can decide what to eat. You go back and forth:
- "What do you want?"
- "I don't know, what do you want?"
- "I'm fine with anything"
- "Me too"

*45 minutes later, you're still hungry and slightly annoyed.*

## The Solution

This game asks **11 evocative questions** that tap into what you're actually craving — not just "pizza or tacos" but the deeper feelings:

- 🪫 How does your body feel? (Depleted, restless, balanced, celebratory)
- 🫂 What does your soul need? (Comfort, adventure, simplicity, indulgence)  
- ♨️ What temperature? (Steaming hot, warm cozy, room temp, cool fresh)
- 🍟 What texture? (Crunchy, chewy, creamy, saucy, tender)
- 🧈 What flavors? (Umami, tangy, rich, spicy, herby, sweet-savory)
- And more...

Each person answers independently (no peeking!), then the app:

1. **Shows a breakdown** of what each person was craving
2. **Compares your answers** to show where you aligned and differed
3. **Delivers a verdict** with a meal that satisfies both of you
4. **Sells you on it** with an evocative description that makes you go "yes, THAT"

## Features

- 📱 Mobile-first, works great on phones
- 👥 Two-player mode with "pass the phone" handoff
- 🎯 Smart matching algorithm considers ~50 different meals
- 📊 Compatibility percentage and breakdown
- 🎲 "Surprise Us" button for when you still can't decide
- ✨ Beautiful, warm UI with smooth transitions

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/food-mood-game.git
cd food-mood-game

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open http://localhost:5173 and start playing!

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder, ready to deploy anywhere static sites are hosted (Vercel, Netlify, GitHub Pages, etc.).

## How It Works

### The Questions

The game asks about:

| Category | Questions |
|----------|-----------|
| **Your State** | Body energy, soul needs |
| **The Food** | Temperature, texture, richness |
| **Flavors** | Flavor profile (umami, tangy, spicy, etc.) |
| **Building Blocks** | Carb preference, protein preference |
| **The Experience** | Eating style, effort level |
| **The Vibe** | Overall mood/scene |

### The Algorithm

Each meal in the database is tagged with attributes that match question answers. The scoring:

- **+15 points** when both players agree AND the meal matches
- **+5 points** for each individual match
- **+10-20 bonus** for matching on high-priority questions (emotional state, texture, flavor)
- **Dealbreaker** if neither player's effort level works for the meal

### The Pitch

Every meal comes with an evocative description designed to *convince* you. Not just "ramen" but:

> "A cloud of aromatic steam rises from your bowl. Rich, porky broth with that deep miso funk. Springy noodles you slurp without apology. A jammy soft-boiled egg splits open, its golden yolk enriching every bite..."

## Customization

### Adding Meals

Edit `src/FoodMoodGame.jsx` and add to the `mealDatabase` array:

```javascript
{
  name: "Your Meal Name",
  pitch: "An evocative 3-4 sentence description...",
  tags: ['comfort', 'hot_steaming', 'creamy', ...],
  effort: ['zero', 'pickup', 'quick_cook'],
  image: '🍲'
}
```

### Tag Reference

**Energy:** `depleted`, `restless`, `neutral`, `celebratory`

**Emotional:** `comfort`, `adventure`, `simplicity`, `indulgence`

**Temperature:** `hot_steaming`, `warm_cozy`, `room_temp`, `cool_fresh`

**Texture:** `crispy`, `chewy`, `creamy`, `saucy`, `tender`

**Richness:** `light`, `balanced`, `substantial`, `decadent`

**Flavor:** `savory_umami`, `bright_acidic`, `rich_fatty`, `spicy_warming`, `fresh_herby`, `sweet_savory`

**Carbs:** `bread`, `noodles`, `rice`, `potato`, `none`, `tortilla`

**Protein:** `red_meat`, `poultry`, `seafood`, `plant`, `eggs`, `mixed`

**Eating Style:** `utensils`, `handheld`, `shared`, `bowl`, `messy`

**Effort:** `zero`, `pickup`, `quick_cook`, `cook_together`, `dine_out`

**Vibe:** `rainy_window`, `summer_patio`, `dinner_party`, `late_night`, `sunday_morning`, `adventure`

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling

## License

MIT — do whatever you want with it!

## Credits

Built with ❤️ for hungry couples everywhere.
