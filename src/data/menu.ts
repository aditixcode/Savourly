import { MenuItem } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  // r1 - SpiceCraft Kitchen (North Indian)
  {
    id: 'm101',
    restaurantId: 'r1',
    name: 'Old Delhi Butter Chicken',
    description:
      'Char-grilled chicken tikka simmered in velvety tomato-cashew makhani gravy with kasuri methi.',
    price: 349,
    originalPrice: 399,
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
    category: 'Main Course',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Mild',
    serves: 'Serves 1-2',
    rating: 4.8,
  },
  {
    id: 'm102',
    restaurantId: 'r1',
    name: 'Smoked Paneer Tikka Masala',
    description:
      'Malai paneer cubes roasted in clay oven and folded into spiced onion-tomato masala.',
    price: 319,
    image:
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    category: 'Main Course',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium',
    serves: 'Serves 1-2',
    rating: 4.7,
  },
  {
    id: 'm103',
    restaurantId: 'r1',
    name: '24-Hour Dal Makhani',
    description:
      'Whole black urad lentils slow-cooked overnight with white butter and cream.',
    price: 269,
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    category: 'Main Course',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Mild',
    rating: 4.8,
  },
  {
    id: 'm104',
    restaurantId: 'r1',
    name: 'Tandoori Murgh Malai Tikka',
    description:
      'Cream-marinated boneless chicken bites charred with cardamom and white pepper.',
    price: 329,
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80',
    category: 'Starters',
    isVeg: false,
    spiceLevel: 'Mild',
    rating: 4.6,
  },
  {
    id: 'm105',
    restaurantId: 'r1',
    name: 'Butter Garlic Naan (2 pcs)',
    description:
      'Crisp, pillowy tandoor-baked flatbread brushed with roasted garlic and desi ghee.',
    price: 119,
    image:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
    category: 'Breads & Rice',
    isVeg: true,
    rating: 4.7,
  },
  {
    id: 'm106',
    restaurantId: 'r1',
    name: 'Kesar Mango Lassi',
    description:
      'Thick churned curd blended with Alphonso mango pulp and Kashmiri saffron strands.',
    price: 139,
    image:
      'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&w=600&q=80',
    category: 'Beverages',
    isVeg: true,
    rating: 4.6,
  },

  // r2 - Nizam's Royal Biryani (Biryani)
  {
    id: 'm201',
    restaurantId: 'r2',
    name: 'Hyderabadi Chicken Dum Biryani',
    description:
      'Fragrant saffron basmati layered with spiced marinated chicken, mint, and served with mirchi ka salan & raita.',
    price: 359,
    originalPrice: 399,
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    category: 'Dum Biryani',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Spicy',
    serves: 'Serves 1',
    rating: 4.9,
  },
  {
    id: 'm202',
    restaurantId: 'r2',
    name: 'Subz Nizami Paneer Biryani',
    description:
      'Charred paneer & seasonal vegetables slow-cooked with rose water, kewra, and whole garam masala.',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
    category: 'Dum Biryani',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium',
    rating: 4.6,
  },
  {
    id: 'm203',
    restaurantId: 'r2',
    name: 'Gosht Mutton Zafrani Biryani',
    description:
      'Melt-in-mouth boneless mutton cooked on dum with caramelized onions and ghee.',
    price: 449,
    image:
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80',
    category: 'Dum Biryani',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Spicy',
    rating: 4.8,
  },
  {
    id: 'm204',
    restaurantId: 'r2',
    name: 'Chicken 65 Nizami Style',
    description:
      'Crispy curry-leaf tossed spicy chicken bites tempered with green chillies and yoghurt.',
    price: 279,
    image:
      'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=600&q=80',
    category: 'Kebabs & Starters',
    isVeg: false,
    spiceLevel: 'Spicy',
    rating: 4.7,
  },
  {
    id: 'm205',
    restaurantId: 'r2',
    name: 'Double Ka Meetha',
    description:
      'Traditional Hyderabadi saffron bread pudding topped with rabri and toasted pistachios.',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    category: 'Desserts',
    isVeg: true,
    rating: 4.7,
  },

  // r3 - Dakshin Filter & Dosa (South Indian)
  {
    id: 'm301',
    restaurantId: 'r3',
    name: 'Bengaluru Benne Masala Dosa',
    description:
      'Golden crisp crepe generously slathered with cultured white butter, stuffed with spiced potato palya and red garlic chutney.',
    price: 169,
    image:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80',
    category: 'Dosas & Uttapam',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Mild',
    rating: 4.9,
  },
  {
    id: 'm302',
    restaurantId: 'r3',
    name: 'Ghee Podi Button Idli (10 pcs)',
    description:
      'Mini steamed rice cakes tossed in aromatic gun-powder spice blend and pure cow ghee.',
    price: 149,
    image:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    category: 'Idli & Vada',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Medium',
    rating: 4.8,
  },
  {
    id: 'm303',
    restaurantId: 'r3',
    name: 'Crispy Medu Vada & Sambar (2 pcs)',
    description:
      'Fluffy urad dal fritters with peppercorn crunch, paired with drumstick sambar and coconut chutney.',
    price: 119,
    image:
      'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80',
    category: 'Idli & Vada',
    isVeg: true,
    rating: 4.7,
  },
  {
    id: 'm304',
    restaurantId: 'r3',
    name: 'Mysore Ghee Roast Dosa',
    description:
      'Fiery red Mysore chutney layered inside a paper-thin roasted dosa.',
    price: 189,
    image:
      'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
    category: 'Dosas & Uttapam',
    isVeg: true,
    spiceLevel: 'Spicy',
    rating: 4.7,
  },
  {
    id: 'm305',
    restaurantId: 'r3',
    name: 'Chikmagalur Degree Filter Coffee',
    description:
      '80:20 peaberry decoction frothed with farm-fresh A2 milk in a spill-proof flask.',
    price: 99,
    image:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    category: 'Beverages',
    isVeg: true,
    isBestseller: true,
    rating: 4.9,
  },

  // r4 - Napoli Oven & Crust (Pizza)
  {
    id: 'm401',
    restaurantId: 'r4',
    name: 'Truffle Burrata Margherita Pizza',
    description:
      'San Marzano tomato sauce, fresh creamy burrata, basil oil, and charred sourdough crust.',
    price: 449,
    originalPrice: 499,
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    category: 'Wood-Fired Pizzas',
    isVeg: true,
    isBestseller: true,
    rating: 4.8,
  },
  {
    id: 'm402',
    restaurantId: 'r4',
    name: 'Smoked Pepperoni & Hot Honey',
    description:
      'Crisp pork pepperoni cups drizzled with house chilli-infused wildflower honey and mozzarella.',
    price: 499,
    image:
      'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80',
    category: 'Wood-Fired Pizzas',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Medium',
    rating: 4.7,
  },
  {
    id: 'm403',
    restaurantId: 'r4',
    name: 'Tandoori Paneer & Jalapeno Pizza',
    description:
      'Wood-fired crust topped with smoky paneer tikka, pickled jalapenos, red paprika, and mint drizzle.',
    price: 399,
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    category: 'Wood-Fired Pizzas',
    isVeg: true,
    spiceLevel: 'Medium',
    rating: 4.6,
  },
  {
    id: 'm404',
    restaurantId: 'r4',
    name: 'Garlic Herb Pull-Apart Knots',
    description:
      'Warm baked dough knots brushed with garlic parsley butter and served with marinara dip.',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?auto=format&fit=crop&w=600&q=80',
    category: 'Sides',
    isVeg: true,
    rating: 4.5,
  },
  {
    id: 'm405',
    restaurantId: 'r4',
    name: 'Classic Espresso Tiramisu Tub',
    description:
      'Savoiardi biscuits soaked in dark roast espresso, layered with whipped mascarpone and Valrhona cocoa.',
    price: 249,
    image:
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80',
    category: 'Desserts',
    isVeg: true,
    rating: 4.8,
  },

  // r5 - Smash & Sizzle Co. (Burgers)
  {
    id: 'm501',
    restaurantId: 'r5',
    name: 'Double Cheddar Smash Burger',
    description:
      'Two lacy-crisp buff/chicken smash patties, aged cheddar, house pickles, and smoky chipotle mayo in brioche.',
    price: 299,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    category: 'Signature Burgers',
    isVeg: false,
    isBestseller: true,
    rating: 4.7,
  },
  {
    id: 'm502',
    restaurantId: 'r5',
    name: 'Crispy Peri-Peri Paneer Burger',
    description:
      'Panko-crusted paneer slab glazed with fiery African bird’s eye peri-peri, iceberg slaw, and herb ranch.',
    price: 249,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
    category: 'Signature Burgers',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Spicy',
    rating: 4.6,
  },
  {
    id: 'm503',
    restaurantId: 'r5',
    name: 'Truffle Parmesan Crinkle Fries',
    description:
      'Golden crisp crinkle fries tossed with white truffle oil, grated parmesan, and chives.',
    price: 179,
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80',
    category: 'Sides',
    isVeg: true,
    rating: 4.5,
  },
  {
    id: 'm504',
    restaurantId: 'r5',
    name: 'Belgian Dark Chocolate Shake',
    description:
      'Thick hand-spun milkshake blended with 54% Belgian couverture chocolate and cocoa nibs.',
    price: 189,
    image:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    category: 'Beverages',
    isVeg: true,
    rating: 4.7,
  },

  // r6 - Wok & Bamboo House (Chinese)
  {
    id: 'm601',
    restaurantId: 'r6',
    name: 'Sichuan Chilli Garlic Hakka Noodles',
    description:
      'Wok-tossed thin noodles with crunchy bell peppers, bok choy, spring onions, and house chilli oil.',
    price: 249,
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80',
    category: 'Noodles & Rice',
    isVeg: true,
    isBestseller: true,
    spiceLevel: 'Spicy',
    rating: 4.6,
  },
  {
    id: 'm602',
    restaurantId: 'r6',
    name: 'Kung Pao Crispy Chicken',
    description:
      'Velveted chicken tossed with roasted cashews, dried red chillies, and tangy soy glaze.',
    price: 319,
    image:
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80',
    category: 'Mains',
    isVeg: false,
    isBestseller: true,
    spiceLevel: 'Medium',
    rating: 4.7,
  },
  {
    id: 'm603',
    restaurantId: 'r6',
    name: 'Steamed Tibetan Chicken Momos (8 pcs)',
    description:
      'Juicy minced chicken dumplings served with smoky charred tomato-chilli chutney.',
    price: 219,
    image:
      'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
    category: 'Dim Sum & Momos',
    isVeg: false,
    spiceLevel: 'Medium',
    rating: 4.6,
  },
  {
    id: 'm604',
    restaurantId: 'r6',
    name: 'Crispy Chilli Paneer Dry',
    description:
      'Golden fried cottage cheese cubes tossed with scallions, garlic, and crushed black pepper.',
    price: 259,
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
    category: 'Starters',
    isVeg: true,
    spiceLevel: 'Spicy',
    rating: 4.5,
  },

  // r7 - GreenBowl Nourish (Healthy Food)
  {
    id: 'm701',
    restaurantId: 'r7',
    name: 'High-Protein Peri Paneer Quinoa Bowl',
    description:
      '38g protein — grilled paneer, tri-colour quinoa, avocado, edamame, cherry tomatoes, and tahini-lime dressing.',
    price: 329,
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80',
    category: 'Protein Bowls',
    isVeg: true,
    isBestseller: true,
    rating: 4.8,
  },
  {
    id: 'm702',
    restaurantId: 'r7',
    name: 'Mediterranean Falafel & Hummus Salad',
    description:
      'Baked herb falafels over crisp baby spinach, roasted chickpeas, olives, and creamy beetroot hummus.',
    price: 289,
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    category: 'Salads',
    isVeg: true,
    rating: 4.7,
  },
  {
    id: 'm703',
    restaurantId: 'r7',
    name: 'Berry Chia Overnight Oats',
    description:
      'Rolled oats soaked in almond milk with chia seeds, blueberries, roasted almonds, and raw honey.',
    price: 219,
    image:
      'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=600&q=80',
    category: 'Breakfast & Bowls',
    isVeg: true,
    rating: 4.6,
  },
  {
    id: 'm704',
    restaurantId: 'r7',
    name: 'Cold-Pressed Valencia & Ginger Elixir',
    description:
      '100% pure cold-pressed orange, carrot, turmeric, and fresh ginger — zero added sugar.',
    price: 159,
    image:
      'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    category: 'Beverages',
    isVeg: true,
    rating: 4.8,
  },

  // r8 - Mithai & Co. Patisserie (Desserts)
  {
    id: 'm801',
    restaurantId: 'r8',
    name: 'Belgian Chocolate Lava Cake & Gelato',
    description:
      'Warm molten dark chocolate cake paired with Madagascar vanilla bean gelato.',
    price: 239,
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    category: 'Cakes & Pastries',
    isVeg: true,
    isBestseller: true,
    rating: 4.9,
  },
  {
    id: 'm802',
    restaurantId: 'r8',
    name: 'Kesar Rasmalai Tres Leches',
    description:
      'Saffron-cardamom sponge soaked in three-milk rabri and crowned with rose petals & slivered pistachios.',
    price: 229,
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80',
    category: 'Indian Fusion Mithai',
    isVeg: true,
    isBestseller: true,
    rating: 4.9,
  },
  {
    id: 'm803',
    restaurantId: 'r8',
    name: 'Warm Gulab Jamun Gift Box (6 pcs)',
    description:
      'Melt-in-mouth khoya dumplings steeped in cardamom-rose sugar syrup.',
    price: 179,
    image:
      'https://images.unsplash.com/photo-1666190092159-3171cf0fbb12?auto=format&fit=crop&w=600&q=80',
    category: 'Indian Fusion Mithai',
    isVeg: true,
    rating: 4.8,
  },
  {
    id: 'm804',
    restaurantId: 'r8',
    name: 'Iced Hazelnut Mocha Frappe',
    description:
      'Double shot Arabica espresso blended with roasted hazelnut praline and milk.',
    price: 199,
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80',
    category: 'Beverages',
    isVeg: true,
    rating: 4.7,
  },

  // r9 - Tandoor Junction
  {
    id: 'm901',
    restaurantId: 'r9',
    name: 'Royal North Indian Veg Thali',
    description:
      'Paneer butter masala, dal tadka, jeera rice, 2 butter rotis, gulab jamun, pickle, and papad.',
    price: 319,
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    category: 'Thalis & Combos',
    isVeg: true,
    isBestseller: true,
    rating: 4.5,
  },
  {
    id: 'm902',
    restaurantId: 'r9',
    name: 'Tandoori Chicken Half Platter',
    description:
      'Classic red-masala marinated chicken roasted over charcoal, served with mint chutney & laccha onions.',
    price: 369,
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80',
    category: 'Tandoor',
    isVeg: false,
    spiceLevel: 'Medium',
    rating: 4.4,
  },
  {
    id: 'm903',
    restaurantId: 'r9',
    name: 'Veg Schezwan Fried Rice',
    description:
      'Smoky wok-tossed rice with mixed Asian greens and spicy Schezwan pepper sauce.',
    price: 229,
    image:
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80',
    category: 'Chinese',
    isVeg: true,
    spiceLevel: 'Spicy',
    rating: 4.3,
  },

  // r10 - Udupi Sagar Express
  {
    id: 'm1001',
    restaurantId: 'r10',
    name: 'Rava Onion Masala Dosa',
    description:
      'Lacy semolina crepe studded with onions, curry leaves, green chillies, and potato masala.',
    price: 139,
    image:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=80',
    category: 'South Indian',
    isVeg: true,
    isBestseller: true,
    rating: 4.7,
  },
  {
    id: 'm1002',
    restaurantId: 'r10',
    name: 'Bisi Bele Bath & Boondi',
    description:
      'Authentic Karnataka spiced lentil-rice medley topped with desi ghee and crispy khara boondi.',
    price: 129,
    image:
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
    category: 'South Indian',
    isVeg: true,
    spiceLevel: 'Medium',
    rating: 4.8,
  },
  {
    id: 'm1003',
    restaurantId: 'r10',
    name: 'Chilled Badam Milk',
    description:
      'Slow-boiled saffron almond milk garnished with crushed pistachios.',
    price: 89,
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=80',
    category: 'Beverages',
    isVeg: true,
    rating: 4.7,
  },
];

export const POPULAR_DISH_IDS = [
  'm101',
  'm102',
  'm204',
  'm302',
  'm402',
  'm502',
  'm602',
  'm801',
];

