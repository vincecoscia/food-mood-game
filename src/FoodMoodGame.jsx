import React, { useState } from 'react';

const FoodMoodDeep = () => {
  const [gameState, setGameState] = useState('start');
  const [player1Answers, setPlayer1Answers] = useState({});
  const [player2Answers, setPlayer2Answers] = useState({});
  const [currentPlayer, setCurrentPlayer] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [result, setResult] = useState(null);
  const [showingPlayer2Start, setShowingPlayer2Start] = useState(false);
  const [generatedMeal, setGeneratedMeal] = useState(null);
  const [resultsPage, setResultsPage] = useState('breakdown'); // 'breakdown' or 'verdict'

  const questions = [
    {
      id: 'energy',
      question: "Close your eyes. How does your body feel right now?",
      subtext: "Not what you think you should eat - how do you actually feel?",
      category: "Your State",
      options: [
        { 
          value: 'depleted', 
          emoji: '🪫',
          label: 'Running on empty',
          desc: 'Tired, drained, need to be replenished and restored'
        },
        { 
          value: 'restless', 
          emoji: '⚡',
          label: 'Buzzing with energy',
          desc: 'Wired, maybe a little anxious, need something grounding'
        },
        { 
          value: 'neutral', 
          emoji: '😌',
          label: 'Pretty balanced',
          desc: 'Calm, steady, open to whatever sounds good'
        },
        { 
          value: 'celebratory', 
          emoji: '✨',
          label: 'Ready to enjoy life',
          desc: 'Good mood, want to lean into pleasure tonight'
        }
      ]
    },
    {
      id: 'emotional',
      question: "What does your soul need tonight?",
      subtext: "Food is more than fuel. What are you really hungry for?",
      category: "Your State",
      options: [
        { 
          value: 'comfort', 
          emoji: '🫂',
          label: 'A warm hug',
          desc: 'Something that feels like being taken care of, like home'
        },
        { 
          value: 'adventure', 
          emoji: '🗺️',
          label: 'A little escape',
          desc: 'Transport me somewhere, give me something different'
        },
        { 
          value: 'simplicity', 
          emoji: '🍃',
          label: 'Peace and simplicity',
          desc: 'Nothing complicated, just clean and satisfying'
        },
        { 
          value: 'indulgence', 
          emoji: '👑',
          label: 'To be spoiled',
          desc: 'Treat myself, no guilt, maximum pleasure'
        }
      ]
    },
    {
      id: 'temperature',
      question: "Imagine the perfect bite. What temperature is it?",
      subtext: "Feel it in your mouth right now...",
      category: "The Food",
      options: [
        { 
          value: 'hot_steaming', 
          emoji: '♨️',
          label: 'Steaming hot',
          desc: 'Steam rising, warming you from the inside, maybe a broth or melted cheese'
        },
        { 
          value: 'warm_cozy', 
          emoji: '🥧',
          label: 'Warm and cozy',
          desc: 'Comforting warmth, like something fresh from the oven'
        },
        { 
          value: 'room_temp', 
          emoji: '🥪',
          label: 'Room temperature',
          desc: 'No temperature shock, maybe handheld, easy eating'
        },
        { 
          value: 'cool_fresh', 
          emoji: '🥒',
          label: 'Cool and refreshing',
          desc: 'Crisp, bright, clean - like a reset button'
        }
      ]
    },
    {
      id: 'texture_craving',
      question: "Your mouth is craving a specific feeling. What is it?",
      subtext: "Don't think - just feel what your jaw wants to do",
      category: "The Food",
      options: [
        { 
          value: 'crispy', 
          emoji: '🍟',
          label: 'CRUNCH',
          desc: 'Shatter, snap, that satisfying crispy sound in your head'
        },
        { 
          value: 'chewy', 
          emoji: '🥯',
          label: 'Chewy & substantial',
          desc: 'Something to really sink your teeth into, satisfying resistance'
        },
        { 
          value: 'creamy', 
          emoji: '🍦',
          label: 'Creamy & smooth',
          desc: 'Velvet on your tongue, rich and coating'
        },
        { 
          value: 'saucy', 
          emoji: '🍝',
          label: 'Saucy & slurpable',
          desc: 'Drippy, messy, something you need napkins for'
        },
        { 
          value: 'tender', 
          emoji: '🍖',
          label: 'Melt-in-your-mouth tender',
          desc: 'Fall-apart soft, barely need to chew, luxurious'
        }
      ]
    },
    {
      id: 'richness',
      question: "How heavy do you want to feel after?",
      subtext: "Be honest - sometimes you want that food coma",
      category: "The Food",
      options: [
        { 
          value: 'light', 
          emoji: '🎈',
          label: 'Light as air',
          desc: 'Satisfied but energized, could go for a walk after'
        },
        { 
          value: 'balanced', 
          emoji: '⚖️',
          label: 'Pleasantly full',
          desc: 'Content, comfortable, hit the spot without overdoing it'
        },
        { 
          value: 'substantial', 
          emoji: '🛋️',
          label: 'Fully satisfied',
          desc: 'That deep satisfaction, ready to sink into the couch'
        },
        { 
          value: 'decadent', 
          emoji: '😴',
          label: 'Blissfully stuffed',
          desc: 'Food coma incoming and I\'m here for it'
        }
      ]
    },
    {
      id: 'flavor_mood',
      question: "What flavor story are you in the mood for?",
      subtext: "Not a cuisine - a feeling on your tongue",
      category: "Flavors",
      options: [
        { 
          value: 'savory_umami', 
          emoji: '🍄',
          label: 'Deep & savory',
          desc: 'Umami bomb, rich, meaty depth even if no meat, satisfying'
        },
        { 
          value: 'bright_acidic', 
          emoji: '🍋',
          label: 'Bright & tangy',
          desc: 'Citrus, vinegar, pickled things, wake up your mouth'
        },
        { 
          value: 'rich_fatty', 
          emoji: '🧈',
          label: 'Rich & indulgent',
          desc: 'Butter, cream, cheese, oil - luxurious coating'
        },
        { 
          value: 'spicy_warming', 
          emoji: '🌶️',
          label: 'Spicy & warming',
          desc: 'Heat that builds, warming from the inside, tingly lips'
        },
        { 
          value: 'fresh_herby', 
          emoji: '🌿',
          label: 'Fresh & herby',
          desc: 'Green, aromatic, like eating a garden'
        },
        { 
          value: 'sweet_savory', 
          emoji: '🍯',
          label: 'Sweet meets savory',
          desc: 'That perfect balance, caramelized, glazed, complex'
        }
      ]
    },
    {
      id: 'carb_situation',
      question: "What's your carb fantasy right now?",
      subtext: "The foundation of the meal - what's calling to you?",
      category: "Building Blocks",
      options: [
        { 
          value: 'bread', 
          emoji: '🥖',
          label: 'Fresh bread',
          desc: 'Crusty, soft inside, maybe toasted, soaking up flavors'
        },
        { 
          value: 'noodles', 
          emoji: '🍜',
          label: 'Noodles or pasta',
          desc: 'Twirling, slurping, carbs wrapped in sauce'
        },
        { 
          value: 'rice', 
          emoji: '🍚',
          label: 'Rice',
          desc: 'Fluffy, sticky, fried - the perfect canvas'
        },
        { 
          value: 'potato', 
          emoji: '🥔',
          label: 'Potatoes',
          desc: 'Crispy, mashed, roasted, loaded - ultimate comfort'
        },
        { 
          value: 'none', 
          emoji: '🥗',
          label: 'Skip the carbs',
          desc: 'Protein and veg focused, keeping it light'
        },
        { 
          value: 'tortilla', 
          emoji: '🫓',
          label: 'Wrapped in something',
          desc: 'Tortilla, pita, wrap - handheld and contained'
        }
      ]
    },
    {
      id: 'protein_desire',
      question: "Close your eyes and picture the protein on your plate...",
      subtext: "What do you see? What do you smell?",
      category: "Building Blocks",
      options: [
        { 
          value: 'red_meat', 
          emoji: '🥩',
          label: 'Red meat',
          desc: 'Beef, lamb, pork - rich, iron-y, substantial'
        },
        { 
          value: 'poultry', 
          emoji: '🍗',
          label: 'Chicken or turkey',
          desc: 'Familiar, versatile, crispy skin maybe?'
        },
        { 
          value: 'seafood', 
          emoji: '🦐',
          label: 'From the sea',
          desc: 'Fish, shrimp, scallops - light, briny, delicate'
        },
        { 
          value: 'plant', 
          emoji: '🌱',
          label: 'Plant-based',
          desc: 'Beans, tofu, tempeh, vegetables as the star'
        },
        { 
          value: 'eggs', 
          emoji: '🍳',
          label: 'Eggs',
          desc: 'Runny yolk, scrambled, any form - breakfast energy'
        },
        { 
          value: 'mixed', 
          emoji: '🍱',
          label: 'A little of everything',
          desc: 'Variety plate, small bites of different things'
        }
      ]
    },
    {
      id: 'eating_style',
      question: "How do you want to eat tonight?",
      subtext: "The ritual matters as much as the food",
      category: "The Experience",
      options: [
        { 
          value: 'utensils', 
          emoji: '🍽️',
          label: 'Proper sit-down',
          desc: 'Plates, forks, napkins - a real meal moment'
        },
        { 
          value: 'handheld', 
          emoji: '🌯',
          label: 'With my hands',
          desc: 'Grab and bite, casual, primal satisfaction'
        },
        { 
          value: 'shared', 
          emoji: '🫕',
          label: 'Sharing plates',
          desc: 'Pick at things together, tapas style, communal'
        },
        { 
          value: 'bowl', 
          emoji: '🥣',
          label: 'From a bowl',
          desc: 'Curled up, spoon in hand, cozy bowl situation'
        },
        { 
          value: 'messy', 
          emoji: '🦀',
          label: 'Gloriously messy',
          desc: 'Bibs, wet wipes, sauce on my chin - worth it'
        }
      ]
    },
    {
      id: 'effort_reality',
      question: "Real talk: what's the maximum effort tonight?",
      subtext: "No judgment - be honest about your energy",
      category: "The Experience",
      options: [
        { 
          value: 'zero', 
          emoji: '📱',
          label: 'Delivered to my couch',
          desc: 'I am not moving. Someone bring it to me.'
        },
        { 
          value: 'pickup', 
          emoji: '🚗',
          label: 'I can drive and grab it',
          desc: 'Quick pickup, maybe 15-20 min round trip max'
        },
        { 
          value: 'quick_cook', 
          emoji: '⏱️',
          label: '20 minutes of cooking',
          desc: 'Something fast, minimal dishes, easy cleanup'
        },
        { 
          value: 'cook_together', 
          emoji: '👩‍🍳',
          label: 'Let\'s cook together',
          desc: 'Make it an activity, glass of wine, music on'
        },
        { 
          value: 'dine_out', 
          emoji: '🪑',
          label: 'Go out somewhere',
          desc: 'Get dressed, sit at a table, make it a thing'
        }
      ]
    },
    {
      id: 'wildcard',
      question: "One final vibe check. Pick the image that speaks to you:",
      subtext: "Don't overthink it - go with your gut",
      category: "The Vibe",
      options: [
        { 
          value: 'rainy_window', 
          emoji: '🌧️',
          label: 'Rain on the window',
          desc: 'Cozy inside, something warming, nesting vibes'
        },
        { 
          value: 'summer_patio', 
          emoji: '☀️',
          label: 'Summer patio',
          desc: 'Light, bright, refreshing, maybe a cold drink'
        },
        { 
          value: 'dinner_party', 
          emoji: '🕯️',
          label: 'Candlelit dinner party',
          desc: 'Elegant, impressive, special occasion energy'
        },
        { 
          value: 'late_night', 
          emoji: '🌙',
          label: 'Late night cravings',
          desc: 'Guilty pleasure, no one\'s watching, hit the spot'
        },
        { 
          value: 'sunday_morning', 
          emoji: '🛏️',
          label: 'Lazy Sunday morning',
          desc: 'Slow, leisurely, no rush, pure comfort'
        },
        { 
          value: 'adventure', 
          emoji: '🎪',
          label: 'Street food market',
          desc: 'Exciting, new flavors, buzz of discovery'
        }
      ]
    }
  ];

  // Comprehensive meal database with detailed descriptions
  const mealDatabase = [
    {
      name: "Creamy Tomato Soup & Grilled Cheese",
      pitch: "Picture this: A steaming bowl of velvety tomato soup, rich with cream and a hint of basil. Beside it, a golden-brown grilled cheese with the cheese pulling in those satisfying strings. You dunk. The crunch gives way to gooey cheese. The warm soup coats your throat. This is what being taken care of feels like.",
      tags: ['depleted', 'comfort', 'hot_steaming', 'creamy', 'substantial', 'savory_umami', 'bread', 'mixed', 'handheld', 'quick_cook', 'rainy_window'],
      effort: ['zero', 'pickup', 'quick_cook'],
      image: '🍅🧀'
    },
    {
      name: "Spicy Miso Ramen",
      pitch: "A cloud of aromatic steam rises from your bowl. Rich, porky broth with that deep miso funk. Springy noodles you slurp without apology. A jammy soft-boiled egg splits open, its golden yolk enriching every bite. Chili oil pools on top like liquid courage. Your sinuses clear. Your soul warms. This is the reset button you needed.",
      tags: ['depleted', 'comfort', 'hot_steaming', 'saucy', 'substantial', 'savory_umami', 'spicy_warming', 'noodles', 'mixed', 'bowl', 'late_night', 'rainy_window'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍜'
    },
    {
      name: "Crispy Fried Chicken & Waffles",
      pitch: "The crackle of that first bite through impossibly crispy skin, giving way to juicy, seasoned meat. Beside it, a golden waffle with those deep pockets holding pools of maple syrup. Sweet meets savory meets crunchy meets tender. It's breakfast, it's dinner, it's rebellion. It's exactly what you want.",
      tags: ['celebratory', 'indulgence', 'warm_cozy', 'crispy', 'decadent', 'sweet_savory', 'poultry', 'handheld', 'sunday_morning', 'late_night'],
      effort: ['pickup', 'dine_out'],
      image: '🍗🧇'
    },
    {
      name: "Butter Chicken with Garlic Naan",
      pitch: "That gorgeous, sunset-orange sauce - creamy, gently spiced, slightly sweet. Tender pieces of chicken that have soaked up all that flavor. You tear off a piece of warm, garlic-brushed naan and scoop. The bread, slightly charred and pillowy, is the perfect vehicle. Rich, warming, like a hug that tastes like a trip somewhere far away.",
      tags: ['comfort', 'adventure', 'hot_steaming', 'creamy', 'saucy', 'substantial', 'spicy_warming', 'rich_fatty', 'bread', 'poultry', 'shared', 'rainy_window'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍛'
    },
    {
      name: "Cacio e Pepe",
      pitch: "Three ingredients. Infinite satisfaction. Al dente pasta - each strand coated in a silky, peppery sauce that's somehow creamy with no cream. Just cheese, pepper, pasta water magic. That sharp pecorino hits your tongue. The black pepper blooms with gentle heat. Elegance in simplicity. Sometimes less is absolutely everything.",
      tags: ['simplicity', 'warm_cozy', 'saucy', 'balanced', 'savory_umami', 'rich_fatty', 'noodles', 'plant', 'utensils', 'cook_together', 'dinner_party'],
      effort: ['quick_cook', 'cook_together'],
      image: '🍝'
    },
    {
      name: "Korean Fried Chicken",
      pitch: "This isn't regular fried chicken. This is AUDIBLY crispy - a shatter that stays crunchy even under that sticky, spicy-sweet gochujang glaze. Double-fried perfection. You pick up a piece, the glaze clinging to your fingers (worth it). That first bite - crunch, then juicy, then the heat builds, then the sweetness saves you. Repeat until gone.",
      tags: ['celebratory', 'indulgence', 'warm_cozy', 'crispy', 'substantial', 'sweet_savory', 'spicy_warming', 'poultry', 'handheld', 'messy', 'late_night', 'adventure'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍗🔥'
    },
    {
      name: "Poke Bowl",
      pitch: "Cubes of ruby-red, buttery ahi tuna. Creamy avocado. Bright pickled ginger and crunchy cucumber. Edamame pops of green. It all sits on a bed of warm sushi rice, drizzled with spicy mayo and soy. Fresh. Clean. Each bite a different combination. You feel healthy but completely satisfied. Light enough to feel good, flavorful enough to feel fed.",
      tags: ['neutral', 'simplicity', 'cool_fresh', 'chewy', 'balanced', 'bright_acidic', 'fresh_herby', 'rice', 'seafood', 'bowl', 'summer_patio'],
      effort: ['zero', 'pickup'],
      image: '🥢🐟'
    },
    {
      name: "Birria Tacos",
      pitch: "Corn tortillas crisped in that gorgeous red-orange birria fat until the edges are lacy. Tender, fall-apart beef that's been braising for hours in a complex chili broth. Melted cheese stretching as you pull them apart. And that consommé for dipping - rich, beefy, slightly spicy. You dunk. The soaked tortilla is transcendent. This is what cravings are made of.",
      tags: ['comfort', 'indulgence', 'hot_steaming', 'crispy', 'tender', 'saucy', 'decadent', 'savory_umami', 'spicy_warming', 'tortilla', 'red_meat', 'handheld', 'messy', 'late_night'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🌮'
    },
    {
      name: "Thai Green Curry",
      pitch: "That first waft of coconut milk, lemongrass, and kaffir lime hits you before the spoon does. Creamy, verdant green curry coating tender chicken and crisp vegetables. The heat sneaks up on you - aromatic, not aggressive. Spooned over jasmine rice that soaks up every drop. It's comfort food from somewhere far away. It's an escape in a bowl.",
      tags: ['adventure', 'comfort', 'hot_steaming', 'creamy', 'saucy', 'substantial', 'spicy_warming', 'fresh_herby', 'rice', 'poultry', 'bowl', 'rainy_window'],
      effort: ['zero', 'pickup', 'quick_cook', 'dine_out'],
      image: '🍛🥬'
    },
    {
      name: "Smash Burger with Special Sauce",
      pitch: "That thin patty, smashed until the edges are CRISPY and lacey, cheese melted into every crevice. Soft potato bun that somehow holds together. Special sauce (you know the one) dripping down. Pickles adding crunch and acid to cut through the richness. This is the platonic ideal of a burger. Simple. Perfect. Deeply satisfying.",
      tags: ['neutral', 'indulgence', 'warm_cozy', 'crispy', 'chewy', 'substantial', 'savory_umami', 'rich_fatty', 'bread', 'red_meat', 'handheld', 'messy', 'late_night'],
      effort: ['zero', 'pickup', 'quick_cook'],
      image: '🍔'
    },
    {
      name: "Shakshuka with Crusty Bread",
      pitch: "Eggs poached in a spiced, slightly chunky tomato sauce that's been simmering until thick and jammy. The yolks are still runny - you break one with your bread and watch the gold mix with the red. Cumin, paprika, maybe some feta crumbled on top. It's breakfast for dinner but elevated. Warm, nourishing, and that bread-soaking situation is unbeatable.",
      tags: ['comfort', 'simplicity', 'hot_steaming', 'saucy', 'balanced', 'savory_umami', 'spicy_warming', 'bread', 'eggs', 'shared', 'bowl', 'sunday_morning', 'cook_together'],
      effort: ['quick_cook', 'cook_together'],
      image: '🍳🍅'
    },
    {
      name: "Pad Thai",
      pitch: "Rice noodles with that perfect chew, coated in the sweet-sour-salty-umami sauce that defines Thai cooking. Plump shrimp, scrambled eggs threaded throughout, crunchy bean sprouts and peanuts. A squeeze of lime brightens everything. You eat it straight from the takeout container if you want. No rules. Just that perfect flavor balance that hits every note.",
      tags: ['neutral', 'adventure', 'warm_cozy', 'chewy', 'balanced', 'sweet_savory', 'bright_acidic', 'noodles', 'seafood', 'utensils', 'bowl', 'summer_patio'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍜🥜'
    },
    {
      name: "Margherita Pizza",
      pitch: "Blistered, leopard-spotted crust with that perfect chew and char. San Marzano tomatoes crushed simply. Fresh mozzarella in creamy pools. Basil leaves wilted just slightly. Maybe a drizzle of good olive oil. It's not complicated because it doesn't need to be. This is what pizza is supposed to taste like. Sometimes the classics are classics for a reason.",
      tags: ['simplicity', 'comfort', 'warm_cozy', 'chewy', 'balanced', 'savory_umami', 'fresh_herby', 'bread', 'plant', 'handheld', 'shared', 'dinner_party'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍕'
    },
    {
      name: "Salmon with Crispy Skin & Vegetables",
      pitch: "That moment when your fork breaks through impossibly crispy, golden skin into the buttery, coral-pink flesh beneath. The fish flakes in fat, silky layers. Beside it, whatever vegetables roasted until caramelized at the edges. Simple. Elegant. You feel like you're taking care of yourself but also treating yourself. The best of both worlds.",
      tags: ['neutral', 'simplicity', 'warm_cozy', 'crispy', 'tender', 'light', 'savory_umami', 'fresh_herby', 'none', 'seafood', 'utensils', 'cook_together', 'dinner_party'],
      effort: ['quick_cook', 'cook_together'],
      image: '🐟🥦'
    },
    {
      name: "Chicken Tikka Masala",
      pitch: "Chunks of tandoori-spiced chicken swimming in that iconic creamy, tomato-based sauce. It's warming but not aggressive. Rich but somehow comforting. You scoop it with fluffy basmati rice or tear off naan to mop up every last bit of that gorgeous orange sauce. There's a reason this became a national dish. It just works.",
      tags: ['comfort', 'hot_steaming', 'creamy', 'saucy', 'substantial', 'savory_umami', 'spicy_warming', 'rich_fatty', 'rice', 'bread', 'poultry', 'shared', 'rainy_window'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍛🔶'
    },
    {
      name: "Loaded Baked Potato",
      pitch: "Fluffy, steaming potato flesh. Crispy, salted skin. Then you pile it on: melting butter, sour cream, sharp cheddar cheese, crispy bacon bits, fresh chives. Every bite is different depending on your scoop ratio. It's a vessel for toppings and it's perfect. Sometimes the simplest things are the most satisfying.",
      tags: ['comfort', 'indulgence', 'hot_steaming', 'creamy', 'substantial', 'savory_umami', 'rich_fatty', 'potato', 'mixed', 'utensils', 'quick_cook', 'rainy_window'],
      effort: ['quick_cook', 'cook_together'],
      image: '🥔🧀'
    },
    {
      name: "Vietnamese Banh Mi",
      pitch: "That French baguette with the impossibly thin, shattering crust and cloud-soft interior. Layers of savory pâté and mayo. Cold cuts or crispy pork. Then: the crunch of pickled daikon and carrots, cool cucumber, spicy jalapeño, fresh cilantro. It's crunchy, creamy, savory, tangy, fresh all at once. A perfect sandwich exists and this is it.",
      tags: ['neutral', 'adventure', 'room_temp', 'crispy', 'balanced', 'bright_acidic', 'fresh_herby', 'bread', 'mixed', 'handheld', 'summer_patio', 'adventure'],
      effort: ['zero', 'pickup'],
      image: '🥖🥬'
    },
    {
      name: "Fettuccine Alfredo",
      pitch: "Ribbons of fresh pasta, each one coated in a silky, indulgent parmesan cream sauce. It's unapologetically rich - butter, cream, cheese, pasta water emulsified into velvet. You twirl your fork and watch the sauce cling to every strand. No protein needed. No vegetables required. Just pure, shameless comfort carbs. And it's glorious.",
      tags: ['comfort', 'indulgence', 'warm_cozy', 'creamy', 'saucy', 'decadent', 'rich_fatty', 'savory_umami', 'noodles', 'plant', 'utensils', 'rainy_window', 'late_night'],
      effort: ['quick_cook', 'cook_together', 'dine_out'],
      image: '🍝🧈'
    },
    {
      name: "Street Tacos",
      pitch: "Small, soft corn tortillas doubled up. Tender, seasoned meat - maybe carnitas, maybe carne asada, maybe al pastor with that caramelized pineapple. Raw onion and cilantro. A squeeze of lime. A drizzle of salsa. They're small so you tell yourself you'll have two, then you have five. They're perfect in their simplicity.",
      tags: ['neutral', 'simplicity', 'warm_cozy', 'tender', 'balanced', 'savory_umami', 'bright_acidic', 'fresh_herby', 'tortilla', 'red_meat', 'handheld', 'adventure'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🌮🌮🌮'
    },
    {
      name: "Sushi Omakase",
      pitch: "You sit. You trust the chef. Piece by piece, art appears before you. Silky hamachi. Buttery toro that dissolves on your tongue. Briny uni. Perfect rice at body temperature. Each piece is one bite of perfection. You don't think about what comes next. You just experience each moment. This is dinner as meditation.",
      tags: ['celebratory', 'indulgence', 'adventure', 'cool_fresh', 'room_temp', 'tender', 'light', 'balanced', 'savory_umami', 'bright_acidic', 'rice', 'seafood', 'utensils', 'dinner_party'],
      effort: ['dine_out'],
      image: '🍣'
    },
    {
      name: "Mac and Cheese (Baked)",
      pitch: "Underneath that golden, crispy breadcrumb crust lies a molten treasure. Elbows or shells swimming in a cheese sauce so rich it's almost sinful. Sharp cheddar, maybe some gruyère, possibly a hint of mustard in there. You break through the top and watch it bubble. It's the most comforting food that exists. You don't need to be a kid to need this sometimes.",
      tags: ['depleted', 'comfort', 'indulgence', 'hot_steaming', 'crispy', 'creamy', 'decadent', 'savory_umami', 'rich_fatty', 'noodles', 'plant', 'utensils', 'rainy_window', 'sunday_morning'],
      effort: ['zero', 'pickup', 'cook_together'],
      image: '🧀🍝'
    },
    {
      name: "Greek Mezze Platter",
      pitch: "This is grazing elevated. Creamy hummus, smoky baba ganoush, tangy tzatziki. Warm pita for scooping. Briny olives and salty feta. Crispy falafel. Stuffed grape leaves. You pick, you share, you discover. Each bite different from the last. It's dinner as an experience, a conversation, a leisurely adventure across a table full of possibilities.",
      tags: ['neutral', 'adventure', 'room_temp', 'creamy', 'crispy', 'balanced', 'bright_acidic', 'fresh_herby', 'bread', 'plant', 'shared', 'summer_patio', 'dinner_party'],
      effort: ['pickup', 'dine_out'],
      image: '🫓🧆'
    },
    {
      name: "Breakfast Burrito",
      pitch: "A flour tortilla wrapped around everything good about morning: fluffy scrambled eggs, crispy bacon or sausage, melted cheese, maybe some hash browns for textural contrast. Salsa or hot sauce for brightness. It's substantial, handheld, and satisfying in a way that says 'I don't care what time it is, this is what I want.' Rules are made to be broken.",
      tags: ['comfort', 'neutral', 'warm_cozy', 'chewy', 'substantial', 'savory_umami', 'rich_fatty', 'tortilla', 'eggs', 'handheld', 'sunday_morning', 'late_night'],
      effort: ['zero', 'pickup', 'quick_cook'],
      image: '🌯🍳'
    },
    {
      name: "Pho",
      pitch: "Hours of simmering bones have created this: a clear but deeply flavored broth, fragrant with star anise and cinnamon. Rice noodles slip through your chopsticks. Thin slices of beef cook in the hot liquid. You customize - bean sprouts for crunch, hoisin and sriracha swirled in, Thai basil and lime squeezed over. It's healing food. It fixes things.",
      tags: ['depleted', 'comfort', 'adventure', 'hot_steaming', 'saucy', 'balanced', 'savory_umami', 'fresh_herby', 'noodles', 'red_meat', 'bowl', 'rainy_window'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍲🌿'
    },
    {
      name: "Steak Frites",
      pitch: "A perfectly seared steak - caramelized crust giving way to pink, juicy interior. Beside it, a pile of crispy, golden fries. Maybe a dollop of herb butter melting on top of the meat. Some peppery arugula to cut through the richness. It's steakhouse classics without the stuffiness. Simple, satisfying, everything a steak dinner should be.",
      tags: ['celebratory', 'indulgence', 'warm_cozy', 'crispy', 'tender', 'substantial', 'savory_umami', 'rich_fatty', 'potato', 'red_meat', 'utensils', 'dinner_party'],
      effort: ['cook_together', 'dine_out'],
      image: '🥩🍟'
    },
    {
      name: "Fresh Spring Rolls",
      pitch: "Translucent rice paper wrapped around a rainbow: crunchy vegetables, fresh herbs, rice noodles, maybe shrimp or tofu. You can see everything inside. Dip into sweet-savory peanut sauce. The textures play - soft wrapper, crunchy vegetables, chewy noodles. It's refreshing without being boring. Healthy without trying too hard. Just clean, vibrant eating.",
      tags: ['neutral', 'simplicity', 'cool_fresh', 'chewy', 'light', 'bright_acidic', 'fresh_herby', 'noodles', 'seafood', 'plant', 'handheld', 'summer_patio'],
      effort: ['zero', 'pickup', 'cook_together'],
      image: '🥗🥜'
    },
    {
      name: "Carbonara",
      pitch: "This is pasta at its most magical. Al dente spaghetti coated in a silky sauce of egg yolks, pecorino, and black pepper - no cream, tradition says so. Crispy guanciale (or pancetta) adding salty, porky crunch throughout. The sauce clings to each strand. It tastes more indulgent than its ingredients suggest. Roman alchemy on a plate.",
      tags: ['comfort', 'indulgence', 'warm_cozy', 'saucy', 'substantial', 'savory_umami', 'rich_fatty', 'noodles', 'red_meat', 'eggs', 'utensils', 'cook_together', 'dinner_party', 'late_night'],
      effort: ['quick_cook', 'cook_together'],
      image: '🍝🥓'
    },
    {
      name: "Buffalo Wings",
      pitch: "Crispy, deep-fried wings coated in that iconic tangy, spicy, buttery buffalo sauce. Your fingers are going to get messy - embrace it. Blue cheese or ranch for dipping (don't @ me about which one). Celery sticks for the pretense of health. The heat builds pleasantly. The crunch satisfies. This is game day food elevated to genuine craving status.",
      tags: ['restless', 'indulgence', 'warm_cozy', 'crispy', 'substantial', 'spicy_warming', 'bright_acidic', 'rich_fatty', 'poultry', 'handheld', 'messy', 'shared', 'late_night'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍗🔥'
    },
    {
      name: "Chicken Shawarma Plate",
      pitch: "Meat that's been slowly rotating, getting crispy on the outside while staying juicy inside. Shaved off and piled on a plate with fluffy rice, crunchy salad, creamy hummus, tangy pickles, garlic sauce that should probably be illegal. You construct each bite differently. It's a flavor bomb that hits every note. Mediterranean fast food done right.",
      tags: ['neutral', 'adventure', 'warm_cozy', 'crispy', 'balanced', 'savory_umami', 'bright_acidic', 'fresh_herby', 'rice', 'poultry', 'utensils', 'shared', 'adventure'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🥙🍚'
    },
    {
      name: "Lobster Roll",
      pitch: "A buttery, toasted split-top bun cradling sweet, tender chunks of lobster. Maybe it's warm with drawn butter (Connecticut style) or cold with mayo and a squeeze of lemon (Maine style). Either way: pure, oceanic luxury. It tastes like summer and splurging. Sometimes you just need to treat yourself to something that feels special.",
      tags: ['celebratory', 'indulgence', 'cool_fresh', 'warm_cozy', 'tender', 'balanced', 'savory_umami', 'rich_fatty', 'bread', 'seafood', 'handheld', 'summer_patio'],
      effort: ['pickup', 'dine_out'],
      image: '🦞🥖'
    },
    {
      name: "Dan Dan Noodles",
      pitch: "Those chewy wheat noodles coated in a sauce that's everything at once: spicy, numbing Sichuan peppercorns, savory preserved vegetables, rich sesame paste, crispy minced pork. Your lips tingle. Your sinuses clear. It's aggressive in the best way. Street food from Sichuan that makes you feel alive and slightly dangerous.",
      tags: ['restless', 'adventure', 'hot_steaming', 'chewy', 'saucy', 'balanced', 'spicy_warming', 'savory_umami', 'noodles', 'red_meat', 'bowl', 'adventure', 'late_night'],
      effort: ['zero', 'pickup', 'dine_out'],
      image: '🍜🌶️'
    },
    {
      name: "Eggs Benedict",
      pitch: "A toasted English muffin, buttery and cratered. Canadian bacon or silky smoked salmon. A perfectly poached egg - you cut into it and watch the golden yolk flow. And that hollandaise: rich, lemony, velvety, pooling into all the crevices. Brunch royalty. Breakfast elevated. Sometimes the most decadent meal is the first one of the day.",
      tags: ['celebratory', 'indulgence', 'warm_cozy', 'tender', 'decadent', 'rich_fatty', 'bright_acidic', 'bread', 'eggs', 'utensils', 'sunday_morning', 'dinner_party'],
      effort: ['cook_together', 'dine_out'],
      image: '🍳🥓'
    },
    {
      name: "Lamb Gyro",
      pitch: "Warm pita wrapped around slices of seasoned lamb (or that mysterious but delicious gyro meat), tomatoes, onions, and a generous drizzle of cool, garlicky tzatziki. The pita is soft but sturdy. The lamb is savory and slightly crisp at the edges. The sauce brings it all together. It's handheld Mediterranean perfection.",
      tags: ['neutral', 'adventure', 'warm_cozy', 'chewy', 'balanced', 'savory_umami', 'bright_acidic', 'fresh_herby', 'bread', 'tortilla', 'red_meat', 'handheld', 'adventure'],
      effort: ['zero', 'pickup'],
      image: '🥙'
    },
    {
      name: "Shrimp Scampi",
      pitch: "Plump shrimp swimming in a garlicky, buttery, white wine sauce with a hint of lemon. Served over pasta or with crusty bread for soaking up every drop of that liquid gold. It's elegant but not fussy. Impressive but actually easy. The kind of thing you make when you want to feel like you're eating somewhere fancy without leaving your kitchen.",
      tags: ['celebratory', 'simplicity', 'warm_cozy', 'saucy', 'balanced', 'savory_umami', 'bright_acidic', 'rich_fatty', 'noodles', 'bread', 'seafood', 'utensils', 'cook_together', 'dinner_party'],
      effort: ['quick_cook', 'cook_together'],
      image: '🦐🧈'
    },
    {
      name: "Nashville Hot Chicken Sandwich",
      pitch: "This is fried chicken's dangerous cousin. Crispy, craggy crust painted with that cayenne-laced paste that builds heat as you eat. Pickle chips cutting through with tang. Maybe some coleslaw for crunch. It's sweating. Your lips are on fire. You can't stop. This is a sandwich that makes you feel alive.",
      tags: ['restless', 'indulgence', 'adventure', 'warm_cozy', 'crispy', 'substantial', 'spicy_warming', 'bread', 'poultry', 'handheld', 'messy', 'late_night'],
      effort: ['pickup', 'dine_out'],
      image: '🍗🔥'
    },
    {
      name: "Caprese Salad",
      pitch: "Thick slices of ripe tomato. Fresh mozzarella that's milky and soft. Bright green basil leaves. Good olive oil. Flaky salt. That's it. It only works if the ingredients are perfect, which means it tastes like summer. Simple, light, refreshing. Sometimes you don't need a lot. Sometimes you just need the best of a few things.",
      tags: ['neutral', 'simplicity', 'cool_fresh', 'tender', 'light', 'fresh_herby', 'none', 'plant', 'utensils', 'summer_patio'],
      effort: ['quick_cook'],
      image: '🍅🧀🌿'
    },
    {
      name: "Chicken Pot Pie",
      pitch: "You break through that flaky, golden crust and steam escapes from the creamy filling below. Tender chicken, peas, carrots, maybe some pearl onions, all swimming in a rich, savory sauce. It's your grandmother's hug in food form. It's Sunday dinner. It's everything comforting about food baked into one perfect vessel.",
      tags: ['depleted', 'comfort', 'hot_steaming', 'crispy', 'creamy', 'substantial', 'decadent', 'savory_umami', 'rich_fatty', 'bread', 'poultry', 'utensils', 'rainy_window'],
      effort: ['pickup', 'cook_together'],
      image: '🥧🍗'
    },
    {
      name: "Pork Belly Bao",
      pitch: "Pillowy-soft steamed buns that give way to reveal slices of melt-in-your-mouth braised pork belly. Maybe some pickled vegetables for crunch and acid. Cilantro, scallions, a drizzle of hoisin. It's sweet, savory, fatty, fresh, soft, crunchy - all in one two-bite package. Street food perfection. Each one gone too quickly.",
      tags: ['adventure', 'indulgence', 'warm_cozy', 'tender', 'balanced', 'sweet_savory', 'savory_umami', 'bread', 'red_meat', 'handheld', 'shared', 'adventure'],
      effort: ['pickup', 'dine_out'],
      image: '🥟'
    },
    {
      name: "Chipotle Bowl",
      pitch: "Listen, sometimes you know exactly what you want. Rice (cilantro lime, obviously). Black beans. Your protein of choice. All the salsas. Guac (yes, you know it's extra). Cheese, sour cream, lettuce. It's customizable, it's reliable, it's exactly what you're picturing right now. Comfort food that knows its role and plays it perfectly.",
      tags: ['neutral', 'comfort', 'warm_cozy', 'balanced', 'substantial', 'savory_umami', 'spicy_warming', 'rice', 'mixed', 'bowl', 'utensils'],
      effort: ['zero', 'pickup'],
      image: '🌯🥗'
    },
    {
      name: "Tom Yum Soup",
      pitch: "Hot and sour and absolutely alive. Lemongrass, galangal, kaffir lime leaves creating an aromatic broth that hits every receptor. Plump shrimp or chicken. Mushrooms. That perfect balance of spicy, sour, salty, sweet. It clears your head and warms your soul simultaneously. This is soup as medicine and pleasure in one bowl.",
      tags: ['restless', 'adventure', 'hot_steaming', 'saucy', 'light', 'balanced', 'spicy_warming', 'bright_acidic', 'fresh_herby', 'none', 'seafood', 'bowl', 'rainy_window'],
      effort: ['pickup', 'dine_out'],
      image: '🍜🦐'
    },
    {
      name: "Elote (Mexican Street Corn)",
      pitch: "Grilled corn slathered in mayo, cotija cheese, chili powder, lime. It's messy and you'll get it in your teeth and you won't care because it's THAT good. Smoky, creamy, tangy, spicy, cheesy. It's technically a side dish but let's be honest, it could be the whole meal if you let it. And you might let it.",
      tags: ['adventure', 'simplicity', 'warm_cozy', 'chewy', 'light', 'balanced', 'spicy_warming', 'bright_acidic', 'rich_fatty', 'none', 'plant', 'handheld', 'messy', 'adventure', 'summer_patio'],
      effort: ['pickup', 'quick_cook', 'dine_out'],
      image: '🌽'
    },
    {
      name: "Dumplings (Soup Dumplings)",
      pitch: "You carefully lift one with your spoon, place it on your soup spoon, bite a tiny hole, and sip the hot, savory broth that's been magically trapped inside. Then the tender wrapper, the flavorful pork filling. It's an experience. A ritual. Each one is a tiny present you get to unwrap. Dim sum magic.",
      tags: ['adventure', 'comfort', 'hot_steaming', 'tender', 'saucy', 'balanced', 'savory_umami', 'bread', 'red_meat', 'utensils', 'shared', 'adventure', 'dinner_party'],
      effort: ['pickup', 'dine_out'],
      image: '🥟'
    },
    {
      name: "Fish and Chips",
      pitch: "Flaky white fish in a crispy, beer-battered shell. Fat chips (that's fries, for the Americans) golden and fluffy inside. Malt vinegar for tang, tartar sauce for creaminess, maybe mushy peas if you're doing it right. It's pub food elevated. Satisfying in that deep, carb-and-protein way. Sometimes you need something that sticks to your ribs.",
      tags: ['comfort', 'warm_cozy', 'crispy', 'substantial', 'savory_umami', 'bright_acidic', 'potato', 'seafood', 'handheld', 'rainy_window'],
      effort: ['pickup', 'dine_out'],
      image: '🐟🍟'
    },
    {
      name: "Açaí Bowl",
      pitch: "That thick, frozen purple blend of açaí, banana, and berries. Topped with crunchy granola, fresh fruit, a drizzle of honey, maybe some coconut flakes. It's cold and refreshing, sweet but fruit-sweet. You eat it with a spoon and feel like you're doing something good for yourself. It's a smoothie that wants to be eaten. Summer morning energy.",
      tags: ['restless', 'simplicity', 'cool_fresh', 'crispy', 'light', 'sweet_savory', 'fresh_herby', 'none', 'plant', 'bowl', 'summer_patio', 'sunday_morning'],
      effort: ['pickup'],
      image: '🫐🥣'
    },
    {
      name: "Pulled Pork Sandwich",
      pitch: "Low and slow does the work. Pork shoulder braised until it falls apart at the mere suggestion of a fork, shredded and swimming in tangy, slightly sweet BBQ sauce. Piled high on a soft bun, maybe some creamy coleslaw on top for crunch. It's messy, it's American BBQ at its finest, it's deeply, deeply satisfying.",
      tags: ['comfort', 'indulgence', 'warm_cozy', 'tender', 'saucy', 'substantial', 'sweet_savory', 'savory_umami', 'bread', 'red_meat', 'handheld', 'messy', 'late_night'],
      effort: ['pickup', 'dine_out'],
      image: '🥪🐷'
    },
    {
      name: "Nicoise Salad",
      pitch: "This isn't rabbit food - it's a composed salad with purpose. Seared tuna (or good canned), tender potatoes, green beans, briny olives, jammy soft-boiled eggs, anchovies if you dare. All dressed in a bright vinaigrette. It's hearty but light. Protein-rich but plant-forward. Elegant French bistro food that actually fills you up.",
      tags: ['neutral', 'simplicity', 'cool_fresh', 'room_temp', 'tender', 'balanced', 'bright_acidic', 'fresh_herby', 'potato', 'seafood', 'eggs', 'utensils', 'summer_patio', 'dinner_party'],
      effort: ['cook_together', 'dine_out'],
      image: '🥗🐟'
    },
    {
      name: "Pupusas with Curtido",
      pitch: "Thick corn cakes stuffed with melty cheese, beans, or pork, griddled until slightly crispy on the outside. Served with curtido - that tangy, crunchy cabbage slaw - and a thin tomato salsa. The contrast of the rich, soft pupusa with the bright, acidic slaw is everything. Salvadoran comfort food that deserves more recognition.",
      tags: ['comfort', 'adventure', 'warm_cozy', 'chewy', 'crispy', 'balanced', 'savory_umami', 'bright_acidic', 'tortilla', 'mixed', 'handheld', 'adventure'],
      effort: ['pickup', 'dine_out'],
      image: '🫓🥬'
    },
    {
      name: "Lasagna",
      pitch: "Layers of pasta, rich meat sauce, creamy béchamel (or ricotta, we don't judge), and melted mozzarella all baked until bubbly and golden on top. You cut into it and watch the layers reveal themselves. It's a project but it's worth it. This is Sunday dinner. This is what you make when you want to show love through food.",
      tags: ['comfort', 'indulgence', 'hot_steaming', 'saucy', 'creamy', 'decadent', 'savory_umami', 'rich_fatty', 'noodles', 'red_meat', 'utensils', 'cook_together', 'rainy_window'],
      effort: ['cook_together'],
      image: '🍝'
    }
  ];

  const getOptionByValue = (questionId, value) => {
    const question = questions.find(q => q.id === questionId);
    return question?.options.find(o => o.value === value);
  };

  const scoreMeal = (meal, p1, p2) => {
    let score = 0;
    
    // Check if effort matches
    if (!meal.effort.includes(p1.effort_reality) && !meal.effort.includes(p2.effort_reality)) {
      return -100; // Dealbreaker
    }
    
    // Score based on shared answers
    Object.keys(p1).forEach(key => {
      if (p1[key] === p2[key] && meal.tags.includes(p1[key])) {
        score += 15; // Strong match when both agree and meal fits
      } else if (meal.tags.includes(p1[key])) {
        score += 5;
      }
      if (meal.tags.includes(p2[key])) {
        score += 5;
      }
    });
    
    // Bonus for wildcard matches
    if (meal.tags.includes(p1.wildcard)) score += 10;
    if (meal.tags.includes(p2.wildcard)) score += 10;
    
    // Extra weight on emotional and energy alignment
    if (meal.tags.includes(p1.emotional) && meal.tags.includes(p2.emotional)) score += 20;
    if (meal.tags.includes(p1.energy) && meal.tags.includes(p2.energy)) score += 15;
    if (meal.tags.includes(p1.texture_craving) && meal.tags.includes(p2.texture_craving)) score += 15;
    if (meal.tags.includes(p1.flavor_mood) && meal.tags.includes(p2.flavor_mood)) score += 15;
    
    return score;
  };

  const generateMealRecommendation = (p1, p2) => {
    const scoredMeals = mealDatabase.map(meal => ({
      ...meal,
      score: scoreMeal(meal, p1, p2)
    })).filter(m => m.score > 0).sort((a, b) => b.score - a.score);
    
    return scoredMeals.slice(0, 5);
  };

  const getSharedVibes = (p1, p2) => {
    const shared = [];
    const different = [];
    
    questions.forEach(q => {
      const p1Option = getOptionByValue(q.id, p1[q.id]);
      const p2Option = getOptionByValue(q.id, p2[q.id]);
      
      if (p1[q.id] === p2[q.id]) {
        shared.push({ 
          question: q.question, 
          questionShort: q.id,
          category: q.category,
          answer: p1Option?.label, 
          emoji: p1Option?.emoji,
          desc: p1Option?.desc
        });
      } else {
        different.push({
          question: q.question,
          questionShort: q.id,
          category: q.category,
          p1: { label: p1Option?.label, emoji: p1Option?.emoji, desc: p1Option?.desc },
          p2: { label: p2Option?.label, emoji: p2Option?.emoji, desc: p2Option?.desc }
        });
      }
    });
    return { shared, different };
  };

  const buildPlayerProfile = (answers) => {
    const profile = [];
    questions.forEach(q => {
      const option = getOptionByValue(q.id, answers[q.id]);
      if (option) {
        profile.push({
          category: q.category,
          questionId: q.id,
          question: q.question,
          answer: option.label,
          emoji: option.emoji,
          desc: option.desc
        });
      }
    });
    return profile;
  };

  const handleAnswer = (value) => {
    if (currentPlayer === 1) {
      const newAnswers = { ...player1Answers, [questions[currentQuestion].id]: value };
      setPlayer1Answers(newAnswers);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowingPlayer2Start(true);
      }
    } else {
      const newAnswers = { ...player2Answers, [questions[currentQuestion].id]: value };
      setPlayer2Answers(newAnswers);
      
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        const recommendations = generateMealRecommendation(player1Answers, newAnswers);
        const { shared, different } = getSharedVibes(player1Answers, newAnswers);
        const p1Profile = buildPlayerProfile(player1Answers);
        const p2Profile = buildPlayerProfile(newAnswers);
        
        setResult({ 
          recommendations, 
          shared,
          different,
          p1Profile,
          p2Profile,
          p1: player1Answers, 
          p2: newAnswers 
        });
        setGeneratedMeal(recommendations[0]);
        setResultsPage('breakdown');
        setGameState('results');
      }
    }
  };

  const startPlayer2 = () => {
    setShowingPlayer2Start(false);
    setCurrentPlayer(2);
    setCurrentQuestion(0);
  };

  const resetGame = () => {
    setGameState('start');
    setPlayer1Answers({});
    setPlayer2Answers({});
    setCurrentPlayer(1);
    setCurrentQuestion(0);
    setResult(null);
    setShowingPlayer2Start(false);
    setGeneratedMeal(null);
    setResultsPage('breakdown');
  };

  // Group profile by category
  const groupByCategory = (profile) => {
    const grouped = {};
    profile.forEach(item => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });
    return grouped;
  };

  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-900 via-orange-800 to-rose-900 flex items-center justify-center p-4">
        <div className="bg-stone-50 rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">🍽️✨</div>
          <h1 className="text-3xl font-bold text-stone-800 mb-2">What Are We Craving?</h1>
          <p className="text-stone-600 mb-6 italic">A journey to discover what your soul is hungry for</p>
          
          <div className="bg-amber-50 rounded-2xl p-5 mb-6 text-left border border-amber-200">
            <p className="text-stone-700 mb-3">This isn't just "pizza or tacos?"</p>
            <p className="text-stone-600 text-sm mb-3">
              We're going to figure out what you're <em>really</em> craving by exploring how you feel, what textures you want, what your body needs...
            </p>
            <p className="text-stone-600 text-sm">
              Answer honestly. Don't think too hard. There are no wrong answers.
            </p>
          </div>
          
          <div className="bg-stone-100 rounded-2xl p-4 mb-6">
            <p className="text-sm text-stone-600">
              <strong>11 questions each</strong> • Takes about 3 minutes per person • No peeking!
            </p>
          </div>
          
          <button
            onClick={() => setGameState('playing')}
            className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-4 px-8 rounded-2xl text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl"
          >
            Let's Discover What We Want
          </button>
        </div>
      </div>
    );
  }

  if (showingPlayer2Start) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 flex items-center justify-center p-4">
        <div className="bg-stone-50 rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">🔄</div>
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Pass it over!</h2>
          <p className="text-stone-600 mb-6">Player 1 has shared their cravings. Now it's Player 2's turn.</p>
          
          <div className="bg-teal-100 rounded-2xl p-4 mb-6 border border-teal-200">
            <p className="text-teal-800 font-medium">🙈 No peeking at what Player 1 answered!</p>
            <p className="text-teal-700 text-sm mt-2">Answer based on YOUR feelings, not what you think they said.</p>
          </div>
          
          <button
            onClick={startPlayer2}
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-4 px-8 rounded-2xl text-lg hover:opacity-90 transition-all shadow-lg"
          >
            I'm Ready 🌟
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'playing') {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    const playerColors = currentPlayer === 1 
      ? 'from-amber-800 via-orange-700 to-rose-800' 
      : 'from-emerald-800 via-teal-700 to-cyan-800';
    const accentColor = currentPlayer === 1 ? 'amber' : 'emerald';
    
    return (
      <div className={`min-h-screen bg-gradient-to-br ${playerColors} flex items-center justify-center p-4`}>
        <div className="bg-stone-50 rounded-3xl shadow-2xl p-6 max-w-lg w-full">
          <div className="flex justify-between items-center mb-3">
            <span className={`text-sm font-bold px-3 py-1 rounded-full ${currentPlayer === 1 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
              Player {currentPlayer}
            </span>
            <span className="text-sm text-stone-500">{currentQuestion + 1} of {questions.length}</span>
          </div>
          
          <div className="w-full bg-stone-200 rounded-full h-1.5 mb-6">
            <div 
              className={`h-1.5 rounded-full transition-all duration-500 ${currentPlayer === 1 ? 'bg-amber-500' : 'bg-emerald-500'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <h2 className="text-xl font-bold text-stone-800 mb-2">{question.question}</h2>
          <p className="text-stone-500 text-sm mb-6 italic">{question.subtext}</p>
          
          <div className="space-y-2">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className="w-full text-left p-4 rounded-xl border-2 border-stone-200 hover:border-amber-400 hover:bg-amber-50 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{option.emoji}</span>
                  <div className="flex-1">
                    <div className="font-semibold text-stone-800 group-hover:text-amber-700">
                      {option.label}
                    </div>
                    <div className="text-sm text-stone-500 mt-0.5">{option.desc}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'results') {
    const matchPercentage = Math.round((result.shared.length / questions.length) * 100);
    
    // Breakdown page
    if (resultsPage === 'breakdown') {
      const p1Grouped = groupByCategory(result.p1Profile);
      const p2Grouped = groupByCategory(result.p2Profile);
      const categories = [...new Set(result.p1Profile.map(p => p.category))];
      
      return (
        <div className="min-h-screen bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 flex items-center justify-center p-4">
          <div className="bg-stone-50 rounded-3xl shadow-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-stone-800 mb-2">The Breakdown</h1>
              <p className="text-stone-600">Let's see what each of you were really craving...</p>
            </div>

            {/* Side by Side Profiles */}
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {/* Player 1 */}
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 border border-amber-200">
                <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
                  <span className="bg-amber-200 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Player 1's Cravings
                </h3>
                <div className="space-y-3">
                  {categories.map(cat => (
                    <div key={cat}>
                      <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">{cat}</p>
                      <div className="space-y-1">
                        {p1Grouped[cat]?.map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <span>{item.emoji}</span>
                            <span className="text-stone-700">{item.answer}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Player 2 */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-200">
                <h3 className="font-bold text-emerald-800 mb-3 flex items-center gap-2">
                  <span className="bg-emerald-200 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Player 2's Cravings
                </h3>
                <div className="space-y-3">
                  {categories.map(cat => (
                    <div key={cat}>
                      <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-1">{cat}</p>
                      <div className="space-y-1">
                        {p2Grouped[cat]?.map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <span>{item.emoji}</span>
                            <span className="text-stone-700">{item.answer}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Match Stats */}
            <div className="bg-stone-100 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-stone-800">Compatibility</h3>
                <span className="text-2xl font-bold text-amber-600">{matchPercentage}%</span>
              </div>
              <div className="w-full bg-stone-300 rounded-full h-3 mb-4">
                <div 
                  className="h-3 rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${matchPercentage}%` }}
                />
              </div>
              
              {/* What you agreed on */}
              {result.shared.length > 0 && (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-stone-700 mb-2">💚 You both wanted:</p>
                  <div className="flex flex-wrap gap-2">
                    {result.shared.map((item, i) => (
                      <span key={i} className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg text-xs">
                        {item.emoji} {item.answer}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Where you differed */}
              {result.different.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-stone-700 mb-2">🔀 Where you differed:</p>
                  <div className="space-y-2">
                    {result.different.slice(0, 4).map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <span className="bg-amber-100 text-amber-700 px-2 py-1 rounded-lg">
                          {item.p1.emoji} {item.p1.label}
                        </span>
                        <span className="text-stone-400">vs</span>
                        <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-lg">
                          {item.p2.emoji} {item.p2.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Continue Button */}
            <button
              onClick={() => setResultsPage('verdict')}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-4 px-8 rounded-2xl text-lg hover:opacity-90 transition-all shadow-lg"
            >
              Show Us The Verdict →
            </button>
          </div>
        </div>
      );
    }

    // Verdict page
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-900 via-amber-900 to-orange-900 flex items-center justify-center p-4">
        <div className="bg-stone-50 rounded-3xl shadow-2xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="text-5xl mb-3">{generatedMeal?.image || '🍽️'}</div>
            <p className="text-stone-500 text-sm uppercase tracking-wide mb-1">The Verdict Is In</p>
            <h1 className="text-3xl font-bold text-amber-700">
              {generatedMeal?.name}
            </h1>
          </div>

          {/* Why This Works */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-4 mb-4 border border-amber-200">
            <h3 className="font-bold text-amber-800 mb-2 text-sm uppercase tracking-wide">Why This Is Perfect For You Both</h3>
            <div className="flex flex-wrap gap-2 mb-3">
              {result.shared.slice(0, 5).map((item, i) => (
                <span key={i} className="bg-white text-stone-700 px-2 py-1 rounded-lg text-xs shadow-sm">
                  {item.emoji} {item.answer}
                </span>
              ))}
            </div>
            {result.different.length > 0 && (
              <p className="text-stone-600 text-sm">
                And it bridges your differences - satisfying {result.different[0]?.p1.emoji} <em>and</em> {result.different[0]?.p2.emoji} at the same time.
              </p>
            )}
          </div>

          {/* The Pitch */}
          <div className="bg-stone-100 rounded-2xl p-5 mb-6">
            <p className="text-stone-700 leading-relaxed italic">
              "{generatedMeal?.pitch}"
            </p>
          </div>

          {/* Other Options */}
          {result.recommendations.length > 1 && (
            <div className="mb-6">
              <h3 className="font-bold text-stone-700 mb-3 text-sm">Not feeling it? Other strong matches:</h3>
              <div className="space-y-2">
                {result.recommendations.slice(1, 4).map((meal, i) => (
                  <button
                    key={i}
                    onClick={() => setGeneratedMeal(meal)}
                    className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                      generatedMeal?.name === meal.name 
                        ? 'border-amber-400 bg-amber-50' 
                        : 'border-stone-200 hover:border-amber-300 hover:bg-amber-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{meal.image}</span>
                      <span className="font-medium text-stone-700">{meal.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => setResultsPage('breakdown')}
              className="flex-1 bg-stone-200 text-stone-700 font-bold py-3 px-4 rounded-xl hover:bg-stone-300 transition-colors text-sm"
            >
              ← Back
            </button>
            <button
              onClick={resetGame}
              className="flex-1 bg-stone-200 text-stone-700 font-bold py-3 px-4 rounded-xl hover:bg-stone-300 transition-colors text-sm"
            >
              Start Over
            </button>
            <button
              onClick={() => {
                const random = result.recommendations[Math.floor(Math.random() * result.recommendations.length)];
                setGeneratedMeal(random);
              }}
              className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 px-4 rounded-xl hover:opacity-90 transition-opacity text-sm"
            >
              🎲 Surprise
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default FoodMoodDeep;
