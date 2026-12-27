import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Opens a native <dialog> on mount (focus trap, Escape and an inert page come with it),
 * locks page scroll without shifting the layout, and lets an exit transition finish first.
 */
export function useModalDialog(onClose: () => void, exitMs: number) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    const opener = document.activeElement as HTMLElement | null;
    const scrollbar = window.innerWidth - root.clientWidth;

    dialog?.showModal();
    root.style.overflow = "hidden";
    root.style.paddingRight = `${scrollbar}px`;

    return () => {
      dialog?.close();
      // React has already detached the dialog here, so focus is returned by hand.
      opener?.focus({ preventScroll: true });
      root.style.overflow = "";
      root.style.paddingRight = "";
    };
  }, []);

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(onClose, exitMs);
    return () => clearTimeout(timer);
  }, [closing, exitMs, onClose]);

  const close = useCallback(() => setClosing(true), []);

  return {
    close,
    dialogProps: {
      ref,
      "data-closing": closing ? "" : undefined,
      onCancel: (event: React.SyntheticEvent) => {
        event.preventDefault();
        close();
      },
      // A second Escape may close the dialog natively, bypassing the exit transition.
      onClose: () => {
        if (!ref.current?.open) onClose();
      },
    },
  };
}
