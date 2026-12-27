"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { PiCheckCircleFill, PiCircleNotch, PiWarningCircleFill } from "react-icons/pi";

type FormStatus = "idle" | "loading" | "success" | "error" | "rate_limited";

const INITIAL_FORM_DATA = { name: "", email: "", phone: "", message: "" };
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateClientSide(data: typeof INITIAL_FORM_DATA): string | null {
  if (!data.name.trim()) return "Imię i nazwisko jest wymagane.";
  if (!data.email.trim()) return "Email jest wymagany.";
  if (!EMAIL_REGEX.test(data.email.trim())) return "Podaj poprawny adres email.";
  if (!data.message.trim()) return "Wiadomość jest wymagana.";
  return null;
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-muted">{label}</label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [cooldown, setCooldown] = useState(0);

  const honeypotRef = useRef<HTMLInputElement>(null);
  const timestampRef = useRef(Date.now());

  const trimmedName = formData.name.trim();
  const trimmedEmail = formData.email.trim();
  const trimmedMessage = formData.message.trim();

  const isLoading = status === "loading";
  const isDisabled = isLoading || status === "rate_limited";
  const hasValidationError = status === "error" && Boolean(validateClientSide(formData));

  const isNameInvalid = hasValidationError && !trimmedName;
  const isEmailInvalid =
    hasValidationError && (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail));
  const isMessageInvalid = hasValidationError && !trimmedMessage;

  useEffect(() => {
    if (cooldown <= 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          setStatus("idle");
          setStatusMessage("");
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const clientError = validateClientSide(formData);

      if (clientError) {
        setStatus("error");
        setStatusMessage(clientError);
        return;
      }

      setStatus("loading");
      setStatusMessage("");

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            _honey: honeypotRef.current?.value || "",
            _timestamp: timestampRef.current,
          }),
        });

        const data = await res.json();

        if (res.ok && data.success) {
          setStatus("success");
          setStatusMessage("Wiadomość została wysłana. Dziękujemy za kontakt!");
          setFormData(INITIAL_FORM_DATA);
          timestampRef.current = Date.now();
        } else if (res.status === 429) {
          setStatus("rate_limited");
          setCooldown(60);
          setStatusMessage(
            data.error || "Zbyt wiele wiadomości. Spróbuj ponownie za chwilę."
          );
        } else {
          setStatus("error");
          setStatusMessage(
            data.error || "Nie udało się wysłać wiadomości. Spróbuj ponownie."
          );
        }
      } catch {
        setStatus("error");
        setStatusMessage("Błąd połączenia. Sprawdź internet i spróbuj ponownie.");
      }
    },
    [formData]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;

      setFormData((prev) => ({ ...prev, [name]: value }));

      if (status === "error" || status === "success") {
        setStatus("idle");
        setStatusMessage("");
      }
    },
    [status]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className="relative space-y-9"
      aria-label="Formularz kontaktowy"
      aria-busy={isLoading}
      aria-describedby={statusMessage ? "contact-form-status" : undefined}
    >
      {/* Honeypot - hidden from users, visible to bots */}
      <div
        className="absolute opacity-0 pointer-events-none"
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px" }}
      >
        <label htmlFor="contact-company" className="sr-only">
          Firma
        </label>
        <input
          id="contact-company"
          type="text"
          name="_honey"
          tabIndex={-1}
          autoComplete="off"
          ref={honeypotRef}
        />
      </div>

      <Field id="name" label="Imię i Nazwisko">
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          disabled={isDisabled}
          autoComplete="name"
          aria-invalid={isNameInvalid ? "true" : "false"}
          className="field"
          placeholder="Jan Kowalski"
        />
      </Field>

      <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
        <Field id="email" label="Email">
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isDisabled}
            autoComplete="email"
            inputMode="email"
            aria-invalid={isEmailInvalid ? "true" : "false"}
            className="field"
            placeholder="jan@example.com"
          />
        </Field>
        <Field id="phone" label="Telefon">
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={isDisabled}
            autoComplete="tel"
            inputMode="tel"
            className="field"
            placeholder="+48 123 456 789"
          />
        </Field>
      </div>

      <Field id="message" label="Wiadomość">
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          disabled={isDisabled}
          rows={7}
          aria-invalid={isMessageInvalid ? "true" : "false"}
          className="field resize-y"
          placeholder="Opisz swój projekt..."
        />
      </Field>

      {statusMessage && (
        <p
          id="contact-form-status"
          role={status === "success" ? "status" : "alert"}
          aria-live={status === "success" ? "polite" : "assertive"}
          className={`flex animate-[fade-in_0.3s_ease-out] items-start gap-3 border-l-4 border-current bg-surface px-4 py-3.5 font-medium ${
            status === "success" ? "text-success" : status === "rate_limited" ? "text-ink" : "text-danger"
          }`}
        >
          {status === "success" ? (
            <PiCheckCircleFill className="mt-0.5 shrink-0 text-xl" aria-hidden="true" />
          ) : (
            <PiWarningCircleFill className="mt-0.5 shrink-0 text-xl" aria-hidden="true" />
          )}
          <span>
            {statusMessage}
            {cooldown > 0 && ` (${cooldown}s)`}
          </span>
        </p>
      )}

      <button type="submit" disabled={isDisabled} aria-disabled={isDisabled} className="btn btn-primary w-full sm:w-auto sm:min-w-64">
        {isLoading
          ? "Wysyłanie..."
          : cooldown > 0
          ? `Zablokowano (${cooldown}s)`
          : "Wyślij Wiadomość"}
        {isLoading && <PiCircleNotch className="animate-spin text-xl" aria-hidden="true" />}
      </button>
    </form>
  );
}
