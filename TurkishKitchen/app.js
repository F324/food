/* ============================================================
   Turkish Kitchen — world's simplest visual cookbook
   Plain HTML/CSS/JS. No build step. Works offline (art is SVG).
   ============================================================ */

const CATEGORIES = [
  { id: 'all',       name: 'All',          icon: '✨' },
  { id: 'soups',     name: 'Soups',        icon: '🥣' },
  { id: 'meat',      name: 'Meat',         icon: '🥩' },
  { id: 'chicken',   name: 'Chicken',      icon: '🍗' },
  { id: 'mains',     name: 'Main dishes',  icon: '🥘' },
  { id: 'salads',    name: 'Salads',       icon: '🥗' },
  { id: 'bread',     name: 'Bread',        icon: '🫓' },
  { id: 'desserts',  name: 'Desserts',     icon: '🍰' },
  { id: 'drinks',    name: 'Drinks',       icon: '☕' }
];

/* Steps: [icon, text, optional timer in minutes]
   Ingredients: [icon, name, amount] */
const RECIPES = [
  {
    id: 'mercimek', name: 'Mercimek Çorbası', sub: 'Red Lentil Soup', emoji: '🥣',
    cat: 'soups', time: '30 min', servings: 4, diff: 'Easy',
    art: { type: 'soup', bg: ['#ff9d5c', '#e04a33'], soup: '#f2a23a', swirl: '#fff1cf',
           toppings: ['#6aa84f', '#c93622'], bowl: '#fffaf0', seed: 5, lemon: true },
    ing: [
      ['🫘', 'Red lentils', '1 cup'], ['🧅', 'Onion', '1'], ['🥕', 'Carrot', '1'],
      ['🥔', 'Potato', '1'], ['🧈', 'Butter', '1 tbsp'], ['💧', 'Water', '5 cups'],
      ['🧂', 'Salt', 'to taste'], ['🍋', 'Lemon', 'to serve']
    ],
    steps: [
      ['🔪', 'Chop the onion, carrot & potato.'],
      ['🫕', 'Put everything in a pot with the butter.'],
      ['💧', 'Add 5 cups of water.'],
      ['🔥', 'Cook until soft.', 25],
      ['🌀', 'Blend until creamy & smooth.'],
      ['🍋', 'Serve with a squeeze of lemon.']
    ]
  },
  {
    id: 'ezogelin', name: 'Ezogelin Çorbası', sub: 'Bulgur & Lentil Soup', emoji: '🍲',
    cat: 'soups', time: '40 min', servings: 4, diff: 'Easy',
    art: { type: 'soup', bg: ['#ffb266', '#d95b2e'], soup: '#cf5a28', swirl: '#ffe2b8',
           toppings: ['#4f8a3d', '#ffd166', '#8b3a1a'], bowl: '#fff6e8', seed: 9, lemon: true },
    ing: [
      ['🫘', 'Red lentils', '½ cup'], ['🌾', 'Fine bulgur', '3 tbsp'], ['🍚', 'Rice', '2 tbsp'],
      ['🧅', 'Onion', '1'], ['🧄', 'Garlic', '2 cloves'], ['🍅', 'Tomato paste', '1 tbsp'],
      ['🌶️', 'Chili flakes', '1 tsp'], ['🧈', 'Butter', '1 tbsp'], ['💧', 'Water', '6 cups'],
      ['🧂', 'Salt', 'to taste'], ['🍋', 'Lemon', 'to serve']
    ],
    steps: [
      ['🔪', 'Chop the onion & garlic.'],
      ['🧈', 'Sauté them in butter until golden.'],
      ['🍅', 'Stir in tomato paste & chili flakes.'],
      ['🫘', 'Add lentils, bulgur, rice & water.'],
      ['🔥', 'Simmer until thick & creamy.', 30],
      ['🍋', 'Blend a little & serve with lemon.']
    ]
  },
  {
    id: 'yayla', name: 'Yayla Çorbası', sub: 'Yogurt Mint Soup', emoji: '🥛',
    cat: 'soups', time: '25 min', servings: 4, diff: 'Easy',
    art: { type: 'soup', bg: ['#8fd6c5', '#2f9d8a'], soup: '#fff7e8', swirl: '#dff0c8',
           toppings: ['#4f8a3d', '#d94f3a'], bowl: '#ffffff', seed: 13 },
    ing: [
      ['🍚', 'Rice', '½ cup'], ['🥛', 'Yogurt', '2 cups'], ['🥚', 'Egg yolk', '1'],
      ['🧈', 'Butter', '1 tbsp'], ['🌿', 'Dried mint', '1 tsp'], ['💧', 'Water', '5 cups'],
      ['🧂', 'Salt', 'to taste']
    ],
    steps: [
      ['💧', 'Boil the water & rice until soft.', 15],
      ['🥛', 'Whisk the yogurt with the egg yolk.'],
      ['🥄', 'Stir a ladle of hot broth into the yogurt.'],
      ['🔄', 'Pour it back & stir gently.'],
      ['🧈', 'Sizzle butter with dried mint.'],
      ['🌿', 'Drizzle on top & serve warm.']
    ]
  },
  {
    id: 'adana', name: 'Adana Kebap', sub: 'Spicy Lamb Skewers', emoji: '🥩',
    cat: 'meat', time: '35 min', servings: 4, diff: 'Medium',
    art: { type: 'plate', variant: 'kebab', bg: ['#ff8f6b', '#c9382b'] },
    ing: [
      ['🥩', 'Minced lamb', '500 g'], ['🌶️', 'Red pepper', '1'], ['🍅', 'Tomato', '1'],
      ['🧅', 'Onion', '1'], ['🧄', 'Garlic', '2 cloves'], ['🌿', 'Parsley', 'a handful'],
      ['🧂', 'Salt & pepper', 'to taste'], ['🫓', 'Flatbread', '2']
    ],
    steps: [
      ['🔪', 'Mince the pepper, onion, garlic & parsley.'],
      ['🥩', 'Knead them into the lamb with salt.'],
      ['🍢', 'Shape the meat onto flat skewers.'],
      ['🔥', 'Grill, turning until charred.', 12],
      ['🫓', 'Rest the kebabs on flatbread.'],
      ['🍅', 'Serve with grilled tomato & onion salad.']
    ]
  },
  {
    id: 'kofte', name: 'Izgara Köfte', sub: 'Grilled Turkish Meatballs', emoji: '🍖',
    cat: 'meat', time: '30 min', servings: 4, diff: 'Easy',
    art: { type: 'plate', variant: 'kofte', bg: ['#f6a55c', '#b4552d'] },
    ing: [
      ['🥩', 'Minced beef', '500 g'], ['🧅', 'Onion, grated', '1'], ['🍞', 'Breadcrumbs', '½ cup'],
      ['🥚', 'Egg', '1'], ['🌿', 'Parsley', 'a handful'], ['🧂', 'Cumin, salt & pepper', 'to taste'],
      ['🍅', 'Tomato', '2'], ['🌶️', 'Green pepper', '1']
    ],
    steps: [
      ['🧅', 'Grate the onion & squeeze out the juice.'],
      ['🥩', 'Mix beef, onion, breadcrumbs & egg.'],
      ['🌿', 'Add parsley & spices; knead well.'],
      ['🥄', 'Shape into finger-thick patties.'],
      ['🔥', 'Grill on both sides.', 8],
      ['🍅', 'Serve with tomato & grilled pepper.']
    ]
  },
  {
    id: 'tandir', name: 'Kuzu Tandır', sub: 'Slow-Roasted Lamb', emoji: '🍗',
    cat: 'meat', time: '3 hr', servings: 4, diff: 'Medium',
    art: { type: 'plate', variant: 'tandir', bg: ['#d98b5f', '#8a3b2b'] },
    ing: [
      ['🥩', 'Lamb shoulder', '1 kg'], ['🧄', 'Garlic', '4 cloves'], ['🧈', 'Butter', '2 tbsp'],
      ['🌿', 'Thyme & rosemary', 'a few sprigs'], ['🧂', 'Salt & pepper', 'to taste'],
      ['💧', 'Water', '1 cup'], ['🍚', 'Rice', 'to serve']
    ],
    steps: [
      ['🔪', 'Pierce the lamb & push in garlic cloves.'],
      ['🧂', 'Rub with butter, salt & herbs.'],
      ['🫕', 'Place in a pot with the water & cover.'],
      ['🔥', 'Slow roast at 160°C until tender.', 180],
      ['🍖', 'Shred the meat with two forks.'],
      ['🍚', 'Serve over rice with the juices.']
    ]
  },
  {
    id: 'tavuk-sis', name: 'Tavuk Şiş', sub: 'Chicken Skewers', emoji: '🍢',
    cat: 'chicken', time: '30 min', servings: 4, diff: 'Easy',
    art: { type: 'plate', variant: 'skewer', bg: ['#ffd166', '#e08a1e'] },
    ing: [
      ['🍗', 'Chicken breast', '600 g'], ['🥛', 'Yogurt', '½ cup'], ['🫒', 'Olive oil', '2 tbsp'],
      ['🍋', 'Lemon', '1'], ['🧄', 'Garlic', '2 cloves'], ['🌶️', 'Paprika', '1 tsp'],
      ['🧂', 'Salt', 'to taste'], ['🫑', 'Peppers', '2']
    ],
    steps: [
      ['🔪', 'Cut the chicken into cubes.'],
      ['🥛', 'Marinate in yogurt, lemon & spices.', 30],
      ['🍢', 'Thread with peppers onto skewers.'],
      ['🔥', 'Grill, turning until golden.', 12],
      ['🍋', 'Squeeze lemon over & serve.']
    ]
  },
  {
    id: 'tavuk-sote', name: 'Tavuk Sote', sub: 'Chicken Sauté', emoji: '🍛',
    cat: 'chicken', time: '30 min', servings: 4, diff: 'Easy',
    art: { type: 'pan', bg: ['#ffb36b', '#d9642e'], base: '#e8b04a',
           chunks: ['#d98a3a', '#c96a2e', '#e2452f', '#5b9c3e', '#f0c060'], garnish: ['#3f7a2a', '#fff3d0'], seed: 8 },
    ing: [
      ['🍗', 'Chicken', '600 g'], ['🍅', 'Tomato', '2'], ['🫑', 'Pepper', '2'],
      ['🧅', 'Onion', '1'], ['🧄', 'Garlic', '2 cloves'], ['🧈', 'Butter', '1 tbsp'],
      ['🌶️', 'Paprika', '1 tsp'], ['🧂', 'Salt', 'to taste']
    ],
    steps: [
      ['🔪', 'Dice the chicken & vegetables.'],
      ['🧈', 'Brown the chicken in butter.'],
      ['🧅', 'Add onion & pepper; sauté softly.'],
      ['🍅', 'Add tomato & paprika.'],
      ['🔥', 'Simmer until the chicken is cooked.', 15],
      ['🍽️', 'Serve hot with rice.']
    ]
  },
  {
    id: 'menemen', name: 'Menemen', sub: 'Turkish Eggs with Tomato', emoji: '🍳',
    cat: 'mains', time: '15 min', servings: 2, diff: 'Easy',
    art: { type: 'pan', bg: ['#ffd36b', '#ef7f3a'], base: '#f3c04f',
           chunks: ['#e2452f', '#f26a4f', '#fff6df', '#ffdf8a', '#5b9c3e'], garnish: ['#3f7a2a', '#e2452f'], seed: 12 },
    ing: [
      ['🥚', 'Eggs', '4'], ['🍅', 'Tomatoes', '3'], ['🫑', 'Green pepper', '2'],
      ['🧈', 'Butter', '1 tbsp'], ['🧂', 'Salt & pepper', 'to taste'], ['🌿', 'Parsley', 'to garnish']
    ],
    steps: [
      ['🫑', 'Sauté chopped peppers in butter.'],
      ['🍅', 'Add grated tomatoes.'],
      ['🔥', 'Cook until thick & jammy.', 5],
      ['🥚', 'Crack in the eggs.'],
      ['🌀', 'Stir gently until just creamy.'],
      ['🌿', 'Top with parsley & serve with bread.']
    ]
  },
  {
    id: 'kuru-fasulye', name: 'Kuru Fasulye', sub: 'White Bean Stew', emoji: '🫘',
    cat: 'mains', time: '60 min', servings: 4, diff: 'Easy',
    art: { type: 'pot', bg: ['#ff9a6b', '#b83b2a'], pot: '#c4623f', stew: '#b83e22',
           chunks: ['#f3d9a4', '#e8c37e', '#a8391e'], garnish: ['#4f8a3d', '#e2452f'], seed: 6 },
    ing: [
      ['🫘', 'White beans', '2 cups'], ['🧅', 'Onion', '1'], ['🍅', 'Tomato paste', '1 tbsp'],
      ['🫑', 'Pepper paste', '1 tbsp'], ['🧈', 'Butter', '1 tbsp'], ['💧', 'Water', '4 cups'],
      ['🧂', 'Salt', 'to taste'], ['🍚', 'Rice', 'to serve']
    ],
    steps: [
      ['🫘', 'Soak beans overnight; boil until tender.'],
      ['🧅', 'Sauté the onion in butter.'],
      ['🍅', 'Add tomato & pepper paste.'],
      ['🫘', 'Add the beans & water.'],
      ['🔥', 'Simmer until rich & thick.', 30],
      ['🍚', 'Serve bubbling hot with rice.']
    ]
  },
  {
    id: 'imam-bayildi', name: 'İmam Bayıldı', sub: 'Stuffed Eggplant', emoji: '🍆',
    cat: 'mains', time: '50 min', servings: 4, diff: 'Easy',
    art: { type: 'plate', variant: 'eggplant', bg: ['#c9a7e8', '#7a4fa3'] },
    ing: [
      ['🍆', 'Eggplants', '4'], ['🧅', 'Onions', '2'], ['🍅', 'Tomatoes', '3'],
      ['🧄', 'Garlic', '3 cloves'], ['🫒', 'Olive oil', '4 tbsp'], ['🌿', 'Parsley', 'a handful'],
      ['🧂', 'Salt & sugar', 'to taste']
    ],
    steps: [
      ['🍆', 'Cut eggplants lengthwise & fry lightly.'],
      ['🧅', 'Sauté onions & garlic in olive oil.'],
      ['🍅', 'Add tomatoes & simmer a little.'],
      ['🥄', 'Stuff the eggplants with the mixture.'],
      ['🔥', 'Add a splash of water & cook gently.', 25],
      ['🌿', 'Cool & serve with parsley.']
    ]
  },
  {
    id: 'manti', name: 'Mantı', sub: 'Turkish Dumplings', emoji: '🥟',
    cat: 'mains', time: '60 min', servings: 4, diff: 'Medium',
    art: { type: 'plate', variant: 'manti', bg: ['#ffe1a8', '#e0a45c'] },
    ing: [
      ['🌾', 'Flour', '2 cups'], ['🥚', 'Egg', '1'], ['💧', 'Water', '½ cup'],
      ['🥩', 'Minced beef', '200 g'], ['🧅', 'Onion', '1'], ['🥛', 'Yogurt', '1½ cups'],
      ['🧄', 'Garlic', '1 clove'], ['🧈', 'Butter', '1 tbsp'], ['🌶️', 'Chili flakes', '1 tsp']
    ],
    steps: [
      ['🌾', 'Knead flour, egg & water into a dough.'],
      ['🥩', 'Mix beef with grated onion.'],
      ['🔪', 'Roll dough thin & cut small squares.'],
      ['🥟', 'Fill & pinch each dumpling closed.'],
      ['🔥', 'Boil in salted water until they float.', 8],
      ['🥛', 'Top with garlic yogurt & chili butter.']
    ]
  }
];
RECIPES.push(
  {
    id: 'coban', name: 'Çoban Salatası', sub: 'Shepherd Salad', emoji: '🥗',
    cat: 'salads', time: '10 min', servings: 2, diff: 'Easy',
    art: { type: 'plate', variant: 'salad', bg: ['#a8e0a1', '#3f9b5a'] },
    ing: [
      ['🍅', 'Tomatoes', '3'], ['🥒', 'Cucumber', '1'], ['🫑', 'Green pepper', '1'],
      ['🧅', 'Red onion', '½'], ['🌿', 'Parsley', 'a handful'], ['🫒', 'Olive oil', '2 tbsp'],
      ['🍋', 'Lemon', '½'], ['🧀', 'Feta', '50 g']
    ],
    steps: [
      ['🔪', 'Chop the tomatoes & cucumber.'],
      ['🫑', 'Slice the pepper & onion.'],
      ['🌿', 'Add chopped parsley.'],
      ['🥣', 'Toss with olive oil & lemon.'],
      ['🧀', 'Crumble feta on top.'],
      ['🍽️', 'Serve fresh & crunchy.']
    ]
  },
  {
    id: 'cacik', name: 'Cacık', sub: 'Yogurt Cucumber Dip', emoji: '🥒',
    cat: 'salads', time: '10 min', servings: 2, diff: 'Easy',
    art: { type: 'soup', bg: ['#bfe8dd', '#3fa896'], soup: '#fdfbf3', swirl: '#cfe8c0',
           toppings: ['#4f8a3d', '#8cc152', '#e2452f'], bowl: '#ffffff', seed: 17 },
    ing: [
      ['🥒', 'Cucumber', '1'], ['🥛', 'Yogurt', '2 cups'], ['🧄', 'Garlic', '1 clove'],
      ['🌿', 'Dried mint', '1 tsp'], ['🫒', 'Olive oil', '1 tbsp'], ['🧂', 'Salt', 'to taste'],
      ['💧', 'Cold water', '½ cup']
    ],
    steps: [
      ['🥒', 'Grate the cucumber & squeeze it dry.'],
      ['🥛', 'Whisk yogurt with cold water & salt.'],
      ['🧄', 'Add grated garlic.'],
      ['🥒', 'Stir in the cucumber.'],
      ['🌿', 'Drizzle with olive oil & mint.'],
      ['🧊', 'Serve chilled.']
    ]
  },
  {
    id: 'kisir', name: 'Kısır', sub: 'Bulgur Salad', emoji: '🌾',
    cat: 'salads', time: '25 min', servings: 4, diff: 'Easy',
    art: { type: 'soup', bg: ['#ffcf8a', '#e07b3c'], soup: '#dd7a2e', swirl: '#f6b04a',
           toppings: ['#4f8a3d', '#d94b2b', '#ffe1a0'], bowl: '#fff8ea', seed: 21 },
    ing: [
      ['🌾', 'Fine bulgur', '1 cup'], ['🍅', 'Tomato paste', '2 tbsp'], ['🍅', 'Tomatoes', '2'],
      ['🫑', 'Pepper', '1'], ['🧅', 'Green onions', '3'], ['🌿', 'Parsley', 'a handful'],
      ['🍋', 'Lemon', '1'], ['🫒', 'Olive oil', '3 tbsp'], ['🌶️', 'Chili flakes', '1 tsp']
    ],
    steps: [
      ['🌾', 'Cover bulgur with hot water & rest.', 10],
      ['🍅', 'Mix in the tomato paste.'],
      ['🔪', 'Chop the vegetables finely.'],
      ['🥣', 'Toss everything with oil & lemon.'],
      ['🍋', 'Season with salt & chili.'],
      ['🥬', 'Serve in lettuce cups.']
    ]
  },
  {
    id: 'simit', name: 'Simit', sub: 'Sesame Bread Ring', emoji: '🥨',
    cat: 'bread', time: '50 min', servings: 4, diff: 'Medium',
    art: { type: 'ring', bg: ['#ffd59a', '#d48a3d'] },
    ing: [
      ['🌾', 'Flour', '3 cups'], ['🥛', 'Warm milk', '1 cup'], ['🫒', 'Oil', '2 tbsp'],
      ['🍬', 'Sugar', '1 tsp'], ['🧂', 'Salt', '1 tsp'], ['🫧', 'Yeast', '1 sachet'],
      ['🍯', 'Molasses', '2 tbsp'], ['🌰', 'Sesame seeds', '½ cup']
    ],
    steps: [
      ['🫧', 'Mix yeast, milk & sugar; rest.', 10],
      ['🌾', 'Knead in flour, oil & salt.'],
      ['🥨', 'Cut & roll into rings.'],
      ['🍯', 'Dip in molasses water & sesame.'],
      ['🔥', 'Bake at 200°C until golden.', 20],
      ['☕', 'Enjoy warm with Turkish tea!']
    ]
  },
  {
    id: 'lahmacun', name: 'Lahmacun', sub: 'Turkish Thin Flatbread', emoji: '🫓',
    cat: 'bread', time: '45 min', servings: 4, diff: 'Medium',
    art: { type: 'flatbread', variant: 'lahmacun', bg: ['#ffb08a', '#d9533a'] },
    ing: [
      ['🌾', 'Flour', '2 cups'], ['🫧', 'Yeast', '1 sachet'], ['💧', 'Warm water', '¾ cup'],
      ['🥩', 'Minced beef', '250 g'], ['🍅', 'Tomato', '1'], ['🫑', 'Pepper', '1'],
      ['🧅', 'Onion', '1'], ['🌿', 'Parsley', 'a handful'], ['🍅', 'Tomato paste', '1 tbsp'],
      ['🌶️', 'Chili flakes', '1 tsp']
    ],
    steps: [
      ['🌾', 'Knead dough & let it rise.', 30],
      ['🥩', 'Blend beef with vegetables & paste.'],
      ['🫓', 'Roll the dough into thin rounds.'],
      ['🥄', 'Spread the topping thinly.'],
      ['🔥', 'Bake very hot until crisp.', 8],
      ['🍋', 'Roll up with parsley & lemon.']
    ]
  },
  {
    id: 'pide', name: 'Peynirli Pide', sub: 'Cheese Boat Flatbread', emoji: '🧀',
    cat: 'bread', time: '45 min', servings: 2, diff: 'Medium',
    art: { type: 'flatbread', variant: 'pide', bg: ['#ffe09a', '#e3a63f'] },
    ing: [
      ['🌾', 'Flour', '2 cups'], ['🫧', 'Yeast', '1 sachet'], ['💧', 'Warm water', '¾ cup'],
      ['🧀', 'White cheese', '1 cup'], ['🥚', 'Egg yolk', '1'], ['🧈', 'Butter', '1 tbsp'],
      ['🌿', 'Parsley', 'a handful']
    ],
    steps: [
      ['🌾', 'Knead dough & let it rest.', 30],
      ['🫓', 'Roll into oval flatbreads.'],
      ['🧀', 'Fill with cheese & parsley.'],
      ['🥚', 'Fold the edges & brush with yolk.'],
      ['🔥', 'Bake at 220°C until golden.', 12],
      ['🧈', 'Brush with butter & slice.']
    ]
  },
  {
    id: 'baklava', name: 'Baklava', sub: 'Pistachio Phyllo Pastry', emoji: '🍯',
    cat: 'desserts', time: '60 min', servings: 6, diff: 'Medium',
    art: { type: 'pastry', variant: 'baklava', bg: ['#ffe7a3', '#d99a2b'] },
    ing: [
      ['🫓', 'Phyllo sheets', '20'], ['🧈', 'Melted butter', '1 cup'],
      ['🌰', 'Pistachios', '1½ cups'], ['🍬', 'Sugar', '1½ cups'], ['💧', 'Water', '1 cup'],
      ['🍋', 'Lemon', '½'], ['🍯', 'Honey', '2 tbsp']
    ],
    steps: [
      ['🧈', 'Brush each phyllo sheet with butter.'],
      ['🫓', 'Layer half the sheets in a tray.'],
      ['🌰', 'Sprinkle chopped pistachios.'],
      ['🫓', 'Layer the rest on top.'],
      ['🔥', 'Cut diamonds & bake golden.', 35],
      ['🍯', 'Pour warm syrup over & rest.']
    ]
  },
  {
    id: 'kunefe', name: 'Künefe', sub: 'Cheesy Kadayıf Dessert', emoji: '🧀',
    cat: 'desserts', time: '40 min', servings: 4, diff: 'Medium',
    art: { type: 'pastry', variant: 'kunefe', bg: ['#ffd08a', '#c97a1f'] },
    ing: [
      ['🧵', 'Kadayıf shreds', '300 g'], ['🧈', 'Butter', '½ cup'], ['🧀', 'Stretchy cheese', '200 g'],
      ['🍬', 'Sugar', '1 cup'], ['💧', 'Water', '1 cup'], ['🍋', 'Lemon', 'a few drops'],
      ['🌰', 'Pistachios', '2 tbsp']
    ],
    steps: [
      ['🧈', 'Mix kadayıf with melted butter.'],
      ['🍬', 'Boil sugar, water & lemon for syrup.'],
      ['🥘', 'Press half the kadayıf in a pan.'],
      ['🧀', 'Add cheese & cover with the rest.'],
      ['🔥', 'Cook both sides until golden.'],
      ['🍯', 'Soak in syrup & top with pistachio.']
    ]
  },
  {
    id: 'sutlac', name: 'Sütlaç', sub: 'Baked Rice Pudding', emoji: '🍮',
    cat: 'desserts', time: '45 min', servings: 4, diff: 'Easy',
    art: { type: 'soup', bg: ['#f6d7c3', '#c98f6b'], soup: '#fff3dc', swirl: '#e8b46a',
           toppings: ['#b5622a', '#fffdf5'], bowl: '#ffffff', seed: 27 },
    ing: [
      ['🍚', 'Rice', '½ cup'], ['🥛', 'Milk', '4 cups'], ['🍬', 'Sugar', '½ cup'],
      ['🌽', 'Cornstarch', '2 tbsp'], ['💧', 'Water', '2 cups'], ['🧂', 'Vanilla', 'a pinch'],
      ['🍒', 'Cherries', 'to top']
    ],
    steps: [
      ['💧', 'Simmer rice in water until soft.', 15],
      ['🥛', 'Add milk & sugar.'],
      ['🌽', 'Stir in the cornstarch slurry.'],
      ['🔥', 'Cook until thick, stirring.', 10],
      ['🥣', 'Pour into ovenproof bowls.'],
      ['🔥', 'Bake until the tops are golden.', 10],
      ['🍒', 'Chill & top with cherries.']
    ]
  },
  {
    id: 'turk-kahvesi', name: 'Türk Kahvesi', sub: 'Turkish Coffee', emoji: '☕',
    cat: 'drinks', time: '10 min', servings: 2, diff: 'Easy',
    art: { type: 'glass', variant: 'coffee', bg: ['#d9a37a', '#7a4a32'] },
    ing: [
      ['☕', 'Fine coffee', '2 tbsp'], ['💧', 'Cold water', '1 cup'],
      ['🍬', 'Sugar (optional)', '1 tsp'], ['🌰', 'Pistachios', 'to serve']
    ],
    steps: [
      ['💧', 'Add water, coffee & sugar to a cezve.'],
      ['☕', 'Stir well over low heat.'],
      ['🔥', 'Heat until foam rises — do not boil.', 5],
      ['🥄', 'Spoon the foam into the cups.'],
      ['🔥', 'Return & bring to foam once more.'],
      ['🍬', 'Serve with water & Turkish delight.']
    ]
  },
  {
    id: 'cay', name: 'Türk Çayı', sub: 'Turkish Tea', emoji: '🫖',
    cat: 'drinks', time: '10 min', servings: 2, diff: 'Easy',
    art: { type: 'glass', variant: 'tea', bg: ['#ffb37a', '#c9522e'], liquid: '#c9521f', liquidTop: '#f08a2e' },
    ing: [
      ['🍃', 'Black tea', '2 tbsp'], ['💧', 'Water', '4 cups'],
      ['🍬', 'Sugar cubes', 'optional'], ['🫖', 'Teapot', '1']
    ],
    steps: [
      ['💧', 'Boil water in a kettle.'],
      ['🫖', 'Put tea leaves in the upper pot.'],
      ['☕', 'Pour boiling water over the tea.'],
      ['🔥', 'Steep gently until deep amber.', 8],
      ['🥃', 'Fill tulip glasses halfway.'],
      ['☕', 'Top with hot water & serve.']
    ]
  },
  {
    id: 'ayran', name: 'Ayran', sub: 'Frothy Yogurt Drink', emoji: '🥛',
    cat: 'drinks', time: '5 min', servings: 2, diff: 'Easy',
    art: { type: 'glass', variant: 'ayran', bg: ['#bfe3f2', '#4f9fc4'] },
    ing: [
      ['🥛', 'Yogurt', '2 cups'], ['💧', 'Cold water', '1 cup'], ['🧂', 'Salt', '½ tsp'],
      ['🌿', 'Dried mint', 'a pinch'], ['🧊', 'Ice cubes', '4']
    ],
    steps: [
      ['🥛', 'Add yogurt to a jug.'],
      ['💧', 'Pour in the cold water.'],
      ['🧂', 'Add salt.'],
      ['🌀', 'Whisk until frothy.'],
      ['🧊', 'Drop in ice cubes.'],
      ['🌿', 'Sprinkle mint & serve cold.']
    ]
  }
);
/* ============================================================
   SVG food illustration generator — cohesive modern flat style
   ============================================================ */

