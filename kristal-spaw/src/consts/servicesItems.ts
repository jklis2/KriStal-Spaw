import { FaDoorOpen, FaBorderAll, FaTree } from "react-icons/fa";
import React from "react";

type IconType = React.ComponentType<{ className?: string; size?: number }>;

export interface ServiceItem {
  title: string;
  href: string;
  linkText: string;
  description: string;
  Icon: IconType;
}

export const servicesItems: ServiceItem[] = [
  {
    title: "Bramy",
    href: "/oferta#bramy",
    linkText: "Zobacz bramy na wymiar",
    description: "Solidne bramy przesuwne i skrzydłowe, dopasowane do Twojej posesji.",
    Icon: FaDoorOpen,
  },
  {
    title: "Ogrodzenia",
    href: "/oferta#ogrodzenia",
    linkText: "Zobacz ogrodzenia systemowe",
    description: "Trwałe ogrodzenia frontowe i nowoczesne systemy ogrodzeniowe.",
    Icon: FaBorderAll,
  },
  {
    title: "Balustrady",
    href: "/oferta#balustrady",
    linkText: "Zobacz rodzaje balustrad",
    description: "Szklane, francuskie oraz metalowe z poręczą drewnianą, dopasowane do wnętrz i przestrzeni zewnętrznych.",
    Icon: FaTree,
  },
];
