"use client";

import { useState } from "react";
import Link from "next/link";
import { FaHandshake } from "react-icons/fa6";

const helpOptions = [
  { value: "volunteer", label: "Стати волонтером" },
  { value: "donate", label: "Підтримати фінансово" },
  { value: "spread", label: "Поширити інформацію" },
  { value: "partnership", label: "Запропонувати партнерство" },
];

export default function JoinForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // TODO: замінити на реальну відправку (Formspree, API, Telegram)
    // Приклад: fetch("/api/join", { method: "POST", body: formData })
    try {
      await new Promise((r) => setTimeout(r, 500));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="mt-12 rounded-2xl border border-[var(--border)] bg-white p-8 text-center shadow-sm">
        <p className="text-lg font-medium text-[var(--foreground)]">
          Дякуємо за звернення!
        </p>
        <p className="mt-2 text-[var(--text-muted)]">
          Ми зв'яжемося з вами найближчим часом.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-[var(--accent)] hover:underline"
        >
          Надіслати ще одне звернення
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Ім'я *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            placeholder="Ваше ім'я"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            placeholder="example@email.com"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Телефон
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            placeholder="+380 XX XXX XX XX"
          />
        </div>
        <div>
          <label
            htmlFor="help"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Як хочете допомогти *
          </label>
          <select
            id="help"
            name="help"
            required
            className="mt-2 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
          >
            <option value="">Оберіть варіант</option>
            {helpOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Повідомлення
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="mt-2 w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-[var(--foreground)] outline-none transition-colors focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20"
            placeholder="Додаткова інформація..."
          />
        </div>
      </div>
      {status === "error" && (
        <p className="mt-4 text-sm text-red-500">
          Щось пішло не так. Спробуйте ще раз або напишіть нам у Telegram.
        </p>
      )}
      <button
        type="submit"
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] sm:w-auto sm:px-8"
      >
        <FaHandshake size={18} aria-hidden />
        Надіслати
      </button>
      <p className="mt-6 text-xs text-[var(--text-muted)]">
        Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
        відповідно до{" "}
        <Link
          href="/polityka-konfidencialnosti"
          className="text-[var(--accent)] underline hover:no-underline"
        >
          Політики конфіденційності
        </Link>
        .
      </p>
    </form>
  );
}
