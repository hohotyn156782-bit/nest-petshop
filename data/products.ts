export type Category = {
  slug: string;
  title: string;
  emoji: string;
  count: number;
  hue: string;
  desc: string;
};

export const categories: Category[] = [
  { slug: "dogs", title: "Собаки", emoji: "🐕", count: 1240, hue: "#ff6b35", desc: "Корм, амуниция, лежанки, игрушки" },
  { slug: "cats", title: "Кошки", emoji: "🐈", count: 1080, hue: "#f4a8a8", desc: "Корм, лотки, когтеточки, домики" },
  { slug: "birds", title: "Птицы", emoji: "🦜", count: 320, hue: "#4a5d3a", desc: "Клетки, корма, минералы" },
  { slug: "fish", title: "Рыбы", emoji: "🐠", count: 480, hue: "#5b8aa6", desc: "Аквариумы, фильтры, декор" },
  { slug: "small", title: "Грызуны", emoji: "🐹", count: 260, hue: "#d9c8a9", desc: "Клетки, наполнители, корма" },
  { slug: "reptile", title: "Рептилии", emoji: "🦎", count: 140, hue: "#7b9e6b", desc: "Террариумы, лампы, корма" },
];

export type Product = {
  id: string;
  title: string;
  brand: string;
  price: number;
  oldPrice?: number;
  category: string;
  badge?: string;
  pet: string;
  swatch: string;
  glyph: string;
};

export const products: Product[] = [
  {
    id: "p1",
    title: "Сухой корм Lamb & Rice",
    brand: "Royal Origin",
    price: 4290,
    oldPrice: 4990,
    category: "Корм",
    badge: "Хит",
    pet: "Собаки",
    swatch: "#e8a06b",
    glyph: "🥩",
  },
  {
    id: "p2",
    title: "Когтеточка-башня Loft",
    brand: "Atelier Paws",
    price: 8900,
    category: "Аксессуары",
    badge: "Новинка",
    pet: "Кошки",
    swatch: "#d9c8a9",
    glyph: "🪵",
  },
  {
    id: "p3",
    title: "Лежанка-облако Velvet",
    brand: "Cosy Co.",
    price: 5490,
    oldPrice: 6900,
    category: "Дом",
    badge: "-20%",
    pet: "Собаки/Кошки",
    swatch: "#f4d6c4",
    glyph: "☁️",
  },
  {
    id: "p4",
    title: "Игрушка Tug-Rope",
    brand: "PAWS Lab",
    price: 1290,
    category: "Игрушки",
    pet: "Собаки",
    swatch: "#ff8a5b",
    glyph: "🪢",
  },
  {
    id: "p5",
    title: "Аквариум Nano 30 л",
    brand: "Crystal Clear",
    price: 12400,
    category: "Аквариумистика",
    badge: "Премиум",
    pet: "Рыбы",
    swatch: "#a8c7d6",
    glyph: "🐠",
  },
  {
    id: "p6",
    title: "Влажный корм паштет",
    brand: "Petite Cuisine",
    price: 189,
    category: "Корм",
    pet: "Кошки",
    swatch: "#f4a8a8",
    glyph: "🍽️",
  },
  {
    id: "p7",
    title: "Шлейка Soft Touch",
    brand: "City Walk",
    price: 2490,
    oldPrice: 2990,
    category: "Амуниция",
    badge: "Хит",
    pet: "Собаки",
    swatch: "#7b9e6b",
    glyph: "🦴",
  },
  {
    id: "p8",
    title: "Колесо для шиншиллы 30см",
    brand: "Wheel Pro",
    price: 3290,
    category: "Аксессуары",
    pet: "Грызуны",
    swatch: "#bda07a",
    glyph: "⚙️",
  },
];

export type Service = {
  title: string;
  desc: string;
  price: string;
  duration: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: "Груминг-салон",
    desc: "Стрижка, мытьё, уход за когтями. Работаем с любыми породами и характерами.",
    price: "от 2 500 ₽",
    duration: "1–2 ч",
    icon: "scissors",
  },
  {
    title: "Доставка день в день",
    desc: "Привезём заказ за 2 часа по Москве и Санкт-Петербургу. Утром — уже дома.",
    price: "от 0 ₽",
    duration: "2 ч",
    icon: "truck",
  },
  {
    title: "Ветконсультация",
    desc: "Видеосвязь с ветврачом. Подбор корма, разбор поведения, экстренные вопросы.",
    price: "от 990 ₽",
    duration: "30 мин",
    icon: "stethoscope",
  },
  {
    title: "Зоо-отель",
    desc: "Передержка с прогулками, играми и видеоотчётом каждые 4 часа.",
    price: "от 1 500 ₽/сут",
    duration: "сутки",
    icon: "home",
  },
];

export type Review = {
  name: string;
  pet: string;
  text: string;
  rating: number;
  petPhoto: string; // emoji as fallback
};

export const reviews: Review[] = [
  {
    name: "Анна и Биззи",
    pet: "корги, 3 года",
    text: "Доставка и правда за 2 часа — корм закончился утром, к обеду уже миска полная. Биззи довольна, я тоже.",
    rating: 5,
    petPhoto: "🐕",
  },
  {
    name: "Михаил и Чарли",
    pet: "мейн-кун, 5 лет",
    text: "Когтеточка из дуба — серьёзная мебель. Чарли впервые перестал драть диван. Браво.",
    rating: 5,
    petPhoto: "🐈",
  },
  {
    name: "Дарья и Луна",
    pet: "хаски, 2 года",
    text: "Грумер нашёл подход за 10 минут. Луна обычно никому не даётся. Возвращаемся каждый месяц.",
    rating: 5,
    petPhoto: "🐺",
  },
  {
    name: "Олег и Ной",
    pet: "красноухая черепаха",
    text: "Помогли собрать террариум с нуля, в чате отвечают круглосуточно. Ной счастлив, я спокоен.",
    rating: 5,
    petPhoto: "🐢",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Как быстро вы доставляете?",
    a: "По Москве и Санкт-Петербургу — день в день, обычно в течение 2 часов. По остальным городам России — 1–3 дня курьером или СДЭК.",
  },
  {
    q: "Можно ли оплатить картой при получении?",
    a: "Да. Принимаем все карты, СБП, наличные и Apple/Google Pay у курьера.",
  },
  {
    q: "Если корм не подойдёт питомцу?",
    a: "Вернём деньги или поменяем на другой бренд в течение 14 дней — даже если упаковка вскрыта. Это «гарантия миски».",
  },
  {
    q: "Работаете ли с приютами?",
    a: "Да. 1% с каждой покупки идёт в фонд помощи бездомным. Ежемесячно публикуем отчёты в Telegram-канале.",
  },
  {
    q: "Есть ли своя ветаптека?",
    a: "Да, безрецептурные препараты есть в наличии. Рецептурные — после консультации врача в нашей клинике.",
  },
];
