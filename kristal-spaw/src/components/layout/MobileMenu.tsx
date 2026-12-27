"use client";

import Link from "next/link";
import { PiX } from "react-icons/pi";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { isCurrentSection, navigation } from "@/consts/navigation";
import { useModalDialog } from "@/hooks/useModalDialog";
import { business } from "@/lib/site";

interface MobileMenuProps {
  pathname: string;
  onClose: () => void;
}

// The last slat starts after all the others and takes 420 ms, as set for .menu-slat in globals.css.
const EXIT_MS = 420 + (navigation.length + 1) * 32;
const slatStyle = (index: number) => ({ "--i": index }) as React.CSSProperties;

/** The menu closes over the page like a gate: every entry is one slat. */
export default function MobileMenu({ pathname, onClose }: MobileMenuProps) {
  const { close, dialogProps } = useModalDialog(onClose, EXIT_MS);

  return (
    <dialog {...dialogProps} className="sheet" aria-label="Menu główne">
      <div className="flex h-full flex-col overflow-y-auto">
        <div className="menu-slat flex h-[var(--header-h)] shrink-0 items-center justify-between px-5" style={slatStyle(0)}>
          <p className="text-muted">Menu główne</p>
          <button
            type="button"
            onClick={close}
            aria-label="Zamknij menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center text-2xl"
          >
            <PiX aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Menu mobilne" className="flex flex-1 flex-col border-y border-line">
          {navigation.map(({ label, href }, index) => {
            const isActive = isCurrentSection(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                prefetch={false}
                aria-current={pathname === href ? "page" : isActive || undefined}
                onClick={close}
                style={slatStyle(index + 1)}
                className="menu-slat flex min-h-16 flex-1 items-center px-5 font-display text-[clamp(2.75rem,8.5svh,4.75rem)] font-semibold leading-none active:text-brass"
              >
                <span className={isActive ? "border-b-2 border-brass pb-1" : ""}>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div
          className="menu-slat flex shrink-0 items-center justify-between gap-4 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5"
          style={slatStyle(navigation.length + 1)}
        >
          <div>
            <a href={business.phoneHref} className="link text-lg">{business.telephone}</a>
            <p className="mt-2 text-sm text-muted">Dopasujemy każdy projekt do Twoich potrzeb</p>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </dialog>
  );
}
