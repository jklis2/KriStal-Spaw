"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { PiList } from "react-icons/pi";
import MobileMenu from "@/components/layout/MobileMenu";
import ThemeToggle from "@/components/theme/ThemeToggle";
import LogoMark from "@/components/ui/LogoMark";
import { isCurrentSection, navigation } from "@/consts/navigation";
import { business } from "@/lib/site";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="shell flex h-[var(--header-h)] items-center gap-6">
        <Link href="/" className="mr-auto flex items-center gap-3">
          <LogoMark />
          <span>
            <span className="block whitespace-nowrap font-display text-[1.75rem] font-semibold leading-none">KriStal-Spaw</span>
            <span className="mt-1 hidden text-[0.8125rem] leading-none text-muted sm:block">
              Dopasujemy każdy projekt do Twoich potrzeb
            </span>
          </span>
        </Link>

        <nav aria-label="Nawigacja główna" className="hidden h-full items-stretch gap-2 lg:flex">
          {navigation.map(({ label, href }) => {
            const isActive = isCurrentSection(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                prefetch={false}
                aria-current={pathname === href ? "page" : isActive || undefined}
                className={`group relative flex items-center px-3 transition-colors hover:text-ink ${isActive ? "text-ink" : "text-muted"}`}
              >
                {label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-0.5 origin-left bg-brass transition-transform duration-300 ease-gate group-hover:scale-x-100 ${isActive ? "" : "scale-x-0"}`}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <a href={business.phoneHref} className="hidden ml-2 whitespace-nowrap font-medium xl:block">
          {business.telephone}
        </a>

        <ThemeToggle />

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center text-[1.75rem] lg:hidden"
          onClick={() => setIsOpen(true)}
          aria-label="Otwórz menu"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
        >
          <PiList aria-hidden="true" />
        </button>
      </div>

      {isOpen && <MobileMenu pathname={pathname} onClose={closeMenu} />}
    </header>
  );
}