let uidCounter = 0;

function rng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function scatter(n, seed, cx, cy, rx, ry, colors, rMin, rMax, shape = 'circle') {
  const rand = rng(seed);
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const c = colors[Math.floor(rand() * colors.length)];
    const r = rMin + rand() * (rMax - rMin);
    const rot = Math.round(rand() * 180);
    if (shape === 'rect') {
      out += `<rect x="${(x - r).toFixed(1)}" y="${(y - r * .72).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 1.44).toFixed(1)}" rx="${(r * .38).toFixed(1)}" fill="${c}" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    } else {
      out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${c}"/>`;
    }
  }
  return out;
}

function steam(x, y) {
  return `<g class="art-steam" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="5" stroke-linecap="round">
    <path d="M${x} ${y} q -9 -13 0 -25 q 9 -12 0 -24"/>
    <path d="M${x + 24} ${y + 8} q -8 -11 0 -21 q 8 -11 0 -19" opacity=".75"/>
    <path d="M${x - 24} ${y + 10} q -8 -11 0 -21 q 8 -11 0 -19" opacity=".65"/>
  </g>`;
}

function lemonWedge(x, y, rot = -18) {
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M-26 0 A26 26 0 0 1 26 0 Z" fill="#ffd84a"/>
    <path d="M-20 0 A20 20 0 0 1 20 0 Z" fill="#fff4ae"/>
    <path d="M0 -20 V0 M-12 -16 L-6 0 M12 -16 L6 0" stroke="#ffe066" stroke-width="2.5" fill="none"/>
    <path d="M-26 0 H26" stroke="#e8b62e" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

function bgDecor() {
  return `
    <circle cx="46" cy="42" r="20" fill="rgba(255,255,255,.16)"/>
    <circle cx="72" cy="74" r="8" fill="rgba(255,255,255,.14)"/>
    <circle cx="352" cy="58" r="30" fill="rgba(255,255,255,.12)"/>
    <circle cx="330" cy="236" r="16" fill="rgba(255,255,255,.12)"/>
    <circle cx="26" cy="252" r="26" fill="rgba(255,255,255,.08)"/>
    <circle cx="376" cy="176" r="7" fill="rgba(255,255,255,.16)"/>`;
}

function soupScene(a) {
  const b = a.bowl || '#fffbf2';
  return `
    <ellipse cx="200" cy="246" rx="132" ry="22" fill="SHADOW"/>
    <path d="M70 168 Q74 240 200 254 Q326 240 330 168 Z" fill="${b}"/>
    <path d="M70 168 Q74 240 200 254 Q326 240 330 168 Z" fill="rgba(120,70,30,.08)"/>
    <path d="M92 190 Q100 226 142 240" stroke="rgba(255,255,255,.65)" stroke-width="7" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="168" rx="130" ry="56" fill="${b}"/>
    <ellipse cx="200" cy="168" rx="130" ry="56" fill="none" stroke="rgba(120,80,40,.12)" stroke-width="4"/>
    <ellipse cx="200" cy="166" rx="110" ry="43" fill="${a.soup}"/>
    <ellipse cx="200" cy="172" rx="110" ry="43" fill="rgba(0,0,0,.05)"/>
    <path d="M136 168 q 26 -24 62 -10 q 34 14 66 -10" stroke="${a.swirl}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".92"/>
    ${scatter(16, a.seed || 7, 200, 164, 84, 28, a.toppings, 2.5, 5.5)}
    <ellipse cx="200" cy="166" rx="110" ry="43" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
    ${steam(162, 144)}${steam(228, 148)}
    ${a.lemon ? lemonWedge(326, 216) : ''}
  `;
}

function panScene(a) {
  return `
    <ellipse cx="196" cy="250" rx="150" ry="22" fill="SHADOW"/>
    <g transform="rotate(-10 196 180)">
      <rect x="292" y="167" width="128" height="28" rx="14" fill="#3a322e"/>
      <circle cx="296" cy="181" r="22" fill="#2f2825"/>
      <ellipse cx="196" cy="180" rx="146" ry="102" fill="#2f2825"/>
      <ellipse cx="196" cy="176" rx="134" ry="92" fill="#443b37"/>
      <ellipse cx="196" cy="176" rx="118" ry="78" fill="${a.base}"/>
      <ellipse cx="196" cy="176" rx="118" ry="78" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="5"/>
      ${scatter(22, a.seed || 3, 196, 174, 88, 54, a.chunks, 7, 14, 'rect')}
      ${scatter(10, (a.seed || 3) + 5, 196, 174, 80, 48, a.garnish, 3, 6)}
    </g>
    ${steam(164, 108)}${steam(226, 112)}
  `;
}

function potScene(a) {
  const p = a.pot || '#c86a4a';
  return `
    <ellipse cx="200" cy="250" rx="130" ry="20" fill="SHADOW"/>
    <circle cx="64" cy="176" r="20" fill="none" stroke="${p}" stroke-width="10"/>
    <circle cx="336" cy="176" r="20" fill="none" stroke="${p}" stroke-width="10"/>
    <path d="M86 156 h228 a18 18 0 0 1 18 18 v36 a62 62 0 0 1 -62 58 h-140 a62 62 0 0 1 -62 -58 v-36 a18 18 0 0 1 18 -18z" fill="${p}"/>
    <path d="M108 188 v24 a44 44 0 0 0 36 42" stroke="rgba(255,255,255,.28)" stroke-width="10" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="153" rx="122" ry="46" fill="rgba(60,20,5,.28)"/>
    <ellipse cx="200" cy="153" rx="122" ry="46" fill="${p}"/>
    <ellipse cx="200" cy="151" rx="110" ry="38" fill="${a.stew}"/>
    ${scatter(22, a.seed || 4, 200, 150, 82, 26, a.chunks, 6, 11)}
    ${scatter(8, (a.seed || 4) + 3, 200, 150, 80, 24, a.garnish, 2.5, 5)}
    <ellipse cx="200" cy="151" rx="110" ry="38" fill="none" stroke="rgba(0,0,0,.10)" stroke-width="4"/>
    ${steam(160, 126)}${steam(228, 128)}
  `;
}

function plateBase() {
  return `
    <ellipse cx="200" cy="246" rx="142" ry="22" fill="SHADOW"/>
    <ellipse cx="200" cy="184" rx="154" ry="106" fill="#fffdf8"/>
    <ellipse cx="200" cy="184" rx="140" ry="94" fill="#ffffff"/>
    <ellipse cx="200" cy="184" rx="112" ry="74" fill="none" stroke="rgba(140,100,60,.12)" stroke-width="3"/>
  `;
}

function vegGarnish() {
  return `
    <g>
      <circle cx="318" cy="146" r="20" fill="#e2452f"/>
      <circle cx="318" cy="146" r="13" fill="#f26a4f"/>
      <circle cx="313" cy="141" r="3.5" fill="#ffd0a8"/>
      <path d="M302 214 q 14 -20 36 -9 q -4 19 -23 21 q -13 0 -13 -12z" fill="#5b9c3e"/>
      <path d="M312 212 q 8 -6 16 -2" stroke="#3f7a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>`;
}

function kebabVariant() {
  const stick = (x, y, len) => `<g transform="rotate(-14 ${x} ${y})">
    <rect x="${x - len / 2}" y="${y - 16}" width="${len}" height="32" rx="16" fill="#96391f"/>
    <path d="M${x - len / 2 + 14} ${y - 6} H${x + len / 2 - 12} M${x - len / 2 + 14} ${y + 5} H${x + len / 2 - 14}" stroke="rgba(35,10,0,.24)" stroke-width="4" stroke-linecap="round"/>
    <path d="M${x - len / 2 + 16} ${y - 11} H${x + len / 2 - 20}" stroke="rgba(255,180,120,.35)" stroke-width="4" stroke-linecap="round"/>
    <line x1="${x - len / 2 - 16}" y1="${y}" x2="${x + len / 2 + 20}" y2="${y}" stroke="#d9d4cc" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
  return plateBase() + `
    <ellipse cx="200" cy="186" rx="120" ry="72" fill="#f0c987"/>
    <ellipse cx="200" cy="186" rx="120" ry="72" fill="none" stroke="rgba(140,90,30,.18)" stroke-width="4"/>
    ${stick(188, 152, 128)}
    ${stick(202, 180, 132)}
    ${stick(216, 208, 128)}
    ${vegGarnish()}
    ${scatter(8, 14, 248, 234, 40, 12, ['#fff6e0', '#e2452f', '#4f8a3d'], 3, 4.5)}
  `;
}

function kofteVariant() {
  const patty = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})">
    <ellipse cx="${x}" cy="${y + 3}" rx="44" ry="25" fill="rgba(60,25,5,.18)"/>
    <ellipse cx="${x}" cy="${y}" rx="44" ry="25" fill="#8a4526"/>
    <ellipse cx="${x}" cy="${y - 2}" rx="40" ry="21" fill="#a85a32"/>
    <path d="M${x - 27} ${y - 5} H${x + 27} M${x - 22} ${y + 5} H${x + 24}" stroke="rgba(40,15,5,.32)" stroke-width="4" stroke-linecap="round"/>
  </g>`;
  return plateBase() + `
    ${patty(158, 148, -20)}
    ${patty(248, 144, 16)}
    ${patty(164, 212, 14)}
    ${patty(250, 208, -14)}
    <g>
      <circle cx="322" cy="176" r="17" fill="#e2452f"/>
      <circle cx="322" cy="176" r="11" fill="#f26a4f"/>
      <circle cx="318" cy="173" r="3" fill="#ffd0a8"/>
    </g>
    <path d="M290 232 q 12 -18 32 -8 q -4 17 -21 19 q -12 0 -11 -11z" fill="#5b9c3e"/>
    ${scatter(9, 23, 200, 184, 70, 46, ['#4f8a3d', '#6aa84f'], 2.5, 4.5)}
  `;
}

function saladVariant() {
  return plateBase() + `
    <ellipse cx="200" cy="188" rx="104" ry="66" fill="#eef7df" opacity=".75"/>
    ${scatter(34, 11, 200, 178, 84, 52, ['#e2452f', '#f26a4f', '#5b9c3e', '#8cc152', '#fff6e0', '#f4a52c', '#ffffff'], 7, 13, 'rect')}
    ${scatter(16, 21, 200, 176, 82, 48, ['#fffdf5', '#ffe9d2', '#f7f1e3'], 5, 8, 'rect')}
    ${scatter(12, 27, 200, 174, 84, 46, ['#4f8a3d', '#3f7a2a'], 2.5, 4.5)}
  `;
}

function eggplantVariant() {
  const half = (x, y, rot, w, h, seed) => `<g transform="rotate(${rot} ${x} ${y})">
    <ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#4f2670"/>
    <ellipse cx="${x}" cy="${y}" rx="${w - 7}" ry="${h - 5}" fill="#7a3fa0"/>
    <ellipse cx="${x}" cy="${y}" rx="${w - 17}" ry="${h - 11}" fill="#f0c46a"/>
    ${scatter(9, seed, x, y, w - 30, h - 16, ['#d94b2b', '#a83d20', '#ffe2a0', '#4f8a3d'], 4, 7)}
  </g>`;
  return plateBase() + `
    ${half(200, 154, -6, 98, 36, 31)}
    ${half(200, 210, 5, 98, 36, 37)}
    ${scatter(10, 41, 200, 182, 96, 60, ['#4f8a3d', '#6aa84f'], 2.5, 4.5)}
    ${lemonWedge(318, 166, 22)}
  `;
}

function mantiVariant() {
  let dumplings = '';
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const x = 200 + Math.cos(ang) * 88;
    const y = 184 + Math.sin(ang) * 54;
    const rot = (ang * 180) / Math.PI + 90;
    dumplings += `<g transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})">
      <rect x="${(x - 14).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="28" height="22" rx="8" fill="#f0cf95" stroke="#d6a963" stroke-width="2"/>
      <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#8a4526"/>
    </g>`;
  }
  return plateBase() + `
    <ellipse cx="200" cy="184" rx="108" ry="68" fill="#fffdf5"/>
    <path d="M140 184 q 24 -20 60 -6 q 34 14 60 -8" stroke="#f7ecd8" stroke-width="8" fill="none" stroke-linecap="round"/>
    ${dumplings}
    <ellipse cx="200" cy="184" rx="40" ry="24" fill="#fffef9"/>
    ${scatter(10, 43, 200, 182, 34, 18, ['#4f8a3d', '#3f7a2a'], 2, 3.5)}
    ${scatter(9, 47, 200, 184, 56, 34, ['#e2452f', '#f4a52c'], 3, 5)}
  `;
}

