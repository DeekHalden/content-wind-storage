// ─────────────────────────────────────────────────────────────────────────────
// Design System
//
// Size scale (applied as NuxtUI defaultVariants):
//   xs  — compact badges, chip-like labels, icon-only utility buttons
//   sm  — filter bars, pagination, secondary inline controls
//   md  — standard form inputs, buttons (DEFAULT)
//   lg  — prominent dialog actions, submit buttons in forms
//   xl  — hero CTAs only (index page)
//
// Color roles:
//   primary  → green (sage) (#4d8259) — brand, CTAs, active states
//   neutral  → warm neutral — secondary buttons, borders
//   (error / warning / success / info kept at NuxtUI defaults)
//
// Typography roles (see main.css for --font-* variables):
//   font-heading (Outfit)  — h1-h6, card titles, stat values
//   font-sans   (Inter)    — body copy, labels, descriptions
// ─────────────────────────────────────────────────────────────────────────────

export default defineAppConfig({
  global: {
    picture: {
      dark: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      light:
        "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      alt: "Фото автора",
    },
    meetingLink: "https://t.me/with_Kulikova",
    telegramBaseUrl: "https://t.me/with_Kulikova",
    email: "author@example.com",
  },
  ui: {
    colors: {
      primary: "green",
      neutral: "neutral",
    },

    // ── Global component defaults ──────────────────────────────────────────

    input: {
      defaultVariants: {
        size: "md",
        color: "neutral",
        variant: "outline",
      },
    },

    textarea: {
      defaultVariants: {
        size: "md",
        color: "neutral",
        variant: "outline",
      },
    },

    select: {
      defaultVariants: {
        size: "md",
        color: "neutral",
        variant: "outline",
      },
    },

    selectMenu: {
      defaultVariants: {
        size: "md",
        color: "neutral",
        variant: "outline",
      },
    },

    button: {
      slots: {
        base: "rounded-full font-medium inline-flex items-center disabled:cursor-not-allowed aria-disabled:cursor-not-allowed disabled:opacity-75 aria-disabled:opacity-75 transition-all",
      },
      defaultVariants: {
        size: "md",
        color: "primary",
        variant: "solid",
      },
      compoundVariants: [
        {
          color: "primary",
          variant: "solid",
          class:
            "text-white gradient-primary-glow hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        },
      ],
    },

    badge: {
      defaultVariants: {
        size: "sm",
        color: "neutral",
        variant: "outline",
      },
    },

    card: {
      slots: {
        root: "glass rounded-lg overflow-hidden border border-default",
        body: "p-3 sm:p-6",
        header: "p-3 sm:p-6",
        footer: "p-3 sm:p-6",
      },
      variants: {
        variant: {
          outline: {
            root: "glass border border-default divide-y divide-muted",
          },
          soft: {
            root: "glass-strong border border-default divide-y divide-muted",
          },
          subtle: {
            root: "glass border border-muted divide-y divide-muted",
          },
        },
      },
    },

    pageHero: {
      slots: {
        container: "py-18 sm:py-24 lg:py-32",
        title: "mx-auto max-w-xl text-pretty text-3xl sm:text-4xl lg:text-5xl",
        description:
          "mt-2 text-md mx-auto max-w-2xl text-pretty sm:text-md text-muted",
      },
    },
  },
  footer: {
    credits: `© ${new Date().getFullYear()} — Тетяна Кулікова`,
    colorMode: false,
    links: [
      {
        icon: "i-simple-icons-telegram",
        to: "https://t.me/with_Kulikova?text=%D0%9F%D1%80%D0%B8%D0%B2%D1%96%D1%82!%20%D0%9F%D0%B8%D1%88%D1%83%20%D0%B7%20%D1%81%D0%B0%D0%B9%D1%82%D1%83",
        target: "_blank",
        "aria-label": "Telegram",
      },
      {
        icon: "i-simple-icons-instagram",
        to: "https://instagram.com/with_Kulikova",
        target: "_blank",
        "aria-label": "Instagram",
      },
    ],
  },
});
