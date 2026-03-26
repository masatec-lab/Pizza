import { Product, Category } from "@/types/database";

export const categories: Category[] = [
  { id: "1", name: "Пицца", slug: "pizza" },
  { id: "2", name: "Напитки", slug: "drinks" },
  { id: "3", name: "Десерты", slug: "desserts" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Маргарита",
    description: "Томатный соус, моцарелла, свежий базилик",
    price: 490,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "2",
    name: "Пепперони",
    description: "Томатный соус, моцарелла, пепперони",
    price: 590,
    image:
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "3",
    name: "Четыре сыра",
    description: "Моцарелла, пармезан, горгонзола, чеддер",
    price: 650,
    image:
      "https://images.unsplash.com/photo-1573821663912-569905455b1c?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "4",
    name: "Гавайская",
    description: "Томатный соус, моцарелла, ветчина, ананас",
    price: 550,
    image:
      "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "5",
    name: "Мясная",
    description: "Томатный соус, моцарелла, бекон, курица, говядина",
    price: 720,
    image:
      "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "6",
    name: "Грибная",
    description: "Сливочный соус, моцарелла, шампиньоны, трюфельное масло",
    price: 580,
    image:
      "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "7",
    name: "Барбекю",
    description: "Соус BBQ, моцарелла, курица, лук, перец",
    price: 620,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "8",
    name: "Вегетарианская",
    description: "Томатный соус, моцарелла, перец, оливки, томаты",
    price: 520,
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&h=600&fit=crop&q=80",
    category: "pizza",
  },
  {
    id: "9",
    name: "Кола 0.5л",
    description: "Coca-Cola классическая",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600&h=600&fit=crop&q=80",
    category: "drinks",
  },
  {
    id: "10",
    name: "Сок апельсиновый",
    description: "Свежевыжатый апельсиновый сок",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&h=600&fit=crop&q=80",
    category: "drinks",
  },
  {
    id: "11",
    name: "Вода 0.5л",
    description: "Минеральная вода без газа",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600&h=600&fit=crop&q=80",
    category: "drinks",
  },
  {
    id: "12",
    name: "Лимонад",
    description: "Домашний лимонад с мятой",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&h=600&fit=crop&q=80",
    category: "drinks",
  },
  {
    id: "13",
    name: "Тирамису",
    description: "Классический итальянский десерт",
    price: 320,
    image:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=600&fit=crop&q=80",
    category: "desserts",
  },
  {
    id: "14",
    name: "Чизкейк",
    description: "Нью-Йоркский чизкейк с ягодами",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600&h=600&fit=crop&q=80",
    category: "desserts",
  },
  {
    id: "15",
    name: "Панна-котта",
    description: "Сливочная панна-котта с карамелью",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=600&fit=crop&q=80",
    category: "desserts",
  },
  {
    id: "16",
    name: "Шоколадный фондан",
    description: "Тёплый шоколадный кекс с жидкой начинкой",
    price: 340,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop&q=80",
    category: "desserts",
  },
];