function tandirVariant() {
  return plateBase() + `
    <ellipse cx="200" cy="190" rx="122" ry="74" fill="#fff7e4"/>
    <ellipse cx="200" cy="190" rx="122" ry="74" fill="none" stroke="rgba(160,110,40,.14)" stroke-width="4"/>
    ${scatter(46, 31, 200, 188, 102, 56, ['#fffdf5', '#f7e6bd', '#ffe9a8'], 2.5, 4.5, 'rect')}
    <ellipse cx="184" cy="176" rx="68" ry="42" fill="rgba(60,25,5,.16)"/>
    ${scatter(18, 41, 186, 174, 58, 34, ['#8a4526', '#a85a32', '#6e3419', '#b86a3c'], 9, 16, 'rect')}
    ${scatter(10, 53, 186, 172, 52, 28, ['#d98a3a', '#c9762e'], 3, 5)}
    <path d="M296 196 q 12 -20 34 -10 q -4 19 -22 21 q -13 0 -12 -11z" fill="#5b9c3e"/>
    <circle cx="314" cy="158" r="16" fill="#e2452f"/>
    <circle cx="314" cy="158" r="10" fill="#f26a4f"/>
  `;
}

function skewerVariant() {
  const s = (x, y, rot, len) => {
    const chunks = ['#e8a94a', '#d98a3a', '#f0c060', '#e2452f', '#5b9c3e', '#e8a94a', '#d98a3a'];
    let out = `<g transform="rotate(${rot} ${x} ${y})"><line x1="${x - len / 2 - 12}" y1="${y}" x2="${x + len / 2 + 16}" y2="${y}" stroke="#d9d4cc" stroke-width="3.5" stroke-linecap="round"/>`;
    const n = 6;
    for (let i = 0; i < n; i++) {
      const cx = x - len / 2 + 16 + (i * (len - 30)) / (n - 1);
      out += `<rect x="${(cx - 13).toFixed(1)}" y="${(y - 15).toFixed(1)}" width="26" height="30" rx="9" fill="${chunks[i]}"/>`;
      out += `<rect x="${(cx - 9).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="10" height="8" rx="4" fill="rgba(255,255,255,.25)"/>`;
    }
    return out + '</g>';
  };
  return plateBase() + `
    ${s(196, 160, -12, 188)}
    ${s(204, 206, -12, 188)}
    ${lemonWedge(316, 152, 24)}
    ${scatter(9, 61, 248, 232, 36, 10, ['#4f8a3d', '#6aa84f'], 2.5, 4.5)}
  `;
}

