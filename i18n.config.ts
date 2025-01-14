export default defineI18nConfig(() => ({
  legacy: false,
  locale: "uk",
  messages: {
    uk: {
      navbar: {
        home: "Головна",
        books: "Книги",
        ideas: "Ідеї",
        about: "Про мене",
        contact: "Контакти",
        cart: "Кошик",
        menu: "Меню",
      },
      footer: {
        copyrights: "Copyright",
        author: "Gr33nW33n",
        attribution: "Web3Templates",
      },
      index: {
        hero: {
          title: "Тетяна Кулікова - Персональний сайт",
          description:
            "Відкрийте нові горизонти самопізнання та гармонії разом зі мною.",
          button: {
            text: "Перейти до книг",
            text2: "Перейти до ідей",
          },
        },
        features: {
          title: "Психологічні рішення для вашого життя",
          subtitle: "Чому обрати мої книги:",
          description:
            "Ласкаво просимо на мій персональний сайт! Я — практикуючий психолог та співавторка серії психологічних книг, створених для того, щоб допомогти вам знайти баланс, зрозуміти себе та покращити якість життя.",
        },
        popular: {
          title: "Найпопулярніші книги",
        },
      },
      book: {
        order: "Замовити",
      },
    },
    en: {
      welcome: "Bienvenue",
    },
  },
}));
