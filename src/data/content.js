export const heroHighlights = [
  { label: 'Cities served', value: '500+' },
  { label: 'Partner restaurants', value: '95K' },
  { label: 'Daily orders', value: '2.8M' },
]

export const filters = ['Fast delivery', 'Best offers', 'Top rated', 'Newly opened', 'Gourmet', 'Pure veg']

export const cuisines = [
  { name: 'Biryanis', count: '2.1k', color: '#ffe0cc' },
  { name: 'North Indian', count: '3.8k', color: '#ffe9f2' },
  { name: 'Chinese', count: '2.4k', color: '#e3f2ff' },
  { name: 'Pizzas', count: '1.6k', color: '#fff5cc' },
  { name: 'Healthy Bowls', count: '940', color: '#def7eb' },
  { name: 'Desserts', count: '1.1k', color: '#f7e2ff' },
]

export const restaurants = [
  {
    name: 'Bombay Spice Co.',
    cuisine: 'North Indian • Biryani',
    rating: 4.5,
    deliveryTime: '24 mins',
    priceForTwo: '₹350 for two',
    offer: '60% OFF up to ₹120 • Use QWIKFEST',
    distance: '2.1 km',
    signatureDishes: ['Awadhi Chicken Dum', 'Butter Garlic Naan', 'Paneer Makhani'],
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    promoted: true,
    isPro: true,
  },
  {
    name: 'Momo Mafia',
    cuisine: 'Tibetan • Fast Food',
    rating: 4.3,
    deliveryTime: '18 mins',
    priceForTwo: '₹250 for two',
    offer: 'ITEMS AT ₹129 • Use QWIKBITE',
    distance: '1.2 km',
    signatureDishes: ['Spicy Schezwan Momo', 'Tandoori Momo', 'Creamy Corn Soup'],
    image:
      'https://images.unsplash.com/photo-1528731708534-816fe59f90cb?auto=format&fit=crop&w=600&q=80',
    promoted: false,
    isPro: false,
  },
  {
    name: 'Fresh Bowl Co.',
    cuisine: 'Healthy • Salads',
    rating: 4.8,
    deliveryTime: '22 mins',
    priceForTwo: '₹420 for two',
    offer: 'Free dessert on ₹499 • Use GREENBOOST',
    distance: '3.4 km',
    signatureDishes: ['Protein Power Bowl', 'Mediterranean Falafel Bowl', 'Thai Crunch Salad'],
    image:
      'https://images.unsplash.com/photo-1546069901-eacef0df6022?auto=format&fit=crop&w=600&q=80',
    promoted: true,
    isPro: false,
  },
  {
    name: 'Slice Society',
    cuisine: 'Pizza • Italian',
    rating: 4.2,
    deliveryTime: '30 mins',
    priceForTwo: '₹520 for two',
    offer: 'Buy 1 Get 1 • Use PIZZAJOY',
    distance: '4.1 km',
    signatureDishes: ['Truffle Mushroom Slice', 'Peri-Peri Paneer Pizza', 'Smoked BBQ Chicken'],
    image:
      'https://images.unsplash.com/photo-1548365328-8b849e6c4485?auto=format&fit=crop&w=600&q=80',
    promoted: false,
    isPro: true,
  },
  {
    name: 'Lucky Dragon',
    cuisine: 'Asian • Chinese',
    rating: 4.6,
    deliveryTime: '26 mins',
    priceForTwo: '₹400 for two',
    offer: 'Flat ₹150 OFF • Use DRAGON150',
    distance: '3.1 km',
    signatureDishes: ['Kung Pao Paneer', 'Crispy Lotus Stem', 'Garlic Basil Noodles'],
    image:
      'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80',
    promoted: false,
    isPro: false,
  },
  {
    name: 'Sugar Street',
    cuisine: 'Desserts • Ice Cream',
    rating: 4.9,
    deliveryTime: '20 mins',
    priceForTwo: '₹300 for two',
    offer: '50% OFF up to ₹100 • Use SWEETTOOTH',
    distance: '1.9 km',
    signatureDishes: ['Lotus Biscoff Sundae', 'Salted Caramel Tart', 'Berry Cheesecake Jar'],
    image:
      'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=600&q=80',
    promoted: false,
    isPro: false,
  },
]

export const categoryCollections = [
  {
    title: 'Comfort combos',
    accent: '#fef3c7',
    icon: '🥘',
    items: [
      {
        id: 'comfort-paneer-power',
        name: 'Paneer Tikka Power Bowl',
        description: 'Smoky paneer, herbed rice, mint yogurt',
        price: 249,
        category: 'Healthy Bowls',
        tag: 'Best seller',
      },
      {
        id: 'comfort-subzi-thali',
        name: 'Mini Subzi Thali',
        description: '2 seasonal curries, dal, jeera rice, gulab jamun',
        price: 199,
        category: 'North Indian',
      },
    ],
  },
  {
    title: 'Late-night fixes',
    accent: '#e0f2fe',
    icon: '🌙',
    items: [
      {
        id: 'latenight-loaded-fries',
        name: 'Peri Peri Loaded Fries',
        description: 'Cheese sauce, peri peri dust, spring onions',
        price: 179,
        category: 'Fast Food',
      },
      {
        id: 'latenight-midnight-momo',
        name: 'Midnight Momo Platter',
        description: 'Tandoori + Schezwan + Classic',
        price: 229,
        category: 'Tibetan',
      },
    ],
  },
  {
    title: 'Sweet endings',
    accent: '#fce7f3',
    icon: '🍨',
    items: [
      {
        id: 'sweets-hot-chocolate',
        name: 'Hot Chocolate Fudge Jar',
        description: 'Warm fudge, nuts, vanilla ice cream',
        price: 159,
        category: 'Desserts',
        tag: 'Limited',
      },
      {
        id: 'sweets-berry-panna',
        name: 'Berry Panna Cotta',
        description: 'Silky panna cotta, berry compote, crumble',
        price: 189,
        category: 'Gourmet',
      },
    ],
  },
]