function lahmacunVariant() {
  return plateBase() + `
    <circle cx="200" cy="182" r="114" fill="#f0c987"/>
    <circle cx="200" cy="182" r="114" fill="none" stroke="rgba(140,90,30,.18)" stroke-width="4"/>
    <circle cx="200" cy="182" r="100" fill="#cf4027"/>
    ${scatter(38, 71, 200, 182, 72, 72, ['#b8331e', '#e2532f', '#f26a4f'], 4, 8)}
    ${scatter(22, 77, 200, 182, 80, 80, ['#4f8a3d', '#6aa84f', '#fff3d0'], 2, 4)}
    ${lemonWedge(322, 232, -14)}
    <path d="M66 214 q 16 -10 34 0 q -16 12 -34 0z" fill="#5b9c3e"/>
    <path d="M74 220 q 12 -6 22 0" stroke="#3f7a2a" stroke-width="3" fill="none"/>
  `;
}

function pideVariant() {
  return plateBase() + `
    <path d="M86 216 Q 78 150 140 118 Q 200 98 260 118 Q 322 150 314 216 Q 262 238 200 240 Q 138 238 86 216 Z" fill="#e9b45a"/>
    <path d="M108 208 Q 104 160 152 136 Q 200 120 248 136 Q 296 160 292 208 Q 250 224 200 226 Q 150 224 108 208 Z" fill="#f9ebc6"/>
    ${scatter(16, 83, 200, 176, 76, 34, ['#fffdf5', '#ffe9b0', '#fff3d6'], 6, 11)}
    <ellipse cx="176" cy="170" rx="14" ry="11" fill="#f4a52c"/>
    <ellipse cx="231" cy="186" rx="14" ry="11" fill="#f4a52c"/>
    ${scatter(10, 89, 200, 178, 70, 30, ['#4f8a3d', '#6aa84f'], 2, 4)}
  `;
}

