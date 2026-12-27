export const navigation = [
  { label: "Start", href: "/" },
  { label: "Oferta", href: "/oferta" },
  { label: "Galeria", href: "/galeria" },
  { label: "Poradnik", href: "/poradnik" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

/** A section is current on its own page and on every page below it. */
export const isCurrentSection = (pathname: string, href: string) =>
  pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
