// Shared static catalog and setup values for both Nukkad pages.
// Fill in the confirmed WhatsApp number (91 + 10 digits), delivery fee, and minimum order.
window.NUKKAD_SETTINGS = Object.freeze({
  "whatsappNumber": "",
  "deliveryCharge": null,
  "minimumOrder": null
});
window.NUKKAD_PRODUCTS = [
  {
    "id": "item-01",
    "name": {
      "en": "Milk 500 ml",
      "hi": "दूध 500 मि.ली."
    },
    "price": 30,
    "category": "Dairy",
    "emoji": "🥛",
    "inStock": true
  },
  {
    "id": "item-02",
    "name": {
      "en": "Milk 1 L",
      "hi": "दूध 1 लीटर"
    },
    "price": 60,
    "category": "Dairy",
    "emoji": "🥛",
    "inStock": true
  },
  {
    "id": "item-03",
    "name": {
      "en": "Paneer 200 g",
      "hi": "पनीर 200 ग्राम"
    },
    "price": 90,
    "category": "Dairy",
    "emoji": "🧀",
    "inStock": true
  },
  {
    "id": "item-04",
    "name": {
      "en": "Curd 400 g",
      "hi": "दही 400 ग्राम"
    },
    "price": 40,
    "category": "Dairy",
    "emoji": "🥣",
    "inStock": true
  },
  {
    "id": "item-05",
    "name": {
      "en": "Butter 100 g",
      "hi": "मक्खन 100 ग्राम"
    },
    "price": 62,
    "category": "Dairy",
    "emoji": "🧈",
    "inStock": true
  },
  {
    "id": "item-06",
    "name": {
      "en": "Ghee 500 ml",
      "hi": "घी 500 मि.ली."
    },
    "price": 340,
    "category": "Dairy",
    "emoji": "🫙",
    "inStock": true
  },
  {
    "id": "item-07",
    "name": {
      "en": "Cheese slices",
      "hi": "चीज़ स्लाइस"
    },
    "price": 140,
    "category": "Dairy",
    "emoji": "🧈",
    "inStock": true
  },
  {
    "id": "item-08",
    "name": {
      "en": "Eggs 6 pcs",
      "hi": "अंडे 6 नग"
    },
    "price": 48,
    "category": "Dairy",
    "emoji": "🥚",
    "inStock": true
  },
  {
    "id": "item-09",
    "name": {
      "en": "Ice cream tub",
      "hi": "आइसक्रीम टब"
    },
    "price": 150,
    "category": "Dairy",
    "emoji": "🍦",
    "inStock": true
  },
  {
    "id": "item-10",
    "name": {
      "en": "Atta 5 kg",
      "hi": "आटा 5 किलो"
    },
    "price": 250,
    "category": "Grocery",
    "emoji": "🌾",
    "inStock": true
  },
  {
    "id": "item-11",
    "name": {
      "en": "Maida 1 kg",
      "hi": "मैदा 1 किलो"
    },
    "price": 50,
    "category": "Grocery",
    "emoji": "🌾",
    "inStock": true
  },
  {
    "id": "item-12",
    "name": {
      "en": "Besan 500 g",
      "hi": "बेसन 500 ग्राम"
    },
    "price": 60,
    "category": "Grocery",
    "emoji": "🌾",
    "inStock": true
  },
  {
    "id": "item-13",
    "name": {
      "en": "Sooji 500 g",
      "hi": "सूजी 500 ग्राम"
    },
    "price": 35,
    "category": "Grocery",
    "emoji": "🌾",
    "inStock": true
  },
  {
    "id": "item-14",
    "name": {
      "en": "Basmati rice 1 kg",
      "hi": "बासमती चावल 1 किलो"
    },
    "price": 120,
    "category": "Grocery",
    "emoji": "🍚",
    "inStock": true
  },
  {
    "id": "item-15",
    "name": {
      "en": "Rice 1 kg",
      "hi": "चावल 1 किलो"
    },
    "price": 70,
    "category": "Grocery",
    "emoji": "🍚",
    "inStock": true
  },
  {
    "id": "item-16",
    "name": {
      "en": "Poha 500 g",
      "hi": "पोहा 500 ग्राम"
    },
    "price": 40,
    "category": "Grocery",
    "emoji": "🍚",
    "inStock": true
  },
  {
    "id": "item-17",
    "name": {
      "en": "Toor dal 1 kg",
      "hi": "अरहर दाल 1 किलो"
    },
    "price": 160,
    "category": "Grocery",
    "emoji": "🫘",
    "inStock": true
  },
  {
    "id": "item-18",
    "name": {
      "en": "Moong dal 1 kg",
      "hi": "मूंग दाल 1 किलो"
    },
    "price": 130,
    "category": "Grocery",
    "emoji": "🫘",
    "inStock": true
  },
  {
    "id": "item-19",
    "name": {
      "en": "Chana dal 1 kg",
      "hi": "चना दाल 1 किलो"
    },
    "price": 100,
    "category": "Grocery",
    "emoji": "🫘",
    "inStock": true
  },
  {
    "id": "item-20",
    "name": {
      "en": "Rajma 500 g",
      "hi": "राजमा 500 ग्राम"
    },
    "price": 75,
    "category": "Grocery",
    "emoji": "🫘",
    "inStock": true
  },
  {
    "id": "item-21",
    "name": {
      "en": "Kabuli chana 500 g",
      "hi": "काबुली चना 500 ग्राम"
    },
    "price": 70,
    "category": "Grocery",
    "emoji": "🫘",
    "inStock": true
  },
  {
    "id": "item-22",
    "name": {
      "en": "Sugar 1 kg",
      "hi": "चीनी 1 किलो"
    },
    "price": 48,
    "category": "Grocery",
    "emoji": "🍬",
    "inStock": true
  },
  {
    "id": "item-23",
    "name": {
      "en": "Jaggery 500 g",
      "hi": "गुड़ 500 ग्राम"
    },
    "price": 40,
    "category": "Grocery",
    "emoji": "🍯",
    "inStock": true
  },
  {
    "id": "item-24",
    "name": {
      "en": "Salt 1 kg",
      "hi": "नमक 1 किलो"
    },
    "price": 28,
    "category": "Grocery",
    "emoji": "🧂",
    "inStock": true
  },
  {
    "id": "item-25",
    "name": {
      "en": "Cooking oil 1 L",
      "hi": "खाने का तेल 1 लीटर"
    },
    "price": 150,
    "category": "Grocery",
    "emoji": "🛢️",
    "inStock": true
  },
  {
    "id": "item-26",
    "name": {
      "en": "Mustard oil 1 L",
      "hi": "सरसों का तेल 1 लीटर"
    },
    "price": 170,
    "category": "Grocery",
    "emoji": "🛢️",
    "inStock": true
  },
  {
    "id": "item-27",
    "name": {
      "en": "Turmeric 200 g",
      "hi": "हल्दी 200 ग्राम"
    },
    "price": 55,
    "category": "Masala",
    "emoji": "🫚",
    "inStock": true
  },
  {
    "id": "item-28",
    "name": {
      "en": "Red chilli powder 200 g",
      "hi": "लाल मिर्च पाउडर 200 ग्राम"
    },
    "price": 80,
    "category": "Masala",
    "emoji": "🌶️",
    "inStock": true
  },
  {
    "id": "item-29",
    "name": {
      "en": "Coriander powder 200 g",
      "hi": "धनिया पाउडर 200 ग्राम"
    },
    "price": 60,
    "category": "Masala",
    "emoji": "🥬",
    "inStock": true
  },
  {
    "id": "item-30",
    "name": {
      "en": "Cumin 100 g",
      "hi": "जीरा 100 ग्राम"
    },
    "price": 50,
    "category": "Masala",
    "emoji": "🫙",
    "inStock": true
  },
  {
    "id": "item-31",
    "name": {
      "en": "Garam masala 100 g",
      "hi": "गरम मसाला 100 ग्राम"
    },
    "price": 85,
    "category": "Masala",
    "emoji": "🫙",
    "inStock": true
  },
  {
    "id": "item-32",
    "name": {
      "en": "Pickle 400 g",
      "hi": "अचार 400 ग्राम"
    },
    "price": 95,
    "category": "Masala",
    "emoji": "🫙",
    "inStock": true
  },
  {
    "id": "item-33",
    "name": {
      "en": "Honey 250 g",
      "hi": "शहद 250 ग्राम"
    },
    "price": 120,
    "category": "Masala",
    "emoji": "🍯",
    "inStock": true
  },
  {
    "id": "item-34",
    "name": {
      "en": "Potato 1 kg",
      "hi": "आलू 1 किलो"
    },
    "price": 30,
    "category": "Vegetables",
    "emoji": "🥔",
    "inStock": true
  },
  {
    "id": "item-35",
    "name": {
      "en": "Onion 1 kg",
      "hi": "प्याज़ 1 किलो"
    },
    "price": 35,
    "category": "Vegetables",
    "emoji": "🧅",
    "inStock": true
  },
  {
    "id": "item-36",
    "name": {
      "en": "Tomato 1 kg",
      "hi": "टमाटर 1 किलो"
    },
    "price": 40,
    "category": "Vegetables",
    "emoji": "🍅",
    "inStock": true
  },
  {
    "id": "item-37",
    "name": {
      "en": "Garlic 250 g",
      "hi": "लहसुन 250 ग्राम"
    },
    "price": 50,
    "category": "Vegetables",
    "emoji": "🧄",
    "inStock": true
  },
  {
    "id": "item-38",
    "name": {
      "en": "Ginger 250 g",
      "hi": "अदरक 250 ग्राम"
    },
    "price": 30,
    "category": "Vegetables",
    "emoji": "🫚",
    "inStock": true
  },
  {
    "id": "item-39",
    "name": {
      "en": "Green chilli 100 g",
      "hi": "हरी मिर्च 100 ग्राम"
    },
    "price": 15,
    "category": "Vegetables",
    "emoji": "🌶️",
    "inStock": true
  },
  {
    "id": "item-40",
    "name": {
      "en": "Carrot 500 g",
      "hi": "गाजर 500 ग्राम"
    },
    "price": 30,
    "category": "Vegetables",
    "emoji": "🥕",
    "inStock": true
  },
  {
    "id": "item-41",
    "name": {
      "en": "Cucumber 500 g",
      "hi": "खीरा 500 ग्राम"
    },
    "price": 25,
    "category": "Vegetables",
    "emoji": "🥒",
    "inStock": true
  },
  {
    "id": "item-42",
    "name": {
      "en": "Brinjal 500 g",
      "hi": "बैंगन 500 ग्राम"
    },
    "price": 25,
    "category": "Vegetables",
    "emoji": "🍆",
    "inStock": true
  },
  {
    "id": "item-43",
    "name": {
      "en": "Capsicum 500 g",
      "hi": "शिमला मिर्च 500 ग्राम"
    },
    "price": 40,
    "category": "Vegetables",
    "emoji": "🫑",
    "inStock": true
  },
  {
    "id": "item-44",
    "name": {
      "en": "Cauliflower 1 pc",
      "hi": "फूलगोभी 1 नग"
    },
    "price": 35,
    "category": "Vegetables",
    "emoji": "🥦",
    "inStock": true
  },
  {
    "id": "item-45",
    "name": {
      "en": "Spinach 1 bunch",
      "hi": "पालक 1 गुच्छा"
    },
    "price": 20,
    "category": "Vegetables",
    "emoji": "🥬",
    "inStock": true
  },
  {
    "id": "item-46",
    "name": {
      "en": "Peas 500 g",
      "hi": "मटर 500 ग्राम"
    },
    "price": 50,
    "category": "Vegetables",
    "emoji": "🫛",
    "inStock": true
  },
  {
    "id": "item-47",
    "name": {
      "en": "Lemon 4 pcs",
      "hi": "नींबू 4 नग"
    },
    "price": 20,
    "category": "Vegetables",
    "emoji": "🍋",
    "inStock": true
  },
  {
    "id": "item-48",
    "name": {
      "en": "Corn 2 pcs",
      "hi": "मक्का 2 नग"
    },
    "price": 30,
    "category": "Vegetables",
    "emoji": "🌽",
    "inStock": true
  },
  {
    "id": "item-49",
    "name": {
      "en": "Banana 6 pcs",
      "hi": "केला 6 नग"
    },
    "price": 40,
    "category": "Fruits",
    "emoji": "🍌",
    "inStock": true
  },
  {
    "id": "item-50",
    "name": {
      "en": "Apple 1 kg",
      "hi": "सेब 1 किलो"
    },
    "price": 140,
    "category": "Fruits",
    "emoji": "🍎",
    "inStock": true
  },
  {
    "id": "item-51",
    "name": {
      "en": "Orange 1 kg",
      "hi": "संतरा 1 किलो"
    },
    "price": 80,
    "category": "Fruits",
    "emoji": "🍊",
    "inStock": true
  },
  {
    "id": "item-52",
    "name": {
      "en": "Grapes 500 g",
      "hi": "अंगूर 500 ग्राम"
    },
    "price": 60,
    "category": "Fruits",
    "emoji": "🍇",
    "inStock": true
  },
  {
    "id": "item-53",
    "name": {
      "en": "Watermelon 1 pc",
      "hi": "तरबूज 1 नग"
    },
    "price": 70,
    "category": "Fruits",
    "emoji": "🍉",
    "inStock": true
  },
  {
    "id": "item-54",
    "name": {
      "en": "Pineapple 1 pc",
      "hi": "अनानास 1 नग"
    },
    "price": 60,
    "category": "Fruits",
    "emoji": "🍍",
    "inStock": true
  },
  {
    "id": "item-55",
    "name": {
      "en": "Muskmelon 1 pc",
      "hi": "खरबूजा 1 नग"
    },
    "price": 50,
    "category": "Fruits",
    "emoji": "🍈",
    "inStock": true
  },
  {
    "id": "item-56",
    "name": {
      "en": "Coconut 1 pc",
      "hi": "नारियल 1 नग"
    },
    "price": 35,
    "category": "Fruits",
    "emoji": "🥥",
    "inStock": true
  },
  {
    "id": "item-57",
    "name": {
      "en": "Bread",
      "hi": "ब्रेड"
    },
    "price": 45,
    "category": "Snacks",
    "emoji": "🍞",
    "inStock": true
  },
  {
    "id": "item-58",
    "name": {
      "en": "Rusk",
      "hi": "रस्क"
    },
    "price": 40,
    "category": "Snacks",
    "emoji": "🍞",
    "inStock": true
  },
  {
    "id": "item-59",
    "name": {
      "en": "Biscuits",
      "hi": "बिस्कुट"
    },
    "price": 30,
    "category": "Snacks",
    "emoji": "🍪",
    "inStock": true
  },
  {
    "id": "item-60",
    "name": {
      "en": "Chips",
      "hi": "चिप्स"
    },
    "price": 20,
    "category": "Snacks",
    "emoji": "🍟",
    "inStock": true
  },
  {
    "id": "item-61",
    "name": {
      "en": "Namkeen 400 g",
      "hi": "नमकीन 400 ग्राम"
    },
    "price": 95,
    "category": "Snacks",
    "emoji": "🥜",
    "inStock": true
  },
  {
    "id": "item-62",
    "name": {
      "en": "Peanuts 500 g",
      "hi": "मूंगफली 500 ग्राम"
    },
    "price": 80,
    "category": "Snacks",
    "emoji": "🥜",
    "inStock": true
  },
  {
    "id": "item-63",
    "name": {
      "en": "Noodles 4 pack",
      "hi": "नूडल्स 4 पैक"
    },
    "price": 56,
    "category": "Snacks",
    "emoji": "🍜",
    "inStock": true
  },
  {
    "id": "item-64",
    "name": {
      "en": "Chocolate",
      "hi": "चॉकलेट"
    },
    "price": 50,
    "category": "Snacks",
    "emoji": "🍫",
    "inStock": true
  },
  {
    "id": "item-65",
    "name": {
      "en": "Popcorn",
      "hi": "पॉपकॉर्न"
    },
    "price": 30,
    "category": "Snacks",
    "emoji": "🍿",
    "inStock": true
  },
  {
    "id": "item-66",
    "name": {
      "en": "Tea 500 g",
      "hi": "चाय 500 ग्राम"
    },
    "price": 260,
    "category": "Drinks",
    "emoji": "🍵",
    "inStock": true
  },
  {
    "id": "item-67",
    "name": {
      "en": "Coffee 100 g",
      "hi": "कॉफी 100 ग्राम"
    },
    "price": 180,
    "category": "Drinks",
    "emoji": "☕",
    "inStock": true
  },
  {
    "id": "item-68",
    "name": {
      "en": "Cold drink 750 ml",
      "hi": "कोल्ड ड्रिंक 750 मि.ली."
    },
    "price": 40,
    "category": "Drinks",
    "emoji": "🥤",
    "inStock": true
  },
  {
    "id": "item-69",
    "name": {
      "en": "Juice 1 L",
      "hi": "जूस 1 लीटर"
    },
    "price": 110,
    "category": "Drinks",
    "emoji": "🧃",
    "inStock": true
  },
  {
    "id": "item-70",
    "name": {
      "en": "Water 1 L",
      "hi": "पानी 1 लीटर"
    },
    "price": 20,
    "category": "Drinks",
    "emoji": "💧",
    "inStock": true
  },
  {
    "id": "item-71",
    "name": {
      "en": "Detergent 1 kg",
      "hi": "डिटर्जेंट 1 किलो"
    },
    "price": 110,
    "category": "Home care",
    "emoji": "🧺",
    "inStock": true
  },
  {
    "id": "item-72",
    "name": {
      "en": "Dishwash bar",
      "hi": "बर्तन धोने की टिकिया"
    },
    "price": 20,
    "category": "Home care",
    "emoji": "🧽",
    "inStock": true
  },
  {
    "id": "item-73",
    "name": {
      "en": "Floor cleaner 1 L",
      "hi": "फर्श साफ़ करने का लिक्विड 1 लीटर"
    },
    "price": 120,
    "category": "Home care",
    "emoji": "🧴",
    "inStock": true
  },
  {
    "id": "item-74",
    "name": {
      "en": "Toilet cleaner",
      "hi": "टॉयलेट क्लीनर"
    },
    "price": 95,
    "category": "Home care",
    "emoji": "🧴",
    "inStock": true
  },
  {
    "id": "item-75",
    "name": {
      "en": "Tissue roll",
      "hi": "टिश्यू रोल"
    },
    "price": 60,
    "category": "Home care",
    "emoji": "🧻",
    "inStock": true
  },
  {
    "id": "item-76",
    "name": {
      "en": "Broom",
      "hi": "झाड़ू"
    },
    "price": 90,
    "category": "Home care",
    "emoji": "🧹",
    "inStock": true
  },
  {
    "id": "item-77",
    "name": {
      "en": "Candles",
      "hi": "मोमबत्तियाँ"
    },
    "price": 40,
    "category": "Home care",
    "emoji": "🕯️",
    "inStock": true
  },
  {
    "id": "item-78",
    "name": {
      "en": "Bath soap",
      "hi": "नहाने का साबुन"
    },
    "price": 35,
    "category": "Personal care",
    "emoji": "🧼",
    "inStock": true
  },
  {
    "id": "item-79",
    "name": {
      "en": "Shampoo 180 ml",
      "hi": "शैम्पू 180 मि.ली."
    },
    "price": 150,
    "category": "Personal care",
    "emoji": "🧴",
    "inStock": true
  },
  {
    "id": "item-80",
    "name": {
      "en": "Hair oil 200 ml",
      "hi": "बालों का तेल 200 मि.ली."
    },
    "price": 110,
    "category": "Personal care",
    "emoji": "🧴",
    "inStock": true
  },
  {
    "id": "item-81",
    "name": {
      "en": "Toothpaste",
      "hi": "टूथपेस्ट"
    },
    "price": 55,
    "category": "Personal care",
    "emoji": "🪥",
    "inStock": true
  },
  {
    "id": "item-82",
    "name": {
      "en": "Toothbrush",
      "hi": "टूथब्रश"
    },
    "price": 30,
    "category": "Personal care",
    "emoji": "🪥",
    "inStock": true
  },
  {
    "id": "item-83",
    "name": {
      "en": "Razor",
      "hi": "रेज़र"
    },
    "price": 45,
    "category": "Personal care",
    "emoji": "🪒",
    "inStock": true
  }
];