function baklavaVariant(uid) {
  let pieces = '';
  const cols = ['#f4bf58', '#eeb144', '#f8cc6c', '#ecab3d'];
  let k = 0;
  for (let gy = 44; gy <= 300; gy += 42) {
    for (let gx = 40; gx <= 360; gx += 42) {
      pieces += `<rect x="${gx - 30}" y="${gy - 30}" width="60" height="60" fill="${cols[k++ % cols.length]}" stroke="#c98a2e" stroke-width="4" transform="rotate(45 ${gx} ${gy})"/>`;
      if ((k * 7) % 3 === 0) {
        pieces += `<circle cx="${gx}" cy="${gy}" r="5" fill="#6aa84f" opacity=".85"/>`;
      }
    }
  }
  return `
    <defs><clipPath id="tray${uid}"><rect x="76" y="92" width="248" height="152" rx="16"/></clipPath></defs>
    <ellipse cx="200" cy="256" rx="146" ry="18" fill="SHADOW"/>
    <rect x="60" y="76" width="280" height="184" rx="28" fill="#b9792a"/>
    <rect x="60" y="76" width="280" height="184" rx="28" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="4"/>
    <rect x="76" y="92" width="248" height="152" rx="16" fill="#e2a33a"/>
    <g clip-path="url(#tray${uid})">${pieces}</g>
    <rect x="76" y="92" width="248" height="152" rx="16" fill="none" stroke="rgba(120,70,10,.35)" stroke-width="5"/>
    ${scatter(12, 97, 200, 168, 100, 56, ['#6aa84f', '#8cc152'], 2.5, 4.5)}
  `;
}

function kunefeVariant() {
  const rand = rng(101);
  let threads = '';
  for (let i = 0; i < 70; i++) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    const x = 200 + Math.cos(a) * 96 * d;
    const y = 182 + Math.sin(a) * 62 * d;
    const len = 10 + rand() * 14;
    const rot = Math.floor(rand() * 360);
    const col = ['#f6c65c', '#f0b344', '#d99a32', '#ffd77a'][Math.floor(rand() * 4)];
    threads += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} q ${(len / 2).toFixed(1)} ${(-len / 2).toFixed(1)} ${len.toFixed(1)} 0" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round" transform="rotate(${rot} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  const cut = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="rgba(120,70,10,.3)" stroke-width="4" stroke-linecap="round"/>`;
  return `
    <ellipse cx="200" cy="250" rx="146" ry="20" fill="SHADOW"/>
    <ellipse cx="200" cy="184" rx="148" ry="104" fill="#3a322e"/>
    <ellipse cx="200" cy="184" rx="134" ry="92" fill="#544842"/>
    <ellipse cx="200" cy="182" rx="120" ry="80" fill="#d98f2e"/>
    <ellipse cx="200" cy="182" rx="106" ry="68" fill="#e8a63c"/>
    ${threads}
    ${cut(200, 118, 200, 248)}${cut(104, 182, 296, 182)}
    ${scatter(20, 103, 200, 180, 70, 42, ['#6aa84f', '#8cc152', '#4f8a3d'], 2.5, 4.5)}
  `;
}

