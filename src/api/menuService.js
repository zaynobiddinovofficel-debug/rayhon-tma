export const CATEGORIES = [
  { id: 'all', icon: '🍽️' },
  { id: 'rice', icon: '🍚' },
  { id: 'grill', icon: '🔥' },
  { id: 'dough', icon: '🥟' },
  { id: 'soup', icon: '🍜' },
  { id: 'drinks', icon: '🫖' },
];

export const MENU_ITEMS = [
  {
    id: 1,
    nameKey: 'osh',
    name: { uz: 'Osh (Palov)', ru: 'Плов', en: 'Osh (Pilaf)' },
    price: 35000,
    description: {
      uz: "Fergʻona usulida tayyorlangan klassik oʻzbek palovi. Mol go'shti, sabzi va guruchdan.",
      ru: 'Классический узбекский плов по-Ферганский. Из говядины, моркови и риса.',
      en: 'Classic Uzbek pilaf Fergana style. Made with beef, carrots and rice.',
    },
    weight: 400,
    prepTime: 15,
    isStock: true,
    isPopular: true,
    category: 'rice',
    image: 'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=400&q=80',
  },
  {
    id: 2,
    name: { uz: 'Choyxona palovi', ru: 'Чайхона плов', en: 'Chaikhana Pilaf' },
    price: 40000,
    description: {
      uz: "Choyxona uslubida tayyorlangan maxsus palov. Qo'y go'shti bilan.",
      ru: 'Специальный плов по-чайхански. С бараниной.',
      en: 'Special chaikhana-style pilaf. With lamb meat.',
    },
    weight: 500,
    prepTime: 20,
    isStock: true,
    isPopular: true,
    category: 'rice',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80',
  },
  {
    id: 3,
    name: { uz: 'Shashlik', ru: 'Шашлык', en: 'Shashlik' },
    price: 45000,
    description: {
      uz: "Tandirda pishirilgan qo'y go'shtidan shashlik. Sabzavotlar bilan.",
      ru: 'Шашлык из баранины, приготовленный на мангале. С овощами.',
      en: 'Lamb shashlik cooked on charcoal grill. Served with vegetables.',
    },
    weight: 300,
    prepTime: 25,
    isStock: true,
    isPopular: true,
    category: 'grill',
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80',
  },
  {
    id: 4,
    name: { uz: 'Manti', ru: 'Манты', en: 'Manti' },
    price: 28000,
    description: {
      uz: "Qo'l bilan yopilgan go'shtli manti. Qaymoq sousi bilan.",
      ru: 'Манты ручной лепки с мясом. Со сметаной.',
      en: 'Handmade steamed dumplings with meat filling. With sour cream.',
    },
    weight: 350,
    prepTime: 30,
    isStock: true,
    isPopular: false,
    category: 'dough',
    image: 'https://images.unsplash.com/photo-1647093403080-4d75e36a7dda?w=400&q=80',
  },
  {
    id: 5,
    name: { uz: 'Somsa', ru: 'Самса', en: 'Samsa' },
    price: 8000,
    description: {
      uz: "Tandirda pishirilgan go'shtli somsa. Qo'y go'shti va piyoz bilan.",
      ru: 'Самса с мясом из тандыра. С бараниной и луком.',
      en: 'Tandoor-baked meat pastry. With lamb and onion.',
    },
    weight: 150,
    prepTime: 10,
    isStock: false,
    isPopular: true,
    category: 'dough',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  },
  {
    id: 6,
    name: { uz: 'Norin', ru: 'Нарын', en: 'Norin' },
    price: 32000,
    description: {
      uz: "Qo'l bilan yoqilgan qiyma go'shtli norin. Milliy taom.",
      ru: 'Нарын с рубленым мясом. Национальное блюдо.',
      en: 'Hand-rolled noodles with minced meat. Traditional dish.',
    },
    weight: 380,
    prepTime: 35,
    isStock: true,
    isPopular: false,
    category: 'dough',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=400&q=80',
  },
  {
    id: 7,
    name: { uz: "Lag'mon", ru: 'Лагман', en: "Lag'mon" },
    price: 30000,
    description: {
      uz: "Uyda tayyorlangan qo'lda cho'zilgan xamir bilan lag'mon sho'rvasi.",
      ru: 'Лагман с домашней тянутой лапшой.',
      en: 'Noodle soup with hand-pulled pasta.',
    },
    weight: 450,
    prepTime: 20,
    isStock: true,
    isPopular: false,
    category: 'soup',
    image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80',
  },
  {
    id: 8,
    name: { uz: "Ko'k choy", ru: 'Зелёный чай', en: 'Green Tea' },
    price: 5000,
    description: {
      uz: "Samarqanddan keltirilgan organik ko'k choy.",
      ru: 'Органический зелёный чай из Самарканда.',
      en: 'Organic green tea from Samarkand.',
    },
    weight: 250,
    prepTime: 5,
    isStock: true,
    isPopular: false,
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
  },
];

export const getMenuItems = (category = 'all', search = '') => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let items = MENU_ITEMS;
      if (category !== 'all') items = items.filter((i) => i.category === category);
      if (search) {
        const q = search.toLowerCase();
        items = items.filter((i) =>
          Object.values(i.name).some((n) => n.toLowerCase().includes(q))
        );
      }
      resolve(items);
    }, 200);
  });
};

export const submitOrder = (cartItems) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        orderNumber: Math.floor(Math.random() * 900) + 100,
        estimatedTime: 20,
      });
    }, 1000);
  });
};

export const submitFeedback = (data) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true }), 800);
  });
};
