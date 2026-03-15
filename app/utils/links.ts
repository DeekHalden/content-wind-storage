import type { NavigationMenuItem } from "@nuxt/ui";

export const navLinks: NavigationMenuItem[] = [
  {
    label: "Головна",
    icon: "i-lucide-home",
    to: "/",
  },
  {
    label: "Книги",
    icon: "i-lucide-book-open",
    to: "/books",
  },
  //  {
  //   label: 'Блог',
  //   icon: 'i-lucide-newspaper',
  //   to: '/blog'
  // },
  {
    label: "Про автора",
    icon: "i-lucide-user",
    to: "/about",
  },
];
