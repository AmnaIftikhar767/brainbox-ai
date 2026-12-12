// BrainBox AI: the five rounds.
// Every item has hidden "features" (f) that the robot looks at. Values go from 0 to 1.
// gallery = pictures players can teach the robot with. label null = does not belong to any box (a trap).
// tests   = secret pictures the Judge sends. Their answers never reach the players' screens.
// The labels here are only used on the server to score answers and to show the Judge each player's data quality.

export const ROUNDS = [
  {
    title: "Fruits vs Vegetables",
    short: "Is it a fruit or a vegetable?",
    mult: 1,
    features: ["Sweet", "Eaten raw", "Cooked in curry", "Grows on tree/vine", "Grows underground", "Leafy", "Juicy", "Seeds inside"],
    classes: [
      { id: "fruit", label: "Fruit", emoji: "🍎", color: "#22c55e" },
      { id: "veg", label: "Vegetable", emoji: "🥕", color: "#f59e0b" }
    ],
    gallery: [
      ["Mango", "🥭", [0.9, 0.9, 0.1, 1, 0, 0, 0.9, 0.6], "fruit"],
      ["Banana", "🍌", [0.8, 1, 0.1, 0.8, 0, 0, 0.3, 0.1], "fruit"],
      ["Red Apple", "🍎", [0.8, 1, 0, 1, 0, 0, 0.6, 0.6], "fruit"],
      ["Green Apple", "🍏", [0.6, 1, 0, 1, 0, 0, 0.6, 0.6], "fruit"],
      ["Orange", "🍊", [0.7, 0.9, 0, 1, 0, 0, 1, 0.7], "fruit"],
      ["Lemon", "🍋", [0.1, 0.3, 0.2, 1, 0, 0, 0.9, 0.7], "fruit"],
      ["Watermelon", "🍉", [0.8, 1, 0, 0.2, 0, 0, 1, 0.9], "fruit"],
      ["Grapes", "🍇", [0.8, 1, 0, 0.7, 0, 0, 0.9, 0.4], "fruit"],
      ["Pear", "🍐", [0.7, 1, 0, 1, 0, 0, 0.7, 0.5], "fruit"],
      ["Cherries", "🍒", [0.8, 1, 0, 1, 0, 0, 0.8, 0.3], "fruit"],
      ["Pineapple", "🍍", [0.8, 0.9, 0.1, 0.1, 0, 0.2, 0.9, 0.1], "fruit"],
      ["Blueberries", "🫐", [0.6, 1, 0, 1, 0, 0, 0.8, 0.4], "fruit"],
      ["Strawberry", "🍓", [0.8, 1, 0, 0.2, 0, 0, 0.8, 0.6], "fruit"],
      ["Peach", "🍑", [0.8, 1, 0, 1, 0, 0, 0.9, 0.4], "fruit"],
      ["Melon", "🍈", [0.7, 1, 0, 0.2, 0, 0, 0.9, 0.9], "fruit"],
      ["Carrot", "🥕", [0.4, 0.6, 0.7, 0, 1, 0.1, 0.2, 0], "veg"],
      ["Potato", "🥔", [0.1, 0, 1, 0, 1, 0, 0.1, 0], "veg"],
      ["Onion", "🧅", [0.2, 0.3, 1, 0, 1, 0.1, 0.3, 0], "veg"],
      ["Garlic", "🧄", [0, 0, 1, 0, 1, 0, 0, 0], "veg"],
      ["Broccoli", "🥦", [0.1, 0.2, 0.9, 0, 0, 0.7, 0.1, 0], "veg"],
      ["Cucumber", "🥒", [0.2, 0.9, 0.2, 0.3, 0, 0, 0.8, 0.6], "veg"],
      ["Green Chilli", "🌶️", [0, 0.1, 1, 0.3, 0, 0, 0.2, 0.8], "veg"],
      ["Capsicum", "🫑", [0.2, 0.4, 0.9, 0.3, 0, 0, 0.4, 0.8], "veg"],
      ["Eggplant", "🍆", [0.1, 0, 1, 0.3, 0, 0, 0.3, 0.7], "veg"],
      ["Mushroom", "🍄", [0, 0.1, 1, 0, 0, 0, 0.2, 0], "veg"],
      ["Cabbage", "🥬", [0.1, 0.5, 0.8, 0, 0, 1, 0.3, 0], "veg"],
      ["Bread", "🍞", [0.3, 0.6, 0.3, 0, 0, 0, 0, 0], null],
      ["Egg", "🥚", [0, 0, 1, 0, 0, 0, 0, 0], null],
      ["Cheese", "🧀", [0.2, 0.8, 0.3, 0, 0, 0, 0, 0], null],
      ["Candy", "🍬", [1, 1, 0, 0, 0, 0, 0, 0], null],
      ["Chocolate", "🍫", [1, 1, 0, 0, 0, 0, 0, 0], null],
      ["Rice", "🍚", [0, 0, 1, 0, 0, 0, 0, 0], null],
      ["Football", "⚽", [0, 0, 0, 0, 0, 0, 0, 0], null]
    ],
    tests: [
      ["Sour Lime", "🍋", [0.05, 0.2, 0.3, 0.9, 0, 0, 0.9, 0.7], "fruit"],
      ["Coconut", "🥥", [0.5, 0.7, 0.3, 1, 0, 0, 0.6, 0], "fruit"],
      ["Peas", "🫛", [0.4, 0.3, 0.9, 0.3, 0, 0, 0.2, 0.6], "veg"],
      ["Sweet Potato", "🍠", [0.7, 0.1, 0.9, 0, 1, 0, 0.1, 0], "veg"],
      ["Zucchini", "🥒", [0.15, 0.7, 0.4, 0.3, 0, 0, 0.7, 0.6], "veg"],
      ["Corn", "🌽", [0.5, 0.2, 0.9, 0.4, 0, 0, 0.3, 0], "veg"],
      ["Kiwi", "🥝", [0.6, 1, 0, 0.7, 0, 0, 0.9, 0.7], "fruit"],
      ["Ginger", "🫚", [0, 0, 1, 0, 1, 0, 0.1, 0], "veg"],
      ["Radish", "🥕", [0.3, 0.6, 0.6, 0, 1, 0.2, 0.3, 0], "veg"],
      ["Spinach", "🌿", [0, 0.2, 1, 0, 0, 1, 0.2, 0], "veg"],
      ["Avocado", "🥑", [0.2, 0.8, 0.1, 1, 0, 0, 0.5, 0.8], "fruit"],
      ["Olive", "🫒", [0.1, 0.4, 0.3, 1, 0, 0, 0.5, 0.7], "fruit"]
    ]
  },
  {
    title: "Animal Groups",
    short: "Mammal, bird, fish or reptile?",
    mult: 1.5,
    features: ["Fur or hair", "Feathers", "Scales", "Lives in water", "Can fly", "Feeds babies milk", "Lays eggs", "Legs", "Gills"],
    classes: [
      { id: "mammal", label: "Mammal", emoji: "🐾", color: "#f59e0b" },
      { id: "bird", label: "Bird", emoji: "🪶", color: "#38bdf8" },
      { id: "fish", label: "Fish", emoji: "🐟", color: "#818cf8" },
      { id: "reptile", label: "Reptile", emoji: "🦎", color: "#22c55e" }
    ],
    gallery: [
      ["Dog", "🐕", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Cat", "🐈", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Cow", "🐄", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Lion", "🦁", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Horse", "🐎", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Elephant", "🐘", [0.4, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Rabbit", "🐇", [1, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Monkey", "🐒", [1, 0, 0, 0, 0, 1, 0, 0.75, 0], "mammal"],
      ["Bat", "🦇", [1, 0, 0, 0, 1, 1, 0, 0.5, 0], "mammal"],
      ["Whale", "🐋", [0.1, 0, 0, 1, 0, 1, 0, 0, 0], "mammal"],
      ["Dolphin", "🐬", [0, 0, 0, 1, 0, 1, 0, 0, 0], "mammal"],
      ["Hen", "🐔", [0, 1, 0, 0, 0.2, 0, 1, 0.5, 0], "bird"],
      ["Parrot", "🦜", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Eagle", "🦅", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Penguin", "🐧", [0, 1, 0, 1, 0, 0, 1, 0.5, 0], "bird"],
      ["Duck", "🦆", [0, 1, 0, 0.8, 1, 0, 1, 0.5, 0], "bird"],
      ["Pigeon", "🕊️", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Flamingo", "🦩", [0, 1, 0, 0.5, 1, 0, 1, 0.5, 0], "bird"],
      ["Peacock", "🦚", [0, 1, 0, 0, 0.4, 0, 1, 0.5, 0], "bird"],
      ["Fish", "🐟", [0, 0, 1, 1, 0, 0, 1, 0, 1], "fish"],
      ["Tropical Fish", "🐠", [0, 0, 1, 1, 0, 0, 1, 0, 1], "fish"],
      ["Shark", "🦈", [0, 0, 0.7, 1, 0, 0, 0.5, 0, 1], "fish"],
      ["Pufferfish", "🐡", [0, 0, 0.8, 1, 0, 0, 1, 0, 1], "fish"],
      ["Snake", "🐍", [0, 0, 1, 0, 0, 0, 1, 0, 0], "reptile"],
      ["Crocodile", "🐊", [0, 0, 1, 0.6, 0, 0, 1, 1, 0], "reptile"],
      ["Turtle", "🐢", [0, 0, 1, 0.6, 0, 0, 1, 1, 0], "reptile"],
      ["Lizard", "🦎", [0, 0, 1, 0, 0, 0, 1, 1, 0], "reptile"],
      ["Frog", "🐸", [0, 0, 0, 0.6, 0, 0, 1, 1, 0], null],
      ["Butterfly", "🦋", [0, 0, 0, 0, 1, 0, 1, 1, 0], null],
      ["Octopus", "🐙", [0, 0, 0, 1, 0, 0, 1, 0, 0.5], null],
      ["Ant", "🐜", [0, 0, 0, 0, 0, 0, 1, 1, 0], null],
      ["Snail", "🐌", [0, 0, 0, 0.2, 0, 0, 1, 0, 0], null]
    ],
    tests: [
      ["Seal", "🦭", [1, 0, 0, 1, 0, 1, 0, 0.25, 0], "mammal"],
      ["Owl", "🦉", [0, 1, 0, 0, 1, 0, 1, 0.5, 0], "bird"],
      ["Puffin (sea bird)", "🐧", [0, 1, 0, 1, 0.3, 0, 1, 0.5, 0], "bird"],
      ["Flying Squirrel", "🐿️", [1, 0, 0, 0, 0.8, 1, 0, 1, 0], "mammal"],
      ["Kangaroo", "🦘", [1, 0, 0, 0, 0, 1, 0, 0.5, 0], "mammal"],
      ["T-Rex", "🦖", [0, 0, 1, 0, 0, 0, 1, 0.5, 0], "reptile"],
      ["Swan", "🦢", [0, 1, 0, 0.8, 1, 0, 1, 0.5, 0], "bird"],
      ["Ostrich", "🪶", [0, 1, 0, 0, 0, 0, 1, 0.5, 0], "bird"],
      ["Sauropod Dinosaur", "🦕", [0, 0, 1, 0, 0, 0, 1, 1, 0], "reptile"],
      ["Eel", "🐟", [0, 0, 0.5, 1, 0, 0, 1, 0, 1], "fish"],
      ["Hedgehog", "🦔", [0.6, 0, 0, 0, 0, 1, 0, 1, 0], "mammal"],
      ["Turkey", "🦃", [0, 1, 0, 0, 0.1, 0, 1, 0.5, 0], "bird"]
    ]
  },
  {
    title: "Land, Water or Air?",
    short: "Where does this vehicle travel?",
    mult: 1.5,
    features: ["Has wheels", "Has wings", "Floats on water", "Has an engine", "Has sails", "Runs on rails", "Goes up in the sky", "Moved by people"],
    classes: [
      { id: "land", label: "Land", emoji: "🚗", color: "#f59e0b" },
      { id: "water", label: "Water", emoji: "⛵", color: "#38bdf8" },
      { id: "air", label: "Air", emoji: "✈️", color: "#818cf8" }
    ],
    gallery: [
      ["Car", "🚗", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Bus", "🚌", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Bicycle", "🚲", [1, 0, 0, 0, 0, 0, 0, 1], "land"],
      ["Motorbike", "🏍️", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Train", "🚆", [1, 0, 0, 1, 0, 1, 0, 0], "land"],
      ["Tractor", "🚜", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Ambulance", "🚑", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Fire Engine", "🚒", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Auto Rickshaw", "🛺", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Ship", "🚢", [0, 0, 1, 1, 0, 0, 0, 0], "water"],
      ["Ferry", "⛴️", [0, 0, 1, 1, 0, 0, 0, 0], "water"],
      ["Speedboat", "🚤", [0, 0, 1, 1, 0, 0, 0, 0], "water"],
      ["Sailboat", "⛵", [0, 0, 1, 0, 1, 0, 0, 0], "water"],
      ["Canoe", "🛶", [0, 0, 1, 0, 0, 0, 0, 1], "water"],
      ["Airplane", "✈️", [0.4, 1, 0, 1, 0, 0, 1, 0], "air"],
      ["Small Plane", "🛩️", [0.4, 1, 0, 1, 0, 0, 1, 0], "air"],
      ["Helicopter", "🚁", [0.2, 0, 0, 1, 0, 0, 1, 0], "air"],
      ["Rocket", "🚀", [0, 0.3, 0, 1, 0, 0, 1, 0], "air"],
      ["Parachute", "🪂", [0, 0, 0, 0, 0, 0, 1, 0.6], "air"],
      ["House", "🏠", [0, 0, 0, 0, 0, 0, 0, 0], null],
      ["Tree", "🌳", [0, 0, 0, 0, 0, 0, 0.3, 0], null],
      ["Traffic Light", "🚦", [0, 0, 0, 0.4, 0, 0, 0, 0], null],
      ["Anchor", "⚓", [0, 0, 0.3, 0, 0, 0, 0, 0], null]
    ],
    tests: [
      ["Skateboard", "🛹", [1, 0, 0, 0, 0, 0, 0, 1], "land"],
      ["Tram", "🚋", [1, 0, 0, 1, 0, 1, 0, 0], "land"],
      ["Hot Air Balloon", "🎈", [0, 0, 0, 0.3, 0, 0, 1, 0], "air"],
      ["Flying Saucer", "🛸", [0, 0, 0, 1, 0, 0, 1, 0], "air"],
      ["Kite", "🪁", [0, 0.6, 0, 0, 0, 0, 1, 0.5], "air"],
      ["Rowing Boat", "🚣", [0, 0, 1, 0, 0, 0, 0, 1], "water"],
      ["Seaplane", "🛬", [0, 1, 1, 1, 0, 0, 1, 0], "air"],
      ["Scooter", "🛵", [1, 0, 0, 1, 0, 0, 0, 0], "land"],
      ["Cruise Ship", "🛳️", [0, 0, 1, 1, 0, 0, 0, 0], "water"],
      ["Satellite", "🛰️", [0, 0.8, 0, 0.3, 0, 0, 1, 0], "air"],
      ["Kick Scooter", "🛴", [1, 0, 0, 0, 0, 0, 0, 1], "land"],
      ["Mountain Railway", "🚞", [1, 0, 0, 1, 0, 1, 0, 0], "land"]
    ]
  },
  {
    title: "Kitchen, School or Hospital?",
    short: "Where does this object belong?",
    mult: 2,
    features: ["Sharp", "Used with food", "Used for writing or drawing", "Used on the body", "Made of paper", "Made of metal", "Gets hot", "Holds liquid"],
    classes: [
      { id: "kitchen", label: "Kitchen", emoji: "🍳", color: "#f59e0b" },
      { id: "school", label: "School", emoji: "✏️", color: "#38bdf8" },
      { id: "hospital", label: "Hospital", emoji: "🩺", color: "#ef4444" }
    ],
    gallery: [
      ["Frying Pan", "🍳", [0, 1, 0, 0, 0, 1, 1, 0.3], "kitchen"],
      ["Kitchen Knife", "🔪", [1, 1, 0, 0, 0, 1, 0, 0], "kitchen"],
      ["Spoon", "🥄", [0, 1, 0, 0, 0, 1, 0, 0.4], "kitchen"],
      ["Fork and Knife", "🍴", [0.6, 1, 0, 0, 0, 1, 0, 0], "kitchen"],
      ["Cooking Pot", "🍲", [0, 1, 0, 0, 0, 1, 1, 1], "kitchen"],
      ["Teapot", "🫖", [0, 1, 0, 0, 0, 0.3, 1, 1], "kitchen"],
      ["Bowl", "🥣", [0, 1, 0, 0, 0, 0, 0, 0.8], "kitchen"],
      ["Pencil", "✏️", [0.3, 0, 1, 0, 0, 0, 0, 0], "school"],
      ["Crayon", "🖍️", [0, 0, 1, 0, 0, 0, 0, 0], "school"],
      ["Ruler", "📏", [0, 0, 0.6, 0, 0, 0.3, 0, 0], "school"],
      ["Notebook", "📓", [0, 0, 0.7, 0, 1, 0, 0, 0], "school"],
      ["Books", "📚", [0, 0, 0.3, 0, 1, 0, 0, 0], "school"],
      ["School Bag", "🎒", [0, 0, 0.3, 0.2, 0, 0, 0, 0], "school"],
      ["Paint Brush", "🖌️", [0, 0, 1, 0, 0, 0, 0, 0.2], "school"],
      ["Pushpin", "📌", [0.7, 0, 0.2, 0, 0.4, 1, 0, 0], "school"],
      ["Stethoscope", "🩺", [0, 0, 0, 1, 0, 0.6, 0, 0], "hospital"],
      ["Injection", "💉", [1, 0, 0, 1, 0, 0.5, 0, 1], "hospital"],
      ["Medicine", "💊", [0, 0, 0, 1, 0, 0, 0, 0], "hospital"],
      ["Bandage", "🩹", [0, 0, 0, 1, 0, 0, 0, 0], "hospital"],
      ["Thermometer", "🌡️", [0, 0, 0, 1, 0, 0.4, 0.3, 0.3], "hospital"],
      ["Wheelchair", "🦽", [0, 0, 0, 1, 0, 1, 0, 0], "hospital"],
      ["Football", "⚽", [0, 0, 0, 0.3, 0, 0, 0, 0], null],
      ["Guitar", "🎸", [0, 0, 0, 0.2, 0, 0.3, 0, 0], null],
      ["Umbrella", "☂️", [0.1, 0, 0, 0.2, 0, 0.5, 0, 0], null]
    ],
    tests: [
      ["Scissors", "✂️", [1, 0, 0.3, 0, 0.3, 1, 0, 0], "school"],
      ["Pen", "🖊️", [0, 0, 1, 0, 0, 0.2, 0, 0.3], "school"],
      ["Globe", "🌍", [0, 0, 0, 0, 0.5, 0, 0, 0], "school"],
      ["Abacus", "🧮", [0, 0, 0.2, 0, 0, 0.2, 0, 0], "school"],
      ["Paper Clip", "📎", [0.2, 0, 0, 0, 0.3, 1, 0, 0], "school"],
      ["Chopsticks", "🥢", [0.2, 1, 0, 0, 0, 0, 0, 0], "kitchen"],
      ["Mug", "☕", [0, 1, 0, 0, 0, 0, 1, 1], "kitchen"],
      ["Salt Shaker", "🧂", [0, 1, 0, 0, 0, 0.3, 0, 0], "kitchen"],
      ["Crutch", "🩼", [0, 0, 0, 1, 0, 0.7, 0, 0], "hospital"],
      ["X-Ray", "🩻", [0, 0, 0, 1, 0.3, 0, 0, 0], "hospital"],
      ["Blood Test", "🩸", [0, 0, 0, 1, 0, 0, 0, 1], "hospital"],
      ["Hospital Bed", "🛏️", [0, 0, 0, 1, 0, 0.5, 0, 0], "hospital"]
    ]
  },
  {
    title: "Smart Waste Sorter",
    short: "Recycle, compost or trash?",
    mult: 2.5,
    features: ["Paper", "Plastic", "Glass", "Metal", "Food or plant", "Clean", "Mixed layers", "Dangerous"],
    classes: [
      { id: "recycle", label: "Recycle", emoji: "♻️", color: "#38bdf8" },
      { id: "compost", label: "Compost", emoji: "🌱", color: "#22c55e" },
      { id: "trash", label: "Trash", emoji: "🗑️", color: "#ef4444" }
    ],
    gallery: [
      ["Newspaper", "📰", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Cardboard Box", "📦", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Old Books", "📚", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Tin Can", "🥫", [0, 0, 0, 1, 0, 0.8, 0, 0], "recycle"],
      ["Glass Bottle", "🍾", [0, 0, 1, 0, 0, 1, 0, 0], "recycle"],
      ["Glass Jar", "🫙", [0, 0, 1, 0, 0, 0.9, 0, 0], "recycle"],
      ["Glass Cup", "🥃", [0, 0, 1, 0, 0, 1, 0, 0], "recycle"],
      ["Plastic Bottle", "🧴", [0, 1, 0, 0, 0, 0.9, 0, 0], "recycle"],
      ["Banana Peel", "🍌", [0, 0, 0, 0, 1, 0, 0, 0], "compost"],
      ["Apple Core", "🍎", [0, 0, 0, 0, 1, 0, 0, 0], "compost"],
      ["Dry Leaves", "🍂", [0, 0, 0, 0, 1, 1, 0, 0], "compost"],
      ["Eggshells", "🥚", [0, 0, 0, 0, 0.8, 0.5, 0, 0], "compost"],
      ["Old Bread", "🍞", [0, 0, 0, 0, 1, 0.3, 0, 0], "compost"],
      ["Old Flowers", "💐", [0, 0, 0, 0, 1, 0.6, 0, 0], "compost"],
      ["Corn Cob", "🌽", [0, 0, 0, 0, 1, 0.4, 0, 0], "compost"],
      ["Chips Packet", "🍿", [0, 0.6, 0, 0.4, 0, 0.5, 1, 0], "trash"],
      ["Juice Box", "🧃", [0.5, 0.3, 0, 0.2, 0, 0.5, 1, 0], "trash"],
      ["Paper Cup", "🥤", [0.6, 0.4, 0, 0, 0, 0.3, 1, 0], "trash"],
      ["Broken Toy", "🧸", [0, 0.3, 0, 0, 0, 0.5, 1, 0], "trash"],
      ["Old Pen", "🖊️", [0, 0.8, 0, 0.2, 0, 1, 1, 0], "trash"],
      ["Battery", "🔋", [0, 0.2, 0, 0.7, 0, 1, 1, 1], null],
      ["Light Bulb", "💡", [0, 0, 0.8, 0.3, 0, 1, 1, 0.8], null],
      ["Mobile Phone", "📱", [0, 0.4, 0.4, 0.5, 0, 1, 1, 0.8], null]
    ],
    tests: [
      ["Paper Bag", "🛍️", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Envelope", "✉️", [1, 0, 0, 0, 0, 1, 0, 0], "recycle"],
      ["Milk Carton", "🥛", [0.5, 0.3, 0, 0.2, 0, 0.4, 1, 0], "trash"],
      ["Plastic Baby Bottle", "🍼", [0, 0.9, 0, 0, 0, 0.9, 0, 0], "recycle"],
      ["Orange Peel", "🍊", [0, 0, 0, 0, 1, 0, 0, 0], "compost"],
      ["Tea Leaves", "🍵", [0, 0, 0, 0, 1, 0.3, 0, 0], "compost"],
      ["Carrot Peel", "🥕", [0, 0, 0, 0, 1, 0.2, 0, 0], "compost"],
      ["Candy Wrapper", "🍬", [0, 0.6, 0, 0.3, 0, 0.5, 1, 0], "trash"],
      ["Old Toothbrush", "🪥", [0, 0.9, 0, 0, 0, 0.6, 1, 0], "trash"],
      ["Ice Cream Cup", "🍨", [0.5, 0.4, 0, 0, 0.3, 0.2, 1, 0], "trash"],
      ["Old Notebook", "📓", [1, 0, 0, 0, 0, 0.9, 0, 0], "recycle"],
      ["Watermelon Rind", "🍉", [0, 0, 0, 0, 1, 0.1, 0, 0], "compost"]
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
    round: ri + 1, title: r.title, short: r.short, mult: r.mult, tests: r.tests.length, features: r.features, classes: r.classes,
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
