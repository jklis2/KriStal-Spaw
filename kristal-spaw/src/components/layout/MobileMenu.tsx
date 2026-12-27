"use client";

import Link from "next/link";
import { PiX } from "react-icons/pi";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { navigation } from "@/consts/navigation";
import { useModalDialog } from "@/hooks/useModalDialog";
import { business } from "@/lib/site";

interface MobileMenuProps {
  pathname: string;
  onClose: () => void;
}

const EXIT_MS = 560;
const slatStyle = (index: number) => ({ "--i": index }) as React.CSSProperties;

/** The menu closes over the page like a gate: every entry is one slat. */
export default function MobileMenu({ pathname, onClose }: MobileMenuProps) {
  const { close, dialogProps } = useModalDialog(onClose, EXIT_MS);

  return (
    <dialog {...dialogProps} className="sheet menu" aria-label="Menu główne">
      <div className="flex h-full flex-col gap-1.5 overflow-y-auto">
        <div className="menu-slat flex h-[var(--header-h)] shrink-0 items-center justify-between px-5" style={slatStyle(0)}>
          <p className="font-display text-2xl font-bold">Menu główne</p>
          <button
            type="button"
            onClick={close}
            aria-label="Zamknij menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center text-2xl"
          >
            <PiX aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Menu mobilne" className="flex flex-1 flex-col gap-1.5">
          {navigation.map(({ label, href }, index) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                prefetch={false}
                aria-current={isActive ? "page" : undefined}
                onClick={close}
                style={slatStyle(index + 1)}
                className="menu-slat flex min-h-16 flex-1 items-center px-5 font-display text-[clamp(2.75rem,8.5svh,4.5rem)] font-extrabold leading-none active:bg-brass active:text-brass-ink"
              >
                <span className={isActive ? "border-b-[6px] border-brass" : ""}>{label}</span>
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
