export const MENU_ITEM_METADATA: Record<
  string,
  {
    dietary: string[];
    tags: string[];
    category: string;
  }
> = {
  // Cold Starters
  Hummus: {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["starter"],
    category: "Cold Starters",
  },
  "Hummus Beiruti": {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["starter"],
    category: "Cold Starters",
  },
  Moutabal: {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["starter"],
    category: "Cold Starters",
  },
  "Warak Enab": {
    dietary: ["vegetarian", "vegan"],
    tags: ["starter"],
    category: "Cold Starters",
  },
  "Kibbeh Shameyeh": {
    dietary: ["halal"],
    tags: ["starter"],
    category: "Cold Starters",
  },
  "Jebne Halloumi": {
    dietary: ["vegetarian"],
    tags: ["starter"],
    category: "Cold Starters",
  },
  // Hot Starters
  Falafel: {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["starter", "fried"],
    category: "Hot Starters",
  },
  "Hummus Shawarma": {
    dietary: ["halal"],
    tags: ["starter"],
    category: "Hot Starters",
  },
  "Foul Modamas": {
    dietary: ["vegetarian", "vegan"],
    tags: ["starter"],
    category: "Hot Starters",
  },
  "Batata Harra": {
    dietary: ["vegetarian", "vegan", "glutenfree", "spicy"],
    tags: ["starter", "spicy"],
    category: "Hot Starters",
  },
  Jawaneh: {
    dietary: ["halal", "glutenfree"],
    tags: ["starter", "grilled"],
    category: "Hot Starters",
  },
  // Charcoal Grill
  "Mixed Grill (3 Skewers)": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Lamb Chops": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Lahem Meshwi": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Shish Taouk": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Kofta Kebab Lamb": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Kofta Kebab Chicken": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Half Grilled Chicken": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  "Grilled Chicken Wings (8)": {
    dietary: ["halal", "glutenfree"],
    tags: ["grill", "main"],
    category: "Charcoal Grill",
  },
  // Lamb & Chicken Dishes
  "Lamb Mandi": {
    dietary: ["halal", "glutenfree"],
    tags: ["main"],
    category: "Lamb & Chicken Dishes",
  },
  "Lamb Shoulder": {
    dietary: ["halal", "glutenfree"],
    tags: ["main"],
    category: "Lamb & Chicken Dishes",
  },
  "Kofta B'siniyah": {
    dietary: ["halal"],
    tags: ["main"],
    category: "Lamb & Chicken Dishes",
  },
  "Bamieh B'lahem": {
    dietary: ["halal", "glutenfree"],
    tags: ["main"],
    category: "Lamb & Chicken Dishes",
  },
  // Seafood
  "Sea Bass": {
    dietary: ["halal", "glutenfree"],
    tags: ["seafood", "main"],
    category: "Sea Food",
  },
  "Spicy Sea Bass": {
    dietary: ["halal", "glutenfree", "spicy"],
    tags: ["seafood", "main", "spicy"],
    category: "Sea Food",
  },
  "Boneless Salmon Fillet": {
    dietary: ["halal", "glutenfree"],
    tags: ["seafood", "main"],
    category: "Sea Food",
  },
  // Salads & Sides
  Fattoush: {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["salad", "side"],
    category: "Salads & Sides",
  },
  Tabbouleh: {
    dietary: ["vegetarian", "vegan"],
    tags: ["salad", "side"],
    category: "Salads & Sides",
  },
  "Cucumber & Yoghurt": {
    dietary: ["vegetarian", "glutenfree"],
    tags: ["side"],
    category: "Salads & Sides",
  },
  "Saffron Rice": {
    dietary: ["vegetarian", "glutenfree"],
    tags: ["side"],
    category: "Salads & Sides",
  },
  "French Fries": {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["side"],
    category: "Salads & Sides",
  },
  "Lebanese Bread": {
    dietary: ["vegetarian", "vegan"],
    tags: ["side"],
    category: "Salads & Sides",
  },
  // Wraps & Shawarma
  "Chicken Shawarma Wrap": {
    dietary: ["halal"],
    tags: ["main", "wrap"],
    category: "Wraps & Shawarma",
  },
  "Shish Taouk Wrap": {
    dietary: ["halal"],
    tags: ["main", "wrap"],
    category: "Wraps & Shawarma",
  },
  "Kofta Kebab Wrap": {
    dietary: ["halal"],
    tags: ["main", "wrap"],
    category: "Wraps & Shawarma",
  },
  "Halloumi Wrap": {
    dietary: ["vegetarian"],
    tags: ["main", "wrap"],
    category: "Wraps & Shawarma",
  },
  "Falafel Wrap": {
    dietary: ["vegetarian", "vegan"],
    tags: ["main", "wrap"],
    category: "Wraps & Shawarma",
  },
  "Arabic Chicken Shawarma": {
    dietary: ["halal"],
    tags: ["main", "wrap"],
    category: "Wraps & Shawarma",
  },
  // Desserts & Drinks
  Knafeh: {
    dietary: ["vegetarian"],
    tags: ["dessert"],
    category: "Desserts & Drinks",
  },
  "Baklava (4 pc)": {
    dietary: ["vegetarian"],
    tags: ["dessert"],
    category: "Desserts & Drinks",
  },
  "House Tea": {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["drink"],
    category: "Desserts & Drinks",
  },
  "Arabic Coffee": {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["drink"],
    category: "Desserts & Drinks",
  },
  "Lemon Mint": {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["drink"],
    category: "Desserts & Drinks",
  },
  "Fresh Orange Juice": {
    dietary: ["vegetarian", "vegan", "glutenfree"],
    tags: ["drink"],
    category: "Desserts & Drinks",
  },
};

export function getItemMetadata(itemName: string) {
  return MENU_ITEM_METADATA[itemName] || { dietary: [], tags: [], category: "" };
}

export function matchesFilter(
  itemName: string,
  search: string,
  dietary: string[]
): boolean {
  const metadata = getItemMetadata(itemName);

  if (search && !itemName.toLowerCase().includes(search.toLowerCase())) {
    return false;
  }

  if (dietary.length > 0) {
    return dietary.every((d) => metadata.dietary.includes(d));
  }

  return true;
}