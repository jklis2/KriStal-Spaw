# Aplikacja KriStal-Spaw

Instrukcja uruchomienia lokalnego znajduje się w [głównym README](../README.md). Polecenia npm uruchamiaj z katalogu `kristal-spaw`.

## Kod aplikacji

- [`src/app`](src/app) zawiera strony, metadane i endpoint formularza kontaktowego.
- [`src/components`](src/components) i [`src/containers`](src/containers) zawierają komponenty interfejsu i sekcje stron.
- [`src/consts`](src/consts) zawiera treść oferty, galerii, poradnika i FAQ.
- [`public`](public) zawiera zdjęcia realizacji i inne zasoby statyczne.

## Artykuły w poradniku

Wszystkie artykuły są w pliku [`src/consts/guideArticles.ts`](src/consts/guideArticles.ts), w kolejności wyświetlania. Strony `/poradnik/<slug>` powstają podczas budowania aplikacji.

Artykuł z tekstem zastępczym ma `published: false`, więc wyszukiwarki go nie indeksują i nie ma go w mapie strony. Po wpisaniu właściwej treści w polu `sections` ustaw `published: true`. Razem z pierwszym gotowym artykułem do indeksu i mapy strony trafi też `/poradnik`.

## Zmienne środowiskowe

Do konfiguracji lokalnej użyj pliku `.env.local` w katalogu aplikacji.

| Zmienna | Zastosowanie |
| --- | --- |
| `RESEND_API_KEY` | Klucz Resend wymagany do wysyłania wiadomości z formularza. |
| `CONTACT_EMAIL` | Adres odbiorcy wiadomości z formularza. |
| `NEXT_PUBLIC_SITE_URL` | Adres witryny z protokołem, np. `https://kristal-spaw.pl`. Formularz używa go do weryfikacji źródła żądania na wdrożonej stronie. |
| `NEXT_PUBLIC_GA_ID` | Opcjonalny identyfikator Google Analytics. |
| `NEXT_PUBLIC_CLARITY_ID` | Opcjonalny identyfikator Microsoft Clarity. |

Formularz wysyła wiadomości przez Resend z adresu `kontakt@kristal-spaw.pl`.

## Sprawdzanie zmian

```bash
npm run lint
npm test
npm run build
```

Uruchom `npm start`, aby sprawdzić aplikację po kompilacji, lub `npm run memory:check`, aby wykonać lokalny pomiar zużycia pamięci pod obciążeniem. Oba polecenia wymagają wcześniejszego wykonania `npm run build`.

## Wdrożenie na Railway

W ustawieniach usługi ustaw **Root Directory** na `/kristal-spaw`. Jako ścieżkę pliku konfiguracyjnego podaj `/kristal-spaw/railway.json`. Jeśli usługa ma ustawione **Watch Paths**, dopasuj wzorce do nowego katalogu, np. `/kristal-spaw/**`. [Dokumentacja Railway](https://docs.railway.com/deployments/monorepo)
