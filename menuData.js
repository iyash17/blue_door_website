export const cafeInfo = {
  name: "The Blue Door Cafe",
  tagline: "Upscale eatery with modern decor offering classic European fare",
  rating: 4.2,
  reviewCount: "1.3K",
  priceRange: "₹600 – ₹1,800",
  cuisine: ["European", "Italian", "Fast Food"],
  address: "#66, Khan Market, 1st Floor, Entrance Middle Lane, New Delhi, Delhi 110003",
  landmark: "Khan Market",
  phone: "099100 05124",
  hours: "Open · Closes 11:30 PM",
  features: ["Vegetarian Options", "Wi-Fi", "High Chairs", "Dine-in", "Takeaway"],
  offers: [
    "Flat 10% off on total bill",
    "20% off on first online order",
    "Free dessert on orders above ₹1,500",
    "Happy Hours 3-6 PM: Buy 1 Get 1 on beverages",
    "Weekend brunch special combo at ₹999",
    "Complimentary appetizer for groups of 4+"
  ]
};

export const menuCategories = [
  {
    name: "Breakfast & Brunch",
    icon: "☀️",
    items: [
      { name: "Pork English Breakfast", price: 695, description: "Sausages, bacon, baked beans, eggs, grilled tomato, toast & hash browns", popular: true },
      { name: "Eggs Benedict Classic", price: 595, description: "Poached eggs on English muffin with hollandaise sauce" },
      { name: "Avocado Toast", price: 495, description: "Sourdough, smashed avocado, cherry tomatoes, poached egg & microgreens" },
      { name: "French Toast Stack", price: 445, description: "Brioche, berry compote, maple syrup & mascarpone cream" },
      { name: "Shakshuka", price: 525, description: "Baked eggs in spiced tomato & pepper sauce with crusty bread" },
    ]
  },
  {
    name: "Italian Classics",
    icon: "🍝",
    items: [
      { name: "Truffle Mushroom Risotto", price: 745, description: "Arborio rice, wild mushrooms, truffle oil & parmesan", popular: true },
      { name: "Margherita Wood-Fired Pizza", price: 595, description: "San Marzano tomatoes, fresh mozzarella, basil & olive oil" },
      { name: "Aglio Olio Prawn", price: 795, description: "Spaghetti, garlic, chilli flakes, olive oil & jumbo prawns" },
      { name: "Penne Arrabbiata", price: 545, description: "Penne pasta in spicy tomato sauce with fresh herbs" },
      { name: "Four Cheese Pizza", price: 695, description: "Mozzarella, gorgonzola, parmesan & fontina on thin crust" },
    ]
  },
  {
    name: "European Mains",
    icon: "🥩",
    items: [
      { name: "Grilled Lamb Chops", price: 1295, description: "Herb-crusted lamb chops with rosemary jus & roasted vegetables", popular: true },
      { name: "Pan-Seared Salmon", price: 1095, description: "Norwegian salmon, lemon butter sauce, asparagus & mashed potatoes" },
      { name: "Chicken Cordon Bleu", price: 895, description: "Stuffed chicken breast with ham & cheese, creamy mushroom sauce" },
      { name: "Beef Stroganoff", price: 995, description: "Tender beef strips in sour cream sauce with buttered noodles" },
      { name: "Duck Confit", price: 1495, description: "Slow-cooked duck leg, crispy skin, potato gratin & berry reduction" },
    ]
  },
  {
    name: "Desserts",
    icon: "🍰",
    items: [
      { name: "Tiramisu", price: 445, description: "Classic Italian dessert with mascarpone, espresso & cocoa", popular: true },
      { name: "Crème Brûlée", price: 395, description: "Vanilla custard with caramelized sugar crust" },
      { name: "Molten Chocolate Lava Cake", price: 495, description: "Warm chocolate cake with a gooey center, served with vanilla ice cream" },
      { name: "Panna Cotta", price: 375, description: "Italian cream dessert with mixed berry coulis" },
      { name: "Apple Tarte Tatin", price: 425, description: "Caramelized upside-down apple tart with crème fraîche" },
    ]
  },
  {
    name: "Beverages",
    icon: "☕",
    items: [
      { name: "Signature Blue Door Latte", price: 345, description: "Butterfly pea flower infused latte with vanilla", popular: true },
      { name: "Cold Brew", price: 295, description: "18-hour slow steeped cold brew coffee" },
      { name: "Matcha Latte", price: 325, description: "Ceremonial grade Japanese matcha with oat milk" },
      { name: "Fresh Pressed Juice", price: 275, description: "Orange, watermelon, or mixed berry" },
      { name: "Classic Mojito (Non-Alc)", price: 325, description: "Fresh mint, lime, sugar & soda water" },
    ]
  }
];

export const reviews = [
  { name: "Ananya S.", rating: 5, text: "Absolutely stunning ambiance! The blue doors are iconic. The English breakfast is to die for. Perfect weekend brunch spot.", date: "2 weeks ago" },
  { name: "Rahul M.", rating: 4, text: "Great European food in the heart of Khan Market. The truffle risotto was outstanding. Slightly pricey but worth it.", date: "1 month ago" },
  { name: "Priya K.", rating: 5, text: "Best cafe in Delhi, hands down! The decor is gorgeous and the food is consistently excellent. Love the blue door latte!", date: "3 weeks ago" },
  { name: "Vikram T.", rating: 4, text: "Lovely place for a date night. The lamb chops were perfectly cooked. Service could be a bit faster during peak hours.", date: "2 months ago" },
  { name: "Sarah L.", rating: 5, text: "Visited from London and was blown away! Authentic European flavors with an Indian twist. The tiramisu is heavenly.", date: "1 week ago" },
  { name: "Arjun D.", rating: 3, text: "Good food and great ambiance. Wait times on weekends can be long. Would recommend making a reservation.", date: "1 month ago" },
];

export const timeSlots = [
  "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM",
  "6:00 PM", "6:30 PM", "6:45 PM", "7:00 PM", "7:15 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM"
];
