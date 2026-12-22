export const MENU_CATEGORIES = [
  'All',
  'Chicken Mandi',
  'Beef Mandi',
  'Mutton Mandi',
  'Alfaham',
  'Grilled Chicken',
  'Starters & Beverages',
];

export const MENU_ITEMS = [
  // Chicken Mandi
  {
    id: 'chicken-mandi-classic',
    name: 'Classic Chicken Mandi',
    category: 'Chicken Mandi',
    price: 340,
    portion: 'Quarter / Half Bird',
    spiceLevel: 'Mild & Aromatic',
    badge: 'House Favorite',
    description:
      'Slow-smoked quarter chicken marinated in Yemeni hawaij spices, served over saffron-infused long-grain basmati rice with roasted cashews, raisins, and fresh tomato dakos.',
    image: '/images/chicken-mandi.jpg',
  },
  {
    id: 'chicken-mandi-madfoon',
    name: 'Royal Madfoon Chicken Mandi',
    category: 'Chicken Mandi',
    price: 420,
    portion: 'Half Bird',
    spiceLevel: 'Medium',
    badge: 'Chef Special',
    description:
      'Foil-sealed underground tandoor chicken steamed in its own juices with cardamom, bay leaves, and caramelized shallots over two-tone fragrant mandi rice.',
    image: '/images/chicken-mandi.jpg',
  },
  {
    id: 'chicken-mandi-family',
    name: 'Al Noor Chicken Mandi Platter',
    category: 'Chicken Mandi',
    price: 1180,
    portion: 'Full Bird (Serves 4)',
    spiceLevel: 'Mild & Aromatic',
    badge: 'Family Feast',
    description:
      'Generous sharing platter featuring a whole slow-smoked Arabian chicken, abundant saffron basmati rice, toasted almonds, garlic toum, and spiced tomato chutney.',
    image: '/images/hero-mandi.jpg',
  },

  // Beef Mandi
  {
    id: 'beef-mandi-signature',
    name: 'Hadhrami Beef Mandi',
    category: 'Beef Mandi',
    price: 460,
    portion: 'Single Platter',
    spiceLevel: 'Medium',
    badge: 'Signature',
    description:
      'Tender, slow-braised beef cuts infused with smoked cloves, black lime, and cumin, nestled on smoky saffron basmati rice with crispy fried onions and pine nuts.',
    image: '/images/beef-mandi.jpg',
  },
  {
    id: 'beef-mandi-rib',
    name: 'Smoked Beef Rib Mandi',
    category: 'Beef Mandi',
    price: 620,
    portion: 'Chef Cut',
    spiceLevel: 'Medium',
    badge: 'Limited Daily',
    description:
      'Fall-apart slow-roasted beef short rib glazed with Arabic date-pepper reduction, paired with aromatic mandi rice and warm spiced bone broth.',
    image: '/images/beef-mandi.jpg',
  },

  // Mutton Mandi
  {
    id: 'mutton-mandi-shank',
    name: 'Royal Lamb Shank Mandi',
    category: 'Mutton Mandi',
    price: 590,
    portion: 'Single Shank',
    spiceLevel: 'Mild & Rich',
    badge: 'Bestseller',
    description:
      'Whole lamb shank slow-cooked in a traditional underground hafra pit until melt-in-the-mouth tender, served over saffron basmati rice, almonds, and golden raisins.',
    image: '/images/mutton-mandi.jpg',
  },
  {
    id: 'mutton-mandi-haneeth',
    name: 'Yemeni Mutton Haneeth',
    category: 'Mutton Mandi',
    price: 540,
    portion: 'Single Platter',
    spiceLevel: 'Medium',
    badge: 'Traditional',
    description:
      'Succulent bone-in mutton shoulder roasted with wild mountain herbs and turmeric, served with smoky basmati rice, charred chilies, and tangy dakos salsa.',
    image: '/images/mutton-mandi.jpg',
  },

  // Alfaham
  {
    id: 'alfaham-classic',
    name: 'Charcoal Arabian Alfaham',
    category: 'Alfaham',
    price: 360,
    portion: 'Half Bird',
    spiceLevel: 'Smoky & Tangy',
    badge: 'Charcoal Pit',
    description:
      'Overnight-marinated chicken flame-grilled over live wood charcoal, served with warm kubz flatbread, whipped garlic toum, pickled turnips, and blistered tomatoes.',
    image: '/images/alfaham.jpg',
  },
  {
    id: 'alfaham-peri-peri',
    name: 'Kanthari Pepper Alfaham',
    category: 'Alfaham',
    price: 390,
    portion: 'Half Bird',
    spiceLevel: 'Fiery',
    badge: 'Spicy Pick',
    description:
      'Smoky charcoal-grilled Alfaham basted with crushed bird’s-eye chili, roasted garlic, and lemon butter, paired with mandi rice or warm pita.',
    image: '/images/alfaham.jpg',
  },

  // Grilled Chicken
  {
    id: 'grilled-chicken-shish',
    name: 'Za’atar & Herb Grilled Chicken',
    category: 'Grilled Chicken',
    price: 350,
    portion: 'Half Platter',
    spiceLevel: 'Mild & Herby',
    badge: null,
    description:
      'Juicy chicken marinated in wild Lebanese za’atar, sumac, olive oil, and yogurt, flame-seared and served with saffron rice, charred peppers, and mint labneh.',
    image: '/images/grilled-chicken.jpg',
  },
  {
    id: 'grilled-chicken-shawai',
    name: 'Rotisserie Arabic Shawai',
    category: 'Grilled Chicken',
    price: 370,
    portion: 'Half Bird',
    spiceLevel: 'Medium',
    badge: 'Crispy Skin',
    description:
      'Slow-turned Arabian rotisserie chicken basted in pomegranate molasses and roasted cumin, served with crispy kubz and velvety garlic dip.',
    image: '/images/grilled-chicken.jpg',
  },

  // Starters & Beverages
  {
    id: 'starter-mezze-platter',
    name: 'Classic Hummus & Falafel',
    category: 'Starters & Beverages',
    price: 240,
    portion: 'Sharing Bowl',
    spiceLevel: 'Mild',
    badge: 'Vegetarian',
    description:
      'Velvety chickpea hummus finished with cold-pressed olive oil and sumac, served alongside four crisp herb falafel patties and warm stone-baked pita.',
    image: '/images/starters-beverages.jpg',
  },
  {
    id: 'starter-kunafa',
    name: 'Warm Pistachio Kunafa',
    category: 'Starters & Beverages',
    price: 260,
    portion: 'Single Skillet',
    spiceLevel: 'Sweet',
    badge: 'Dessert',
    description:
      'Golden spun kataifi pastry layered with stretchy sweet akkawi cheese, soaked in orange-blossom syrup and crowned with crushed roasted pistachios.',
    image: '/images/starters-beverages.jpg',
  },
  {
    id: 'bev-mint-lemonade',
    name: 'Mint & Lime Limonana',
    category: 'Starters & Beverages',
    price: 130,
    portion: '350 ml',
    spiceLevel: 'Refreshing',
    badge: 'Chilled',
    description:
      'Crushed garden mint blended with freshly pressed lime juice, ice, and a hint of cane syrup—the quintessential palate cleanser for smoky mandi.',
    image: '/images/starters-beverages.jpg',
  },
  {
    id: 'bev-arabic-kahwa',
    name: 'Cardamom Arabic Kahwa',
    category: 'Starters & Beverages',
    price: 110,
    portion: 'Traditional Cup',
    spiceLevel: 'Aromatic',
    badge: 'Hot',
    description:
      'Lightly roasted golden Arabic coffee brewed with crushed green cardamom pods and saffron strands, served alongside two Medjool dates.',
    image: '/images/starters-beverages.jpg',
  },
];
