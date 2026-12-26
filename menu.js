
/* ======================================
   МЕНЮ «Я ЕСТЬ ГРУТ»
   Все товары и цены хранятся здесь
====================================== */

const menu = {
    shawarma: [
        {
            id: 1,
            name: "Классическая шаурма",
            description: "Курица, свежие овощи, капуста, огурцы, помидоры и фирменный соус.",
            price: 1800,
            image: "https://images.unsplash.com/photo-1561651823-34feb02250e4?w=600"
        },
        {
            id: 2,
            name: "Острая шаурма",
            description: "Курица, свежие овощи и пикантный острый соус.",
            price: 2000,
            image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=600"
        },
        {
            id: 3,
            name: "Сырная шаурма",
            description: "Курица, свежие овощи, сыр и нежный фирменный соус.",
            price: 2200,
            image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"
        }
    ],

    snacks: [
        {
            id: 4,
            name: "Картофель фри",
            description: "Золотистый хрустящий картофель.",
            price: 900,
            image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
        },
        {
            id: 5,
            name: "Наггетсы",
            description: "Хрустящие куриные кусочки.",
            price: 1200,
            image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600"
        },
        {
            id: 6,
            name: "Луковые кольца",
            description: "Хрустящие кольца в золотистой панировке.",
            price: 1000,
            image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=600"
        }
    ],

    drinks: [
        {
            id: 7,
            name: "Coca-Cola",
            description: "Освежающий газированный напиток.",
            price: 500,
            image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=600"
        },
        {
            id: 8,
            name: "Fanta",
            description: "Апельсиновый газированный напиток.",
            price: 500,
            image: "https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=600"
        },
        {
            id: 9,
            name: "Вода",
            description: "Чистая питьевая вода.",
            price: 300,
            image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=600"
        }
    ],

    // ДОБАВКИ К ШАУРМЕ
    addons: [
        {
            id: "cheese",
            name: "Сыр",
            price: 350
        },
        {
            id: "spicy-sauce",
            name: "Острый соус",
            price: 350
        },
        {
            id: "double-meat",
            name: "Двойное мясо",
            price: 1000
        },
        {
            id: "no-onion",
            name: "Без лука",
            price: 0
        }
    ]
};
