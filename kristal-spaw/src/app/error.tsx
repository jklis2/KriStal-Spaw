"use client";

import { useEffect } from "react";
import Link from "next/link";
import ButtonLink from "@/components/ui/ButtonLink";
import StatusPage from "@/components/ui/StatusPage";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <StatusPage code="Ups!" label="WYSTĄPIŁ BŁĄD" title="Coś poszło nie tak">
      <p>
        Wygląda na to, że napotkaliśmy nieoczekiwany problem. Nie martw się, nasz zespół został powiadomiony i pracuje nad rozwiązaniem.
      </p>
      <div className="!mt-8 border-t border-line pt-6">
        <p>Możesz spróbować ponownie lub wrócić do strony głównej:</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-4">
          <button type="button" onClick={reset} className="btn btn-secondary">Spróbuj ponownie</button>
          <Link href="/" className="link">Strona główna</Link>
        </div>
      </div>
      <ButtonLink href="/" className="!mt-9">Wróć na stronę główną</ButtonLink>
    </StatusPage>
  );
}