function ringScene() {
  const rand = rng(127);
  let seeds = '';
  for (let i = 0; i < 54; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 62 + rand() * 30;
    const x = 200 + Math.cos(ang) * rad;
    const y = 180 + Math.sin(ang) * rad;
    const rot = (ang * 180) / Math.PI;
    seeds += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4.2" ry="2.4" fill="#f9e7b6" transform="rotate(${rot.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return plateBase() + `
    <circle cx="200" cy="180" r="78" fill="none" stroke="#8f5220" stroke-width="44"/>
    <circle cx="200" cy="180" r="78" fill="none" stroke="#b97630" stroke-width="34"/>
    <circle cx="200" cy="180" r="78" fill="none" stroke="#d18d42" stroke-width="18" opacity=".75" stroke-dasharray="28 16"/>
    ${seeds}
  `;
}

function teaScene(uid, a) {
  const glassPath = 'M150 66 C152 104 176 128 178 156 C180 186 166 218 158 236 H242 C234 218 220 186 222 156 C224 128 248 104 250 66 Z';
  return `
    <ellipse cx="200" cy="252" rx="128" ry="22" fill="SHADOW"/>
    <ellipse cx="200" cy="238" rx="96" ry="19" fill="#fffdf8"/>
    <ellipse cx="200" cy="236" rx="68" ry="12" fill="#f1e6d2"/>
    <clipPath id="g${uid}"><path d="${glassPath}"/></clipPath>
    <path d="${glassPath}" fill="rgba(255,255,255,.32)"/>
    <g clip-path="url(#g${uid})">
      <rect x="130" y="104" width="140" height="150" fill="${a.liquid || '#c9521f'}"/>
      <rect x="130" y="104" width="140" height="18" fill="${a.liquidTop || '#f08a2e'}"/>
      <rect x="146" y="104" width="16" height="150" fill="rgba(255,255,255,.28)"/>
    </g>
    <path d="${glassPath}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="5"/>
    <ellipse cx="200" cy="66" rx="50" ry="9" fill="none" stroke="rgba(255,255,255,.92)" stroke-width="5"/>
    <g transform="translate(286 226) rotate(14)">
      <rect x="-15" y="-12" width="30" height="24" rx="5" fill="#fffdf8"/>
      <rect x="-15" y="-3" width="30" height="6" fill="#f3e7d4"/>
    </g>
    ${steam(168, 58)}${steam(232, 62)}
  `;
}

function coffeeScene() {
  return `
    <ellipse cx="200" cy="246" rx="134" ry="24" fill="SHADOW"/>
    <ellipse cx="200" cy="232" rx="128" ry="27" fill="#fffdf8"/>
    <ellipse cx="200" cy="230" rx="96" ry="18" fill="#f3e7d4"/>
    <path d="M262 156 q 38 2 34 28 q -4 24 -40 24" fill="none" stroke="#fffdf8" stroke-width="13" stroke-linecap="round"/>
    <path d="M128 140 Q132 212 200 222 Q268 212 272 140 Z" fill="#fffdf8"/>
    <path d="M142 154 Q146 196 176 210" stroke="rgba(180,140,100,.2)" stroke-width="8" fill="none" stroke-linecap="round"/>
    <ellipse cx="200" cy="140" rx="72" ry="24" fill="#fffdf8"/>
    <ellipse cx="200" cy="140" rx="62" ry="18" fill="#5a3320"/>
    <ellipse cx="200" cy="140" rx="62" ry="18" fill="none" stroke="#c98a52" stroke-width="4" opacity=".85"/>
    <ellipse cx="188" cy="136" rx="18" ry="6" fill="rgba(255,255,255,.18)"/>
    <g transform="translate(304 210)">
      <rect x="-16" y="-14" width="32" height="28" rx="7" fill="#e9788f"/>
      <rect x="-16" y="-14" width="32" height="9" rx="4" fill="#f6a5b6"/>
      <circle cx="-8" cy="-8" r="2.5" fill="#fff" opacity=".8"/>
      <circle cx="6" cy="-6" r="2" fill="#fff" opacity=".8"/>
    </g>
    ${steam(170, 110)}${steam(230, 112)}
  `;
}

function ayranScene(uid) {
  const glassPath = 'M154 70 H246 L236 232 H164 Z';
  return `
    <ellipse cx="200" cy="250" rx="122" ry="22" fill="SHADOW"/>
    <ellipse cx="200" cy="236" rx="92" ry="19" fill="#fffdf8"/>
    <ellipse cx="200" cy="234" rx="64" ry="12" fill="#f1e6d2"/>
    <g transform="rotate(16 232 90)">
      <rect x="224" y="6" width="13" height="154" rx="6" fill="#e2452f"/>
      <rect x="224" y="30" width="13" height="12" fill="#fff"/>
      <rect x="224" y="66" width="13" height="12" fill="#fff"/>
      <rect x="224" y="102" width="13" height="12" fill="#fff"/>
    </g>
    <clipPath id="g${uid}"><path d="${glassPath}"/></clipPath>
    <path d="${glassPath}" fill="rgba(255,255,255,.32)"/>
    <g clip-path="url(#g${uid})">
      <rect x="140" y="86" width="120" height="150" fill="#fffdf5"/>
      <rect x="140" y="86" width="120" height="16" fill="#ffffff"/>
      <rect x="158" y="86" width="14" height="150" fill="rgba(255,255,255,.75)"/>
      <g transform="translate(210 130) rotate(14)"><rect x="-14" y="-14" width="28" height="28" rx="6" fill="rgba(205,235,248,.85)" stroke="rgba(255,255,255,.9)" stroke-width="3"/></g>
      <g transform="translate(186 168) rotate(-12)"><rect x="-15" y="-15" width="30" height="30" rx="6" fill="rgba(205,235,248,.8)" stroke="rgba(255,255,255,.9)" stroke-width="3"/></g>
    </g>
    <path d="${glassPath}" fill="none" stroke="rgba(255,255,255,.92)" stroke-width="5"/>
    <ellipse cx="200" cy="86" rx="46" ry="8" fill="#ffffff"/>
    <ellipse cx="200" cy="86" rx="46" ry="8" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="4"/>
    <circle cx="180" cy="84" r="5" fill="rgba(255,255,255,.9)"/>
    <circle cx="214" cy="88" r="4" fill="rgba(255,255,255,.85)"/>
    ${scatter(7, 113, 200, 90, 30, 5, ['#4f8a3d', '#6aa84f'], 2, 3.5)}
  `;
}

/* Real food photos live in assets/img/<recipe-id>.jpg.
   If a photo ever fails to load, the app falls back to the SVG illustration. */
window.__dishFallback = function (id) {
  const r = findRecipe(id);
  return r ? dishArt(r) : '';
};

function dishMedia(recipe, opts = {}) {
  const alt = opts.alt === undefined ? '' : opts.alt;
  return `<img class="art photo" src="assets/img/${recipe.id}.jpg" alt="${esc(alt)}" loading="${opts.eager ? 'eager' : 'lazy'}" decoding="async" onerror="this.onerror=null;this.outerHTML=window.__dishFallback('${recipe.id}')">`;
}

function dishArt(recipe) {
  const uid = 'u' + (++uidCounter);
  const a = recipe.art;
  const [c1, c2] = a.bg;
  let inner = '';
  if (a.type === 'soup') inner = soupScene(a);
  else if (a.type === 'pan') inner = panScene(a);
  else if (a.type === 'pot') inner = potScene(a);
  else if (a.type === 'ring') inner = ringScene();
  else if (a.type === 'glass') {
    if (a.variant === 'tea') inner = teaScene(uid, a);
    else if (a.variant === 'coffee') inner = coffeeScene();
    else inner = ayranScene(uid);
  } else if (a.type === 'pastry') {
    inner = a.variant === 'baklava' ? baklavaVariant(uid) : kunefeVariant();
  } else if (a.type === 'flatbread') {
    inner = a.variant === 'lahmacun' ? lahmacunVariant() : pideVariant();
  } else if (a.type === 'plate') {
    const variants = {
      kebab: kebabVariant, kofte: kofteVariant, salad: saladVariant,
      eggplant: eggplantVariant, manti: mantiVariant, tandir: tandirVariant,
      skewer: skewerVariant
    };
    inner = (variants[a.variant] || kebabVariant)();
  }

  return `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(recipe.name)}">
    <defs>
      <linearGradient id="bg${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="sh${uid}" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="rgba(40,15,0,.3)"/>
        <stop offset=".65" stop-color="rgba(40,15,0,.14)"/>
        <stop offset="1" stop-color="rgba(40,15,0,0)"/>
      </radialGradient>
    </defs>
    <rect width="400" height="300" fill="url(#bg${uid})"/>
    ${bgDecor()}
    ${inner.replaceAll('SHADOW', `url(#sh${uid})`)}
  </svg>`;
}
/* ============================================================
   App state & helpers
   ============================================================ */

const app = document.getElementById('app');

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function findRecipe(id) {
  return RECIPES.find(r => r.id === id);
}

const store = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }
};

let favorites = new Set(store.get('tk-favorites', []));
let cookedTotal = Number(store.get('tk-cooked', 0)) || 0;

function saveFavorites() { store.set('tk-favorites', [...favorites]); }
function recordCooked() { cookedTotal += 1; store.set('tk-cooked', cookedTotal); }

const state = { filter: 'all', query: '' };

function parseHash() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'recipe' && parts[1]) return { view: 'recipe', id: decodeURIComponent(parts[1]) };
  if (parts[0] === 'cook' && parts[1]) return { view: 'cook', id: decodeURIComponent(parts[1]) };
  if (parts[0] === 'favorites') return { view: 'favorites' };
  return { view: 'home' };
}

function pickOfDay() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const day = Math.floor((now - start) / 86400000);
  return RECIPES[day % RECIPES.length];
}

function filteredRecipes() {
  let list = RECIPES;
  if (state.filter !== 'all') list = list.filter(r => r.cat === state.filter);
  const q = state.query.trim().toLowerCase();
  if (q) {
    list = list.filter(r => {
      const haystack = [r.name, r.sub, r.emoji, ...r.ing.map(i => i[1])].join(' ').toLowerCase();
      return haystack.includes(q);
    });
  }
  return list;
}

function progressLabel(diff) {
  return diff === 'Easy' ? '⭐ Easy' : '⭐⭐ Medium';
}

/* ============================================================
   Shared UI pieces
   ============================================================ */

function topbar(opts = {}) {
  const n = favorites.size;
  return `<header class="topbar">
    <div class="wrap topbar-inner">
      ${opts.back ? `<a class="icon-btn" href="${opts.back}" aria-label="Go back">⬅️</a>` : ''}
      <a class="brand" href="#/" aria-label="Turkish Kitchen home">
        <span class="logo">🍅</span>
        <span class="name">Turkish Kitchen</span>
        ${opts.badge ? '<small>TR</small>' : ''}
      </a>
      <div class="top-actions">
        <button class="icon-btn" data-random aria-label="Surprise me with a random dish" title="Surprise me">🎲</button>
        <a class="icon-btn" href="#/favorites" aria-label="Favorites" title="Favorites">❤️<span class="fav-count" ${n ? '' : 'hidden'}>${n}</span></a>
      </div>
    </div>
  </header>`;
}

function cardHTML(r) {
  const fav = favorites.has(r.id);
  return `<article class="card">
    <a class="card-art" href="#/recipe/${r.id}" aria-label="${esc(r.name)}">
      ${dishMedia(r)}
      <span class="time-badge">⏱️ ${r.time}</span>
    </a>
    <button class="fav-btn ${fav ? 'on' : ''}" data-fav="${r.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from favorites' : 'Add to favorites'}">${fav ? '❤️' : '🤍'}</button>
    <a class="card-body" href="#/recipe/${r.id}">
      <h3><span class="emoji">${r.emoji}</span>${esc(r.name)}</h3>
      <span class="card-sub">${esc(r.sub)}</span>
      <span class="card-meta">
        <span>👥 ${r.servings}</span>
        <span class="diff ${r.diff === 'Easy' ? 'diff-easy' : 'diff-medium'}">${progressLabel(r.diff)}</span>
      </span>
    </a>
  </article>`;
}

/* ============================================================
   Home view
   ============================================================ */

function homeHTML() {
  const pick = pickOfDay();
  return `${topbar({ badge: true })}
  <main class="wrap">
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">🇹🇷 Turkish Kitchen</span>
        <h1>Cook Turkish food <em>just by looking.</em></h1>
        <p class="sub">Big pictures. Tiny words. Delicious results.</p>
        <div class="search">
          <span aria-hidden="true">🔍</span>
          <input id="search" type="search" placeholder="Search a dish or ingredient…" aria-label="Search recipes" value="${esc(state.query)}" autocomplete="off">
        </div>
        <div class="hero-actions">
          <button class="btn primary" data-random>🎲 Surprise me</button>
          <a class="btn ghost" href="#/recipe/${pick.id}">${pick.emoji} Today's pick</a>
        </div>
        <div class="hero-stats">
          <span>📖 <b>${RECIPES.length}</b> dishes</span>
          <span>🧭 <b>${CATEGORIES.length - 1}</b> categories</span>
          <span>🍳 <b>${cookedTotal}</b> cooked</span>
        </div>
      </div>
      <a class="hero-art" href="#/recipe/${pick.id}" aria-label="Today's pick: ${esc(pick.name)}">
        ${dishMedia(pick, { eager: true, alt: `Today's pick: ${pick.name}` })}
        <div class="hero-caption">
          <div>
            <span class="pick-label">Today's pick</span>
            <strong>${pick.emoji} ${esc(pick.name)}</strong>
          </div>
          <span class="go-pill">Cook it →</span>
        </div>
      </a>
    </section>

    <section class="cats" aria-label="Categories">
      <div class="cat-row">
        ${CATEGORIES.map(c => `<button class="cat-chip ${state.filter === c.id ? 'active' : ''}" data-cat="${c.id}" aria-pressed="${state.filter === c.id}">
          <span class="emoji">${c.icon}</span>${c.name}
        </button>`).join('')}
      </div>
    </section>

    <section class="list" aria-labelledby="listTitle">
      <div class="list-head">
        <h2 id="listTitle"></h2>
        <span class="count" id="listCount"></span>
      </div>
      <div class="grid" id="grid"></div>
    </section>
  </main>
  <footer class="home-footer wrap">Made with 🍅 &amp; ❤️ — Afiyet Olsun! · <a class="credits-link" href="CREDITS.md" target="_blank" rel="noopener">📷 Photo credits</a></footer>`;
}

function emptyHTML() {
  return `<div class="empty">
    <div class="big-emoji">🍽️</div>
    <h3>No dishes found</h3>
    <p>Try another word or category.</p>
    <button class="btn primary" data-clear>Show all recipes</button>
  </div>`;
}

function renderHomeList() {
  const grid = document.getElementById('grid');
  if (!grid) return;
  const list = filteredRecipes();
  const cat = CATEGORIES.find(c => c.id === state.filter) || CATEGORIES[0];
  const title = document.getElementById('listTitle');
  const count = document.getElementById('listCount');
  if (title) {
    title.textContent = state.query.trim()
      ? `🔍 “${state.query.trim()}”`
      : (state.filter === 'all' ? 'All recipes' : `${cat.icon} ${cat.name}`);
  }
  if (count) count.textContent = `${list.length} ${list.length === 1 ? 'dish' : 'dishes'}`;
  grid.innerHTML = list.length ? list.map(cardHTML).join('') : emptyHTML();
}

/* ============================================================
   Favorites view
   ============================================================ */

function favoritesHTML() {
  const list = RECIPES.filter(r => favorites.has(r.id));
  return `${topbar({ back: '#/' })}
  <main class="wrap">
    <section class="list" style="padding-top: 26px">
      <div class="list-head">
        <h2>❤️ Favorites</h2>
        <span class="count">${list.length} ${list.length === 1 ? 'dish' : 'dishes'}</span>
      </div>
      <div class="grid">
        ${list.length ? list.map(cardHTML).join('') : `<div class="empty">
          <div class="big-emoji">🤍</div>
          <h3>No favorites yet</h3>
          <p>Tap the heart on any dish to save it here.</p>
          <a class="btn primary" href="#/">Explore recipes</a>
        </div>`}
      </div>
    </section>
  </main>`;
}

/* ============================================================
   Recipe detail view
   ============================================================ */

function recipeHTML(r) {
  const fav = favorites.has(r.id);
  return `${topbar({ back: '#/' })}
  <main class="wrap recipe-page">
    <div class="recipe-hero">
      ${dishMedia(r, { eager: true, alt: r.name })}
      <span class="time-badge">⏱️ ${r.time}</span>
      <button class="fav-btn ${fav ? 'on' : ''}" data-fav="${r.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remove from favorites' : 'Add to favorites'}">${fav ? '❤️' : '🤍'}</button>
    </div>

    <div class="recipe-head">
      <div>
        <h1><span class="emoji">${r.emoji}</span> ${esc(r.name)}</h1>
        <p class="sub">${esc(r.sub)}</p>
      </div>
      <div class="chips">
        <span class="chip tomato">⏱️ ${r.time}</span>
        <span class="chip">👥 ${r.servings} portions</span>
        <span class="chip ${r.diff === 'Easy' ? 'olive' : ''}">${progressLabel(r.diff)}</span>
      </div>
    </div>

    <div class="recipe-cols">
      <section class="panel ingredients">
        <h2>🧺 Ingredients</h2>
        <ul class="ing-list">
          ${r.ing.map(i => `<li>
            <span class="ing-icon" aria-hidden="true">${i[0]}</span>
            <span class="ing-name">${esc(i[1])}</span>
            <span class="ing-amt">${esc(i[2])}</span>
          </li>`).join('')}
        </ul>
      </section>

      <section class="panel">
        <h2>👨‍🍳 Steps</h2>
        <ol class="step-list">
          ${r.steps.map((s, i) => `<li>
            <span class="s-num">${i + 1}</span>
            <span class="s-icon" aria-hidden="true">${s[0]}</span>
            <span class="s-text">${esc(s[1])}</span>
            ${s[2] ? `<span class="s-timer">⏱️ ${s[2]} min</span>` : ''}
          </li>`).join('')}
        </ol>
        <div class="steps-cta">
          <a class="btn primary big" href="#/cook/${r.id}">👨‍🍳 Start Cooking</a>
        </div>
      </section>
    </div>
  </main>`;
}

/* ============================================================
   Cooking mode
   ============================================================ */

let cookState = null;
let timer = null;
let timerInt = null;
let toastTimer = null;

function initCook(id) {
  cookState = { id, step: 0, done: false, counted: false };
  stopTimer();
}

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

function clearTimerInterval() {
  if (timerInt) { clearInterval(timerInt); timerInt = null; }
}

function stopTimer() {
  clearTimerInterval();
  timer = null;
}

function setupTimerForStep() {
  stopTimer();
  if (!cookState || cookState.done) return;
  const r = findRecipe(cookState.id);
  const step = r.steps[cookState.step];
  if (step && step[2]) {
    timer = { total: step[2] * 60, remaining: step[2] * 60, running: false };
  }
}

function timerHTML(minutes) {
  return `<div class="timer" role="timer" aria-label="Step timer">
    <span class="timer-time" id="timerDisplay">${fmt(minutes * 60)}</span>
    <button class="btn primary small" data-timer-action="start">▶️ Start</button>
    <button class="btn small" data-timer-action="reset" aria-label="Reset timer">↺</button>
  </div>`;
}

function confettiHTML() {
  const emojis = ['🍅', '🌿', '🍋', '✨', '🥕', '🫒', '🧄', '🍯', '🥳', '⭐'];
  const rand = rng(211);
  let out = '';
  for (let i = 0; i < 28; i++) {
    const x = Math.round(rand() * 96) + 2;
    const size = (14 + rand() * 20).toFixed(0);
    const dur = (3.4 + rand() * 3.2).toFixed(2);
    const delay = (rand() * -6).toFixed(2);
    const e = emojis[Math.floor(rand() * emojis.length)];
    out += `<span style="--x:${x}%;--s:${size}px;--d:${dur}s;--delay:${delay}s">${e}</span>`;
  }
  return out;
}

function doneHTML(r) {
  return `<div class="cook-page">
    <div class="cook-inner">
      <div class="cook-done">
        <div class="confetti" aria-hidden="true">${confettiHTML()}</div>
        <div class="done-emoji" aria-hidden="true">🎉</div>
        <h1>Afiyet Olsun!</h1>
        <p>You cooked ${r.emoji} <b>${esc(r.name)}</b>.<br>Bon appétit!</p>
        <div class="done-actions">
          <a class="btn primary" href="#/recipe/${r.id}">📖 Recipe</a>
          <button class="btn" data-cook="restart">🔁 Cook again</button>
          <a class="btn ghost" href="#/">🏠 Home</a>
        </div>
      </div>
    </div>
  </div>`;
}

function renderCook() {
  if (!cookState) return;
  clearTimerInterval();
  const r = findRecipe(cookState.id);
  if (cookState.done) {
    stopTimer();
    app.innerHTML = doneHTML(r);
    document.title = `Afiyet Olsun! — Turkish Kitchen`;
    return;
  }

  const total = r.steps.length;
  const idx = cookState.step;
  const step = r.steps[idx];
  setupTimerForStep();
  const pct = Math.round(((idx + 1) / total) * 100);

  app.innerHTML = `<div class="cook-page">
    <div class="cook-inner">
      <div class="cook-top">
        <button class="icon-btn" data-go="#/recipe/${r.id}" aria-label="Exit cooking mode">✕</button>
        <div class="cook-title">${r.emoji} ${esc(r.name)}</div>
        <div class="cook-count">${idx + 1}/${total}</div>
      </div>
      <div class="progress" aria-hidden="true"><div style="width:${pct}%"></div></div>
      <section class="cook-stage" aria-live="polite">
        <div class="step-art" aria-hidden="true">${step[0]}</div>
        <div class="step-label">Step ${idx + 1} of ${total}</div>
        <h1 class="step-text">${esc(step[1])}</h1>
        ${step[2] ? timerHTML(step[2]) : ''}
      </section>
      <footer class="cook-nav">
        <button class="btn nav-btn" data-cook="prev" ${idx === 0 ? 'disabled' : ''}>⬅️ Back</button>
        <div class="cook-dots" role="group" aria-label="Recipe steps">
          ${r.steps.map((_, i) => `<button class="dot ${i === idx ? 'active' : ''} ${i < idx ? 'done' : ''}" data-step="${i}" aria-label="Go to step ${i + 1}" ${i === idx ? 'aria-current="step"' : ''}></button>`).join('')}
        </div>
        <button class="btn primary nav-btn" data-cook="next">${idx === total - 1 ? 'Finish 🎉' : 'Next ➡️'}</button>
      </footer>
    </div>
  </div>`;
  document.title = `Cooking ${r.name} — Turkish Kitchen`;
}

function cookNav(dir) {
  if (!cookState) return;
  const r = findRecipe(cookState.id);
  if (dir === 'restart') {
    cookState.step = 0;
    cookState.done = false;
    renderCook();
    return;
  }
  if (dir === 'prev') {
    if (cookState.step > 0) { cookState.step -= 1; renderCook(); }
    return;
  }
  if (dir === 'next') {
    if (cookState.step < r.steps.length - 1) {
      cookState.step += 1;
      renderCook();
    } else {
      cookState.step = r.steps.length;
      cookState.done = true;
      stopTimer();
      if (!cookState.counted) { cookState.counted = true; recordCooked(); }
      renderCook();
    }
  }
}

/* ---------- Timer logic ---------- */
function beep() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const play = (t, f) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      o.connect(g); g.connect(ctx.destination);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
      o.start(t); o.stop(t + 0.32);
    };
    play(ctx.currentTime, 880);
    play(ctx.currentTime + 0.36, 1100);
    play(ctx.currentTime + 0.72, 1320);
    setTimeout(() => { try { ctx.close(); } catch (e) {} }, 1600);
  } catch (e) { /* audio unavailable */ }
}

function updateTimerUI() {
  const disp = document.getElementById('timerDisplay');
  if (!disp || !timer) return;
  disp.textContent = timer.remaining === 0 ? "Time's up! 🔔" : fmt(timer.remaining);
  const box = document.querySelector('.timer');
  if (box) {
    box.classList.toggle('done', timer.remaining === 0);
    box.classList.toggle('running', timer.running);
  }
  const btn = document.querySelector('[data-timer-action="start"], [data-timer-action="pause"]');
  if (btn) {
    if (timer.running) {
      btn.dataset.timerAction = 'pause';
      btn.textContent = '⏸️ Pause';
    } else {
      btn.dataset.timerAction = 'start';
      btn.textContent = timer.remaining === 0 ? '🔁 Again' : '▶️ Start';
    }
  }
}

function startTicking() {
  clearTimerInterval();
  timerInt = setInterval(() => {
    if (!timer || !timer.running) return;
    timer.remaining -= 1;
    if (timer.remaining <= 0) {
      timer.remaining = 0;
      timer.running = false;
      clearTimerInterval();
      beep();
    }
    updateTimerUI();
  }, 1000);
}

function timerAction(action) {
  if (!timer) return;
  if (action === 'start') {
    if (timer.remaining <= 0) timer.remaining = timer.total;
    timer.running = true;
    startTicking();
  } else if (action === 'pause') {
    timer.running = false;
    clearTimerInterval();
  } else if (action === 'reset') {
    timer.running = false;
    clearTimerInterval();
    timer.remaining = timer.total;
  }
  updateTimerUI();
}

/* ============================================================
   Favorites, toast & routing
   ============================================================ */

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

function toggleFav(id, btn) {
  const adding = !favorites.has(id);
  if (adding) favorites.add(id); else favorites.delete(id);
  saveFavorites();
  if (adding && btn) {
    btn.classList.remove('pop');
    void btn.offsetWidth;
    btn.classList.add('pop');
  }
  toast(adding ? 'Saved to favorites ❤️' : 'Removed from favorites');

  document.querySelectorAll('[data-fav]').forEach(b => {
    const on = favorites.has(b.dataset.fav);
    b.innerHTML = on ? '❤️' : '🤍';
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites');
  });
  document.querySelectorAll('.fav-count').forEach(el => {
    el.textContent = String(favorites.size);
    el.hidden = favorites.size === 0;
  });

  const route = parseHash();
  if (route.view === 'favorites') {
    const y = window.scrollY;
    render(route);
    window.scrollTo(0, y);
  }
}

function render(route) {
  if (!app) return;
  if (route.view === 'home') {
    app.innerHTML = homeHTML();
    renderHomeList();
    document.title = "Turkish Kitchen — World's Simplest Visual Cookbook";
  } else if (route.view === 'favorites') {
    app.innerHTML = favoritesHTML();
    document.title = 'Favorites — Turkish Kitchen';
  } else if (route.view === 'recipe') {
    const r = findRecipe(route.id);
    if (!r) return;
    app.innerHTML = recipeHTML(r);
    document.title = `${r.name} (${r.sub}) — Turkish Kitchen`;
  } else if (route.view === 'cook') {
    renderCook();
  }
}

function handleRoute() {
  stopTimer();
  const route = parseHash();
  if ((route.view === 'recipe' || route.view === 'cook') && !findRecipe(route.id)) {
    location.replace('#/');
    return;
  }
  if (route.view === 'cook') {
    if (!cookState || cookState.id !== route.id) initCook(route.id);
  } else {
    cookState = null;
  }
  render(route);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

function openRandom() {
  const r = RECIPES[Math.floor(Math.random() * RECIPES.length)];
  location.hash = `#/recipe/${r.id}`;
}

