// BrainBox AI: the three rounds.
// Every item has hidden "features" (f) that the robot looks at. Values go from 0 to 1.
// gallery = pictures players can teach the robot with. label null = does not belong to any box (a trap).
// tests   = secret pictures the Judge sends. Their answers never reach the players' screens.
// The labels here are only used on the server to score answers and to show the Judge each player's data quality.

export const ROUNDS = [
  {
    title: "Fruits vs Vegetables",
    short: "Phal ya Sabzi?",
    mult: 1,
    features: ["Sweet", "Eaten raw", "Cooked in salan", "Grows on tree/vine", "Grows underground", "Leafy", "Juicy", "Seeds inside"],
    classes: [
      { id: "fruit", label: "Fruit", emoji: "🍎", color: "#22c55e" },
      { id: "veg", label: "Vegetable", emoji: "🥕", color: "#f59e0b" }
    ],
    gallery: [
      ["Aam (Mango)", "🥭", [0.9, 0.9, 0.1, 1, 0, 0, 0.9, 0.6], "fruit"],
      ["Kela (Banana)", "🍌", [0.8, 1, 0.1, 0.8, 0, 0, 0.3, 0.1], "fruit"],
      ["Saib (Apple)", "🍎", [0.8, 1, 0, 1, 0, 0, 0.6, 0.6], "fruit"],
      ["Green Apple", "🍏", [0.6, 1, 0, 1, 0, 0, 0.6, 0.6], "fruit"],
      ["Kinnu (Orange)", "🍊", [0.7, 0.9, 0, 1, 0, 0, 1, 0.7], "fruit"],
      ["Nimbu (Lemon)", "🍋", [0.1, 0.3, 0.2, 1, 0, 0, 0.9, 0.7], "fruit"],
      ["Tarbooz (Watermelon)", "🍉", [0.8, 1, 0, 0.2, 0, 0, 1, 0.9], "fruit"],
      ["Angoor (Grapes)", "🍇", [0.8, 1, 0, 0.7, 0, 0, 0.9, 0.4], "fruit"],
      ["Naashpati (Pear)", "🍐", [0.7, 1, 0, 1, 0, 0, 0.7, 0.5], "fruit"],
      ["Cherries", "🍒", [0.8, 1, 0, 1, 0, 0, 0.8, 0.3], "fruit"],
      ["Ananas (Pineapple)", "🍍", [0.8, 0.9, 0.1, 0.1, 0, 0.2, 0.9, 0.1], "fruit"],
      ["Jamun", "🫐", [0.6, 1, 0, 1, 0, 0, 0.8, 0.4], "fruit"],
      ["Gajar (Carrot)", "🥕", [0.4, 0.6, 0.7, 0, 1, 0.1, 0.2, 0], "veg"],
      ["Aloo (Potato)", "🥔", [0.1, 0, 1, 0, 1, 0, 0.1, 0], "veg"],
      ["Pyaz (Onion)", "🧅", [0.2, 0.3, 1, 0, 1, 0.1, 0.3, 0], "veg"],
      ["Lehsan (Garlic)", "🧄", [0, 0, 1, 0, 1, 0, 0, 0], "veg"],
      ["Broccoli", "🥦", [0.1, 0.2, 0.9, 0, 0, 0.7, 0.1, 0], "veg"],
      ["Kheera (Cucumber)", "🥒", [0.2, 0.9, 0.2, 0.3, 0, 0, 0.8, 0.6], "veg"],
      ["Hari Mirch (Chilli)", "🌶️", [0, 0.1, 1, 0.3, 0, 0, 0.2, 0.8], "veg"],
      ["Shimla Mirch (Capsicum)", "🫑", [0.2, 0.4, 0.9, 0.3, 0, 0, 0.4, 0.8], "veg"],
      ["Baingan (Eggplant)", "🍆", [0.1, 0, 1, 0.3, 0, 0, 0.3, 0.7], "veg"],
      ["Khumbi (Mushroom)", "🍄", [0, 0.1, 1, 0, 0, 0, 0.2, 0], "veg"],
      ["Band Gobhi (Cabbage)", "🥬", [0.1, 0.5, 0.8, 0, 0, 1, 0.3, 0], "veg"],
      ["Double Roti (Bread)", "🍞", [0.3, 0.6, 0.3, 0, 0, 0, 0, 0], null],
      ["Anda (Egg)", "🥚", [0, 0, 1, 0, 0, 0, 0, 0], null],
      ["Cheese", "🧀", [0.2, 0.8, 0.3, 0, 0, 0, 0, 0], null],
      ["Toffee (Candy)", "🍬", [1, 1, 0, 0, 0, 0, 0, 0], null],
      ["Football", "⚽", [0, 0, 0, 0, 0, 0, 0, 0], null]
    ],
    tests: [
      ["Galgal (Sour Lime)", "🍋", [0.05, 0.2, 0.3, 0.9, 0, 0, 0.9, 0.7], "fruit"],
      ["Nariyal (Coconut)", "🥥", [0.5, 0.7, 0.3, 1, 0, 0, 0.6, 0], "fruit"],
      ["Matar (Peas)", "🫛", [0.4, 0.3, 0.9, 0.3, 0, 0, 0.2, 0.6], "veg"],
      ["Shakarkandi (Sweet Potato)", "🍠", [0.7, 0.1, 0.9, 0, 1, 0, 0.1, 0], "veg"],
      ["Tori (Zucchini)", "🥒", [0.15, 0.7, 0.4, 0.3, 0, 0, 0.7, 0.6], "veg"],
      ["Makai (Corn)", "🌽", [0.5, 0.2, 0.9, 0.4, 0, 0, 0.3, 0], "veg"],
      ["Kiwi", "🥝", [0.6, 1, 0, 0.7, 0, 0, 0.9, 0.7], "fruit"],
      ["Adrak (Ginger)", "🫚", [0, 0, 1, 0, 1, 0, 0.1, 0], "veg"],
      ["Mooli (Radish)", "🥕", [0.3, 0.6, 0.6, 0, 1, 0.2, 0.3, 0], "veg"],
      ["Palak (Spinach)", "🌿", [0, 0.2, 1, 0, 0, 1, 0.2, 0], "veg"]
    ]
  },
  {
    title: "Animal Groups",
    short: "Mammal, Bird, Fish ya Reptile?",
    mult: 1.5,
    features: ["Fur or hair", "Feathers", "Scales", "Lives in water", "Can fly", "Feeds babies milk", "Lays eggs", "Legs", "Gills"],
    classes: [
      { id: "mammal", label: "Mammal", emoji: "🐾", color: "#f59e0b" },
      { id: "bird", label: "Bird", emoji: "🪶", color: "#38bdf8" },
      { id: "fish", label: "Fish", emoji: "🐟", color: "#818cf8" },
      { id: "reptile", label: "Reptile", emoji: "🦎", color: "#22c55e" }
    ],
    gallery: [
      ["Kutta (Dog)", "🐕", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Billi (Cat)", "🐈", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Gaye (Cow)", "🐄", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Sher (Lion)", "🦁", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Bandar (Monkey)", "🐒", [1, 0, 0, 0, 0, 1, 0, 0.75, 0], "mammal"],
      ["Chamgadar (Bat)", "🦇", [1, 0, 0, 0, 1, 1, 0, 0.5, 0], "mammal"],
      ["Whale", "🐋", [0.1, 0, 0, 1, 0, 1, 0, 0, 0], "mammal"],
      ["Dolphin", "🐬", [0, 0, 0, 1, 0, 1, 0, 0, 0], "mammal"],
      ["Murghi (Hen)", "🐔", [0, 1, 0, 0, 0.2, 0, 1, 0.5, 0], "bird"],
      ["Tota (Parrot)", "🦜", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Uqaab (Eagle)", "🦅", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Penguin", "🐧", [0, 1, 0, 1, 0, 0, 1, 0.5, 0], "bird"],
      ["Batakh (Duck)", "🦆", [0, 1, 0, 0.8, 1, 0, 1, 0.5, 0], "bird"],
      ["Kabootar (Pigeon)", "🕊️", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Machli (Fish)", "🐟", [0, 0, 1, 1, 0, 0, 1, 0, 1], "fish"],
      ["Tropical Fish", "🐠", [0, 0, 1, 1, 0, 0, 1, 0, 1], "fish"],
      ["Shark", "🦈", [0, 0, 0.7, 1, 0, 0, 0.5, 0, 1], "fish"],
      ["Pufferfish", "🐡", [0, 0, 0.8, 1, 0, 0, 1, 0, 1], "fish"],
      ["Saanp (Snake)", "🐍", [0, 0, 1, 0, 0, 0, 1, 0, 0], "reptile"],
      ["Magarmach (Crocodile)", "🐊", [0, 0, 1, 0.6, 0, 0, 1, 1, 0], "reptile"],
      ["Kachhua (Turtle)", "🐢", [0, 0, 1, 0.6, 0, 0, 1, 1, 0], "reptile"],
      ["Chhipkali (Lizard)", "🦎", [0, 0, 1, 0, 0, 0, 1, 1, 0], "reptile"],
      ["Mendak (Frog)", "🐸", [0, 0, 0, 0.6, 0, 0, 1, 1, 0], null],
      ["Titli (Butterfly)", "🦋", [0, 0, 0, 0, 1, 0, 1, 1, 0], null],
      ["Octopus", "🐙", [0, 0, 0, 1, 0, 0, 1, 0, 0.5], null],
      ["Cheenti (Ant)", "🐜", [0, 0, 0, 0, 0, 0, 1, 1, 0], null]
    ],
    tests: [
      ["Seal", "🦭", [1, 0, 0, 1, 0, 1, 0, 0.25, 0], "mammal"],
      ["Ullu (Owl)", "🦉", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Puffin (sea bird)", "🐧", [0, 1, 0, 1, 0.3, 0, 1, 0.5, 0], "bird"],
      ["Udne wali Gilehri (Flying Squirrel)", "🐿️", [1, 0, 0, 0, 0.8, 1, 0, 1, 0], "mammal"],
      ["Kangaroo", "🦘", [1, 0, 0, 0, 0, 1, 0, 0.5, 0], "mammal"],
      ["T-Rex", "🦖", [0, 0, 1, 0, 0, 0, 1, 0.5, 0], "reptile"],
      ["Raj Hans (Swan)", "🦢", [0, 1, 0, 0.8, 1, 0, 1, 0.5, 0], "bird"],
      ["Shutar Murgh (Ostrich)", "🪶", [0, 1, 0, 0, 0, 0, 1, 0.5, 0], "bird"],
      ["Dinosaur (Sauropod)", "🦕", [0, 0, 1, 0, 0, 0, 1, 1, 0], "reptile"],
      ["Eel", "🐟", [0, 0, 0.5, 1, 0, 0, 1, 0, 1], "fish"]
    ]
  },
  {
    title: "Smart Waste Sorter",
    short: "Recycle, Compost ya Trash?",
    mult: 2,
    features: ["Paper", "Plastic", "Glass", "Metal", "Food or plant", "Clean", "Mixed layers", "Dangerous"],
    classes: [
      { id: "recycle", label: "Recycle", emoji: "♻️", color: "#38bdf8" },
      { id: "compost", label: "Compost", emoji: "🌱", color: "#22c55e" },
      { id: "trash", label: "Trash", emoji: "🗑️", color: "#ef4444" }
    ],
    gallery: [
      ["Akhbar (Newspaper)", "📰", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Cardboard Box", "📦", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Purani Kitabein (Old Books)", "📚", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Tin Can", "🥫", [0, 0, 0, 1, 0, 0.8, 0, 0], "recycle"],
      ["Glass Bottle", "🍾", [0, 0, 1, 0, 0, 1, 0, 0], "recycle"],
      ["Glass Jar", "🫙", [0, 0, 1, 0, 0, 0.9, 0, 0], "recycle"],
      ["Plastic Bottle", "🧴", [0, 1, 0, 0, 0, 0.9, 0, 0], "recycle"],
      ["Kele ka chilka (Banana Peel)", "🍌", [0, 0, 0, 0, 1, 0, 0, 0], "compost"],
      ["Apple Core", "🍎", [0, 0, 0, 0, 1, 0, 0, 0], "compost"],
      ["Sookhe Patte (Dry Leaves)", "🍂", [0, 0, 0, 0, 1, 1, 0, 0], "compost"],
      ["Ande ke chilke (Eggshells)", "🥚", [0, 0, 0, 0, 0.8, 0.5, 0, 0], "compost"],
      ["Basi Roti (Old Bread)", "🍞", [0, 0, 0, 0, 1, 0.3, 0, 0], "compost"],
      ["Murjhaye Phool (Old Flowers)", "💐", [0, 0, 0, 0, 1, 0.6, 0, 0], "compost"],
      ["Chips Packet", "🍿", [0, 0.6, 0, 0.4, 0, 0.5, 1, 0], "trash"],
      ["Juice Box", "🧃", [0.5, 0.3, 0, 0.2, 0, 0.5, 1, 0], "trash"],
      ["Paper Cup", "🥤", [0.6, 0.4, 0, 0, 0, 0.3, 1, 0], "trash"],
      ["Toota Khilona (Broken Toy)", "🧸", [0, 0.3, 0, 0, 0, 0.5, 1, 0], "trash"],
      ["Purana Pen (Old Pen)", "🖊️", [0, 0.8, 0, 0.2, 0, 1, 1, 0], "trash"],
      ["Battery", "🔋", [0, 0.2, 0, 0.7, 0, 1, 1, 1], null],
      ["Bulb", "💡", [0, 0, 0.8, 0.3, 0, 1, 1, 0.8], null],
      ["Mobile Phone", "📱", [0, 0.4, 0.4, 0.5, 0, 1, 1, 0.8], null]
    ],
    tests: [
      ["Paper Bag", "🛍️", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Lifafa (Envelope)", "✉️", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Milk Carton (Tetra Pack)", "🥛", [0.5, 0.3, 0, 0.2, 0, 0.4, 1, 0], "trash"],
      ["Plastic Feeder Bottle", "🍼", [0, 0.9, 0, 0, 0, 0.9, 0, 0], "recycle"],
      ["Kinnu ke chilke (Orange Peel)", "🍊", [0, 0, 0, 0, 1, 0, 0, 0], "compost"],
      ["Chai ki Patti (Tea Leaves)", "🍵", [0, 0, 0, 0, 1, 0.3, 0, 0], "compost"],
      ["Gajar ke chilke (Carrot Peel)", "🥕", [0, 0, 0, 0, 1, 0.2, 0, 0], "compost"],
      ["Toffee Wrapper", "🍬", [0, 0.6, 0, 0.3, 0, 0.5, 1, 0], "trash"],
      ["Purana Toothbrush", "🪥", [0, 0.9, 0, 0, 0, 0.6, 1, 0], "trash"],
      ["Ice Cream Cup", "🍨", [0.5, 0.4, 0, 0, 0.3, 0.2, 1, 0], "trash"]
    ]
  }
].map((r, ri) => ({
  ...r,
  gallery: r.gallery.map(([name, emoji, f, label], i) => ({ id: `r${ri + 1}g${i + 1}`, name, emoji, f, label })),
  tests: r.tests.map(([name, emoji, f, label], i) => ({ id: `r${ri + 1}t${i + 1}`, name, emoji, f, label }))
}));

// What a player's screen may see: no answers.
export function publicRound(ri) {
  const r = ROUNDS[ri];
  return {
    round: ri + 1, title: r.title, short: r.short, mult: r.mult, features: r.features, classes: r.classes,
    gallery: shuffleSeeded(r.gallery.map(({ id, name, emoji, f }) => ({ id, name, emoji, f })), ri + 7)
  };
}

function shuffleSeeded(a, seed) {
  let s = seed;
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// The robot's brain: k nearest neighbours. Shared by the server (to check) and copied into the game page.
export function predict(examples, f) {
  if (!examples.length) return { label: null, conf: 0, nearest: null };
  const near = {};   // closest example of each box
  for (const e of examples) {
    const dist = Math.sqrt(e.f.reduce((s, v, i) => s + (v - f[i]) ** 2, 0));
    if (!near[e.label] || dist < near[e.label].dist) near[e.label] = { dist, id: e.id };
  }
  const ranked = Object.entries(near).sort((a, b) => a[1].dist - b[1].dist);
  const [label, best] = ranked[0];
  const second = ranked[1] ? ranked[1][1].dist : best.dist + 1.5;
  const margin = (second + 0.05) / (best.dist + second + 0.1);          // 0.5 = unsure, 1 = very sure
  const closeness = Math.max(0.35, 1 - best.dist / 1.6);                // far from every example = unsure
  return { label, conf: Math.max(5, Math.min(99, Math.round(100 * margin * closeness))), nearest: best.id };
}

export function pointsFor(ri, correct, conf) {
  if (!correct) return 0;
  return Math.round((10 + Math.round(conf / 10)) * ROUNDS[ri].mult);
}
