// Fictional restaurants, menus, prices, ratings, and sample campus reviews for demo only.
// In production, catalog/menu/order execution could integrate with Swiggy Food MCP.

export const RESTAURANTS = [
  {
    id: 'campus-kitchen',
    name: 'Campus Kitchen',
    cuisine: 'North Indian Homestyle',
    priceRange: '₹79 – ₹139',
    startingPrice: 89,
    prepTimeMins: 28,
    distanceKm: 1.8,
    image: '/images/campus-kitchen.jpg',
    fallbackAccent: '#C96A2B',
    vegFriendly: true,
    tags: ['Budget bowls', 'Hostel favourite'],
    shortDescription: 'Hearty homestyle dal, rajma and rice bowls cooked fresh in batch vessels for steady portions.',
    availableCampuses: ['cu', 'pu', 'lpu'],
    availableWindows: ['lunch', 'dinner'],
    campusRatings: {
      cu: { overall: 4.5, count: 142, foodQuality: 4.6, portionSize: 4.7, valueForMoney: 4.8, consistency: 4.4, punctuality: 4.2 },
      pu: { overall: 4.4, count: 96, foodQuality: 4.5, portionSize: 4.5, valueForMoney: 4.6, consistency: 4.3, punctuality: 4.1 },
      lpu: { overall: 4.3, count: 118, foodQuality: 4.4, portionSize: 4.6, valueForMoney: 4.5, consistency: 4.2, punctuality: 4.0 },
      ucal: { overall: 4.2, count: 64, foodQuality: 4.3, portionSize: 4.3, valueForMoney: 4.4, consistency: 4.1, punctuality: 4.0 }
    },
    menu: [
      {
        id: 'ck-rajma',
        name: 'Rajma Rice Bowl',
        description: 'Slow-cooked Kashmiri red kidney beans over steamed basmati rice with pickled onions and mint chutney.',
        price: 89,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'ck-khichdi',
        name: 'Dal Khichdi Comfort Bowl',
        description: 'Yellow moong dal khichdi finished with desi ghee tadka, served with plain curd and roasted papad.',
        price: 95,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'ck-kadhi',
        name: 'Punjabi Kadhi Chawal',
        description: 'Tangy gram-flour kadhi with crisp onion pakoras over fluffy jeera rice.',
        price: 85,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'ck-chicken-bowl',
        name: 'Chicken Rice Bowl',
        description: 'Homestyle spiced chicken curry paired with steamed rice, kachumber salad and green chutney.',
        price: 139,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-ck-1',
        author: 'Aarav K. (Demo)',
        hostel: 'NC2 Hostel · Sample',
        rating: 4.7,
        dateLabel: '2 days ago',
        dish: 'Rajma Rice Bowl',
        comment: 'Consistent rajma thickness even during rush hours. Portions genuinely fill you up between lectures.'
      },
      {
        id: 'rev-ck-2',
        author: 'Sneha R. (Demo)',
        hostel: 'Girls Block · Sample',
        rating: 4.4,
        dateLabel: '5 days ago',
        dish: 'Dal Khichdi Comfort Bowl',
        comment: 'Great fallback when mess menu is boring. Arrived slightly warm when the afternoon batch hit peak.'
      }
    ]
  },
  {
    id: 'punjabi-zaika',
    name: 'Punjabi Zaika',
    cuisine: 'Punjabi & Tandoor',
    priceRange: '₹99 – ₹159',
    startingPrice: 109,
    prepTimeMins: 32,
    distanceKm: 2.1,
    image: '/images/punjabi-zaika.jpg',
    fallbackAccent: '#B85420',
    vegFriendly: false,
    tags: ['Rich gravies', 'High demand'],
    shortDescription: 'Amritsari-style chole, kulchas and filling paneer bowls prepped in coordinated meal-window slots.',
    availableCampuses: ['cu', 'pu', 'lpu'],
    availableWindows: ['lunch', 'dinner'],
    campusRatings: {
      cu: { overall: 4.6, count: 184, foodQuality: 4.7, portionSize: 4.6, valueForMoney: 4.5, consistency: 4.5, punctuality: 4.4 },
      pu: { overall: 4.7, count: 131, foodQuality: 4.8, portionSize: 4.6, valueForMoney: 4.6, consistency: 4.6, punctuality: 4.5 },
      lpu: { overall: 4.4, count: 109, foodQuality: 4.5, portionSize: 4.5, valueForMoney: 4.3, consistency: 4.3, punctuality: 4.2 },
      ucal: { overall: 4.3, count: 72, foodQuality: 4.4, portionSize: 4.3, valueForMoney: 4.2, consistency: 4.2, punctuality: 4.1 }
    },
    menu: [
      {
        id: 'pz-chole',
        name: 'Chole Rice',
        description: 'Spiced Amritsari chickpea masala served with steamed basmati rice, onion rings and tangy pickle.',
        price: 109,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'pz-kulcha',
        name: 'Chole & Mini Kulcha Combo',
        description: 'Two soft buttered mini kulchas paired with slow-simmered pindi chole and mint raita.',
        price: 129,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'pz-paneer-bowl',
        name: 'Shahi Paneer Rice Bowl',
        description: 'Mildly sweet tomato-cashew paneer gravy over aromatic pulao with salad.',
        price: 139,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'pz-butter-chicken',
        name: 'Butter Chicken & Rice Box',
        description: 'Smoky boneless chicken simmered in makhani gravy with jeera rice and pickled shallots.',
        price: 159,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-pz-1',
        author: 'Rohan M. (Demo)',
        hostel: 'NC4 Hostel · Sample',
        rating: 4.8,
        dateLabel: 'Yesterday',
        dish: 'Chole Rice',
        comment: 'Almost always hits batch confirmation quickly at lunch. Chole masala tastes freshly tempered.'
      },
      {
        id: 'rev-pz-2',
        author: 'Ishita P. (Demo)',
        hostel: 'Block B · Sample',
        rating: 4.5,
        dateLabel: '4 days ago',
        dish: 'Shahi Paneer Rice Bowl',
        comment: 'Good paneer cube count for the price. Delivery timing is much cleaner than peak-hour solo orders.'
      }
    ]
  },
  {
    id: 'south-bowl',
    name: 'South Bowl',
    cuisine: 'South Indian',
    priceRange: '₹79 – ₹129',
    startingPrice: 99,
    prepTimeMins: 24,
    distanceKm: 1.5,
    image: '/images/south-bowl.jpg',
    fallbackAccent: '#8C6239',
    vegFriendly: true,
    tags: ['Fast prep', 'Pure veg'],
    shortDescription: 'Light, crisp dosas, idlis and comforting sambar rice bowls built for quick turnaround batches.',
    availableCampuses: ['cu', 'pu', 'lpu'],
    availableWindows: ['lunch', 'evening', 'dinner'],
    campusRatings: {
      cu: { overall: 4.5, count: 168, foodQuality: 4.6, portionSize: 4.3, valueForMoney: 4.7, consistency: 4.6, punctuality: 4.5 },
      pu: { overall: 4.6, count: 112, foodQuality: 4.7, portionSize: 4.4, valueForMoney: 4.6, consistency: 4.5, punctuality: 4.6 },
      lpu: { overall: 4.4, count: 88, foodQuality: 4.5, portionSize: 4.3, valueForMoney: 4.5, consistency: 4.4, punctuality: 4.3 },
      ucal: { overall: 4.5, count: 94, foodQuality: 4.6, portionSize: 4.4, valueForMoney: 4.6, consistency: 4.5, punctuality: 4.4 }
    },
    menu: [
      {
        id: 'sb-dosa',
        name: 'Masala Dosa',
        description: 'Golden crisp fermented crepe filled with spiced potato masala, packed with hot sambar and coconut chutney.',
        price: 99,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'sb-idli',
        name: 'Idli Sambar (3 pcs)',
        description: 'Steamed fluffy rice cakes with piping hot lentil-vegetable sambar and two chutneys.',
        price: 79,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'sb-curd-rice',
        name: 'Tempered Curd Rice Bowl',
        description: 'Cooling yogurt rice tempered with mustard seeds, curry leaves, green chili and pomegranate.',
        price: 89,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'sb-sambar-rice',
        name: 'Bisi Bele Sambar Rice',
        description: 'Wholesome Karnataka-style lentil and vegetable rice bowl with crisp boondi topping.',
        price: 119,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-sb-1',
        author: 'Karthik V. (Demo)',
        hostel: 'South Block · Sample',
        rating: 4.6,
        dateLabel: '3 days ago',
        dish: 'Masala Dosa',
        comment: 'Packing keeps the chutney separate and cold. Still crisp enough when picked up at the hostel gate.'
      },
      {
        id: 'rev-sb-2',
        author: 'Ananya S. (Demo)',
        hostel: 'Block A · Sample',
        rating: 4.5,
        dateLabel: '1 week ago',
        dish: 'Bisi Bele Sambar Rice',
        comment: 'Easy on the stomach before afternoon exams and consistently on time once confirmed.'
      }
    ]
  },
  {
    id: 'wrap-station',
    name: 'Wrap Station',
    cuisine: 'Wraps & Rolls',
    priceRange: '₹99 – ₹149',
    startingPrice: 119,
    prepTimeMins: 22,
    distanceKm: 1.4,
    image: '/images/wrap-station.jpg',
    fallbackAccent: '#A64B2A',
    vegFriendly: false,
    tags: ['Eat on the go', 'Evening hit'],
    shortDescription: 'Flaky paratha rolls stuffed with grilled paneer, chicken tikka and crisp veggies for busy days.',
    availableCampuses: ['cu', 'pu', 'lpu'],
    availableWindows: ['lunch', 'evening', 'dinner'],
    campusRatings: {
      cu: { overall: 4.4, count: 121, foodQuality: 4.5, portionSize: 4.2, valueForMoney: 4.3, consistency: 4.4, punctuality: 4.5 },
      pu: { overall: 4.5, count: 87, foodQuality: 4.6, portionSize: 4.3, valueForMoney: 4.4, consistency: 4.5, punctuality: 4.4 },
      lpu: { overall: 4.6, count: 152, foodQuality: 4.7, portionSize: 4.5, valueForMoney: 4.5, consistency: 4.5, punctuality: 4.6 },
      ucal: { overall: 4.5, count: 103, foodQuality: 4.6, portionSize: 4.4, valueForMoney: 4.4, consistency: 4.4, punctuality: 4.3 }
    },
    menu: [
      {
        id: 'ws-paneer',
        name: 'Paneer Wrap',
        description: 'Smoky tandoori paneer cubes, crisp onions, shredded lettuce and mint mayo in a flaky wheat paratha.',
        price: 119,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'ws-aloo',
        name: 'Masala Aloo Crisp Wrap',
        description: 'Spiced potato tikki strips with tangy tamarind-mint chutney and crunchy slaw.',
        price: 99,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'ws-chicken',
        name: 'Chicken Tikka Roll',
        description: 'Char-grilled chicken strips folded with eggless garlic dip, pickled onions and chaat masala.',
        price: 149,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'ws-egg',
        name: 'Double Egg Kati Roll',
        description: 'Two seasoned eggs cooked onto a golden paratha with green chili, onion and zesty lime.',
        price: 109,
        isVeg: false,
        bestseller: false,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-ws-1',
        author: 'Kabir T. (Demo)',
        hostel: 'NC1 Hostel · Sample',
        rating: 4.5,
        dateLabel: '2 days ago',
        dish: 'Paneer Wrap',
        comment: 'Best option when you only have 15 minutes between labs. Zero mess to eat at the bench.'
      },
      {
        id: 'rev-ws-2',
        author: 'Megha D. (Demo)',
        hostel: 'GH Gate · Sample',
        rating: 4.3,
        dateLabel: '6 days ago',
        dish: 'Chicken Tikka Roll',
        comment: 'Good spice balance. Would love an extra-large protein add-on option in future menus.'
      }
    ]
  },
  {
    id: 'meal-box',
    name: 'The Meal Box',
    cuisine: 'Thalis & Combos',
    priceRange: '₹119 – ₹169',
    startingPrice: 129,
    prepTimeMins: 30,
    distanceKm: 2.3,
    image: '/images/meal-box.jpg',
    fallbackAccent: '#9A6324',
    vegFriendly: true,
    tags: ['Complete thali', 'Mess alternative'],
    shortDescription: 'Compartment-packed daily thalis with rotis, dal, seasonal sabzi, rice and raita.',
    availableCampuses: ['cu', 'pu', 'lpu'],
    availableWindows: ['lunch', 'dinner'],
    campusRatings: {
      cu: { overall: 4.6, count: 156, foodQuality: 4.7, portionSize: 4.8, valueForMoney: 4.6, consistency: 4.5, punctuality: 4.3 },
      pu: { overall: 4.5, count: 104, foodQuality: 4.6, portionSize: 4.7, valueForMoney: 4.5, consistency: 4.4, punctuality: 4.3 },
      lpu: { overall: 4.4, count: 92, foodQuality: 4.5, portionSize: 4.6, valueForMoney: 4.4, consistency: 4.3, punctuality: 4.1 },
      ucal: { overall: 4.4, count: 78, foodQuality: 4.5, portionSize: 4.6, valueForMoney: 4.5, consistency: 4.3, punctuality: 4.2 }
    },
    menu: [
      {
        id: 'mb-veg-thali',
        name: 'Veg Thali',
        description: 'Yellow dal tadka, paneer bhurji, jeera rice, 2 soft phulka rotis, cucumber raita and a mini gulab jamun.',
        price: 129,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'mb-mini-thali',
        name: 'Everyday Mini Thali',
        description: 'Dal fry, seasonal mix veg, steamed rice and 2 whole-wheat rotis with lemon pickle.',
        price: 119,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'mb-deluxe-chicken',
        name: 'Chicken Curry Thali',
        description: 'Homestyle chicken curry, dal tadka, jeera rice, 2 rotis, raita and fresh salad.',
        price: 169,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-mb-1',
        author: 'Neha G. (Demo)',
        hostel: 'Girls Residence · Sample',
        rating: 4.7,
        dateLabel: 'Yesterday',
        dish: 'Veg Thali',
        comment: 'Closest thing to home food during exam week. Compartments stay neat without leaking.'
      },
      {
        id: 'rev-mb-2',
        author: 'Aditya B. (Demo)',
        hostel: 'NC3 Hostel · Sample',
        rating: 4.5,
        dateLabel: '4 days ago',
        dish: 'Everyday Mini Thali',
        comment: 'Fair price when you want rotis plus rice instead of just a single bowl.'
      }
    ]
  },
  {
    id: 'chai-crumbs',
    name: 'Chai & Crumbs',
    cuisine: 'Sandwiches & Chai',
    priceRange: '₹69 – ₹129',
    startingPrice: 79,
    prepTimeMins: 18,
    distanceKm: 1.1,
    image: '/images/chai-snacks.jpg',
    fallbackAccent: '#7F5539',
    vegFriendly: true,
    tags: ['Snack loop', 'Light meals'],
    shortDescription: 'Crisp grilled sandwiches, bun maska and insulated flasks of masala chai for evening study loops.',
    availableCampuses: ['cu', 'pu', 'lpu'],
    availableWindows: ['evening', 'lunch', 'dinner'],
    campusRatings: {
      cu: { overall: 4.4, count: 98, foodQuality: 4.5, portionSize: 4.2, valueForMoney: 4.6, consistency: 4.4, punctuality: 4.6 },
      pu: { overall: 4.5, count: 81, foodQuality: 4.6, portionSize: 4.3, valueForMoney: 4.6, consistency: 4.5, punctuality: 4.5 },
      lpu: { overall: 4.3, count: 74, foodQuality: 4.4, portionSize: 4.2, valueForMoney: 4.4, consistency: 4.3, punctuality: 4.4 },
      ucal: { overall: 4.6, count: 112, foodQuality: 4.7, portionSize: 4.4, valueForMoney: 4.7, consistency: 4.6, punctuality: 4.6 }
    },
    menu: [
      {
        id: 'cc-sandwich-combo',
        name: 'Sandwich Combo',
        description: 'Grilled Bombay masala vegetable club sandwich with mint chutney and a single-cup masala chai.',
        price: 79,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'cc-cheese-toast',
        name: 'Chili Cheese Melt & Chai',
        description: 'Toasted sourdough slices with cheddar-green chili melt paired with ginger cardamom chai.',
        price: 99,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'cc-bun-maska',
        name: 'Bun Maska Duo & Chai',
        description: 'Warm toasted sweet bun layered with salted butter and a cup of strong cutting chai.',
        price: 69,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-cc-1',
        author: 'Priya N. (Demo)',
        hostel: 'Library Lawn · Sample',
        rating: 4.6,
        dateLabel: 'Yesterday',
        dish: 'Sandwich Combo',
        comment: 'The 5 PM evening loop is awesome before group project meetings. Tea stays properly hot.'
      },
      {
        id: 'rev-cc-2',
        author: 'Siddharth J. (Demo)',
        hostel: 'NC2 Hostel · Sample',
        rating: 4.3,
        dateLabel: '5 days ago',
        dish: 'Bun Maska Duo & Chai',
        comment: 'Light, predictable snack pricing without feeling forced to add extra items to reach minimums.'
      }
    ]
  },
  // ── University of Calcutta — Distinct Kolkata Campus Ecosystem (Demo Data) ──
  {
    id: 'kolkata-kitchen',
    name: 'Kolkata Kitchen',
    cuisine: 'Bengali Meals & Rice Combos',
    priceRange: '₹79 – ₹115',
    startingPrice: 99,
    prepTimeMins: 26,
    distanceKm: 1.3,
    image: '/images/kolkata-kitchen.jpg',
    fallbackAccent: '#9B5A2E',
    vegFriendly: false,
    tags: ['Bengali homestyle', 'College Street pick'],
    shortDescription: 'Everyday Bengali rice plates, aloo posto, moong dal and homestyle egg curry cooked fresh for lecture breaks.',
    availableCampuses: ['ucal'],
    availableWindows: ['lunch', 'dinner'],
    campusRatings: {
      ucal: { overall: 4.6, count: 164, foodQuality: 4.7, portionSize: 4.6, valueForMoney: 4.8, consistency: 4.5, punctuality: 4.4 }
    },
    menu: [
      {
        id: 'kk-veg-thali',
        name: 'Bengali Veg Thali',
        description: 'Steamed rice, bhaja moong dal, seasonal sukto, aloo jhinge posto and crisp begun bhaja with lime.',
        price: 115,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'kk-aloo-posto',
        name: 'Aloo Posto Rice Bowl',
        description: 'Tender potatoes simmered in creamy poppy-seed paste served with fluffy white rice and dal.',
        price: 99,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'kk-dal-rice',
        name: 'Dal Rice Combo',
        description: 'Roasted yellow moong dal tadka paired with steamed rice and spiced potato fry (aloo bhaja).',
        price: 79,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'kk-egg-curry',
        name: 'Egg Curry Rice',
        description: 'Two boiled eggs in classic Bengali dim-er dalna gravy with potato, served over hot steamed rice.',
        price: 105,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-kk-1',
        author: 'Soham B. (Demo)',
        hostel: 'College Street Hostel · Sample',
        rating: 4.8,
        dateLabel: 'Yesterday',
        dish: 'Aloo Posto Rice Bowl',
        comment: 'Genuine hostel-comfort Bengali flavours. Posto consistency is surprisingly good for a batch bowl.'
      },
      {
        id: 'rev-kk-2',
        author: 'Rittika M. (Demo)',
        hostel: 'Rajabazar Science Block · Sample',
        rating: 4.5,
        dateLabel: '4 days ago',
        dish: 'Egg Curry Rice',
        comment: 'Very fair student pricing and steady quantity when the afternoon lecture slot finishes.'
      }
    ]
  },
  {
    id: 'roll-express',
    name: 'Roll Express',
    cuisine: 'Kolkata Kati Rolls',
    priceRange: '₹69 – ₹125',
    startingPrice: 89,
    prepTimeMins: 18,
    distanceKm: 0.9,
    image: '/images/roll-express.jpg',
    fallbackAccent: '#B84A24',
    vegFriendly: false,
    tags: ['Fast prep', 'Street classic'],
    shortDescription: 'Flaky lachha paratha rolls griddled fresh with spiced egg, paneer and juicy Kolkata-style chicken fillings.',
    availableCampuses: ['ucal'],
    availableWindows: ['lunch', 'evening', 'dinner'],
    campusRatings: {
      ucal: { overall: 4.7, count: 212, foodQuality: 4.8, portionSize: 4.5, valueForMoney: 4.7, consistency: 4.6, punctuality: 4.7 }
    },
    menu: [
      {
        id: 're-classic-egg',
        name: 'Classic Egg Roll',
        description: 'Crispy single-egg paratha roll layered with crunchy onions, green chili, kasundi hints and lime.',
        price: 69,
        isVeg: false,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 're-double-egg',
        name: 'Double Egg Roll',
        description: 'Golden flaky paratha seared with two seasoned eggs, pickled shallots, cucumber and chaat masala.',
        price: 89,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 're-paneer',
        name: 'Paneer Roll',
        description: 'Tawa-tossed spiced paneer strips folded with crisp bell peppers, onion salad and tangy sauce.',
        price: 109,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 're-chicken',
        name: 'Chicken Roll',
        description: 'Smoky marinated chicken tikka wrapped in crisp lachha paratha with mint chutney and lime.',
        price: 125,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-re-1',
        author: 'Arkaprava D. (Demo)',
        hostel: 'College Street Gate · Sample',
        rating: 4.8,
        dateLabel: '2 days ago',
        dish: 'Double Egg Roll',
        comment: 'Crisp lachha paratha holds up well in the insulated drop bag. Usually confirms very fast.'
      },
      {
        id: 'rev-re-2',
        author: 'Moumita S. (Demo)',
        hostel: 'Ballygunge Hostel · Sample',
        rating: 4.6,
        dateLabel: '5 days ago',
        dish: 'Paneer Roll',
        comment: 'Ideal quick lunch between lab sessions without getting soggy.'
      }
    ]
  },
  {
    id: 'bengal-bites',
    name: 'Bengal Bites',
    cuisine: 'Bengali Thalis & Fish Meals',
    priceRange: '₹89 – ₹139',
    startingPrice: 129,
    prepTimeMins: 30,
    distanceKm: 1.7,
    image: '/images/bengal-bites.jpg',
    fallbackAccent: '#8F5928',
    vegFriendly: false,
    tags: ['Fish & thalis', 'High demand'],
    shortDescription: 'Traditional Bengali lunch plates featuring macher jhol, cholar dal and weekend-style luchi aloo dum.',
    availableCampuses: ['ucal'],
    availableWindows: ['lunch', 'dinner'],
    campusRatings: {
      ucal: { overall: 4.6, count: 148, foodQuality: 4.7, portionSize: 4.7, valueForMoney: 4.6, consistency: 4.5, punctuality: 4.3 }
    },
    menu: [
      {
        id: 'bb-mini-thali',
        name: 'Mini Bengali Thali',
        description: 'Steamed gobindobhog rice, cholar dal, mixed labra veg, crispy papad and tomato-dates chutney.',
        price: 129,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'bb-fish-rice',
        name: 'Fish Curry Rice',
        description: 'Fresh rohu fish piece in aromatic Bengali macher jhol gravy with potato, served over warm rice.',
        price: 139,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'bb-cholar-dal',
        name: 'Cholar Dal Combo',
        description: 'Slightly sweet Bengal gram dal studded with coconut slivers, paired with two soft rotis and rice.',
        price: 95,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'bb-luchi',
        name: 'Luchi Aloo Dum',
        description: 'Four fluffy golden luchis paired with slow-cooked spiced baby potato aloo dum.',
        price: 89,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-bb-1',
        author: 'Debanjali C. (Demo)',
        hostel: 'Ballygunge Campus · Sample',
        rating: 4.7,
        dateLabel: 'Yesterday',
        dish: 'Fish Curry Rice',
        comment: 'Macher jhol tastes clean and homestyle. Gravy stays neatly sealed separately from the rice.'
      },
      {
        id: 'rev-bb-2',
        author: 'Subhadeep R. (Demo)',
        hostel: 'Main Gate Stop · Sample',
        rating: 4.5,
        dateLabel: '6 days ago',
        dish: 'Luchi Aloo Dum',
        comment: 'Solid comfort option when you miss Sunday breakfast at home.'
      }
    ]
  },
  {
    id: 'biryani-junction',
    name: 'Biryani Junction',
    cuisine: 'Kolkata Biryani',
    priceRange: '₹119 – ₹149',
    startingPrice: 149,
    prepTimeMins: 34,
    distanceKm: 2.0,
    image: '/images/biryani-junction.jpg',
    fallbackAccent: '#A86424',
    vegFriendly: false,
    tags: ['Signature aloo', 'Filling portions'],
    shortDescription: 'Fragrant saffron-tinted Kolkata biryani cooked in sealed handis with the classic spiced golden potato.',
    availableCampuses: ['ucal'],
    availableWindows: ['lunch', 'dinner'],
    campusRatings: {
      ucal: { overall: 4.5, count: 176, foodQuality: 4.6, portionSize: 4.8, valueForMoney: 4.5, consistency: 4.4, punctuality: 4.2 }
    },
    menu: [
      {
        id: 'bj-veg',
        name: 'Veg Biryani',
        description: 'Long-grain basmati rice dum-cooked with saffron, veggies, golden potato half and cooling raita.',
        price: 119,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'bj-chicken',
        name: 'Chicken Biryani',
        description: 'Classic Kolkata-style aromatic rice with tender spiced chicken piece, signature aloo and raita.',
        price: 149,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'bj-egg',
        name: 'Egg Biryani',
        description: 'Lightly spiced fragrant Kolkata biryani served with a roasted egg, soft spiced potato and salad.',
        price: 129,
        isVeg: false,
        bestseller: true,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-bj-1',
        author: 'Sayan G. (Demo)',
        hostel: 'Rajabazar Hostel · Sample',
        rating: 4.6,
        dateLabel: '3 days ago',
        dish: 'Chicken Biryani',
        comment: 'Proper Kolkata aroma without being overly oily, and the aloo is actually cooked right through.'
      },
      {
        id: 'rev-bj-2',
        author: 'Tanushree P. (Demo)',
        hostel: 'College Street · Sample',
        rating: 4.4,
        dateLabel: '1 week ago',
        dish: 'Egg Biryani',
        comment: 'Generous rice portion — easily lasts through a full afternoon studio session.'
      }
    ]
  },
  {
    id: 'chai-crumbs-ucal',
    name: 'Chai & Crumbs',
    cuisine: 'Tea, Snacks & Breakfast',
    priceRange: '₹25 – ₹69',
    startingPrice: 55,
    prepTimeMins: 15,
    distanceKm: 0.7,
    image: '/images/chai-crumbs-kolkata.jpg',
    fallbackAccent: '#7C4D2B',
    vegFriendly: true,
    tags: ['Budget adda', 'Quick tea loop'],
    shortDescription: 'Clay-cup masala chai, crisp samosas, soft bun maska and toasted sandwiches built for College Street study breaks.',
    availableCampuses: ['ucal'],
    availableWindows: ['lunch', 'evening', 'dinner'],
    campusRatings: {
      ucal: { overall: 4.6, count: 194, foodQuality: 4.6, portionSize: 4.3, valueForMoney: 4.9, consistency: 4.6, punctuality: 4.7 }
    },
    menu: [
      {
        id: 'ccu-masala-chai',
        name: 'Masala Chai',
        description: 'Strong ginger-cardamom milk tea packed in a heat-retaining flask cup for your study break.',
        price: 25,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'ccu-samosa-combo',
        name: 'Samosa Combo',
        description: 'Two crispy spiced potato-pea samosas with tamarind-mint chutney and a cup of hot masala chai.',
        price: 55,
        isVeg: true,
        bestseller: true,
        serves: '1 student'
      },
      {
        id: 'ccu-bun-maska',
        name: 'Bun Maska',
        description: 'Soft toasted sweet bun generously layered with fresh salted butter.',
        price: 45,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      },
      {
        id: 'ccu-veg-sandwich',
        name: 'Veg Sandwich',
        description: 'Classic toasted vegetable sandwich with cucumber, tomato, potato slice, cheese hint and green chutney.',
        price: 69,
        isVeg: true,
        bestseller: false,
        serves: '1 student'
      }
    ],
    sampleReviews: [
      {
        id: 'rev-ccu-1',
        author: 'Rituparna N. (Demo)',
        hostel: 'College Street Library · Sample',
        rating: 4.8,
        dateLabel: 'Yesterday',
        dish: 'Samosa Combo',
        comment: 'Best value snack loop around campus. Samosas stay crunchy even when the evening batch peaks.'
      },
      {
        id: 'rev-ccu-2',
        author: 'Anirban K. (Demo)',
        hostel: 'Rajabazar Gate · Sample',
        rating: 4.5,
        dateLabel: '4 days ago',
        dish: 'Masala Chai',
        comment: 'Simple, pocket-friendly adda pairing between classes.'
      }
    ]
  }
];

export function getRestaurantById(restaurantId) {
  return RESTAURANTS.find((r) => r.id === restaurantId) || RESTAURANTS[0];
}

export function getCampusRating(restaurant, campusId) {
  return (
    restaurant.campusRatings[campusId] ||
    restaurant.campusRatings.cu ||
    Object.values(restaurant.campusRatings)[0]
  );
}

export function getAvailableRestaurantsForWindow(campusId, windowId) {
  return RESTAURANTS.filter((r) => {
    const windowOk = r.availableWindows.includes(windowId);
    const campusOk = !r.availableCampuses || r.availableCampuses.includes(campusId);
    return windowOk && campusOk;
  });
}