/* ---------- Event delegation ---------- */
app.addEventListener('click', e => {
  const fav = e.target.closest('[data-fav]');
  if (fav) { toggleFav(fav.dataset.fav, fav); return; }

  const random = e.target.closest('[data-random]');
  if (random) { openRandom(); return; }

  const cat = e.target.closest('[data-cat]');
  if (cat) {
    state.filter = cat.dataset.cat;
    if (parseHash().view === 'home') {
      document.querySelectorAll('.cat-chip').forEach(c => {
        const on = c.dataset.cat === state.filter;
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      renderHomeList();
    } else {
      location.hash = '#/';
    }
    return;
  }

  const clear = e.target.closest('[data-clear]');
  if (clear) {
    state.query = '';
    state.filter = 'all';
    if (parseHash().view === 'home') {
      const input = document.getElementById('search');
      if (input) input.value = '';
      document.querySelectorAll('.cat-chip').forEach(c => {
        const on = c.dataset.cat === 'all';
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      renderHomeList();
    } else {
      location.hash = '#/';
    }
    return;
  }

  const go = e.target.closest('[data-go]');
  if (go) { location.hash = go.dataset.go; return; }

  const cookBtn = e.target.closest('[data-cook]');
  if (cookBtn) { cookNav(cookBtn.dataset.cook); return; }

  const stepDot = e.target.closest('[data-step]');
  if (stepDot && cookState) {
    const n = Number(stepDot.dataset.step);
    if (!Number.isNaN(n) && n >= 0) { cookState.step = n; renderCook(); }
    return;
  }

  const timerBtn = e.target.closest('[data-timer-action]');
  if (timerBtn) { timerAction(timerBtn.dataset.timerAction); return; }
});

app.addEventListener('input', e => {
  if (e.target && e.target.id === 'search') {
    state.query = e.target.value;
    renderHomeList();
  }
});

window.addEventListener('hashchange', handleRoute);

/* ---------- Boot ---------- */
if (!location.hash) location.replace('#/');
handleRoute();



