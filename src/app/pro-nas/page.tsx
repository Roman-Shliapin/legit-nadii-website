import type { Metadata } from "next";
import { IoBulb } from "react-icons/io5";

export const metadata: Metadata = {
  title: "Про нас — Легіт Надії",
  description:
    "Наш шлях розвитку. Ідея, створення організації, перші ініціативи, системність і технології.",
};

const steps = [
  {
    title: "Ідея",
    icon: IoBulb,
    content: (
      <>
        <p>
          Все почалося з розуміння потреби в системній допомозі людям у складних
          життєвих обставинах.
        </p>
        <p className="mt-3">
          Ми об'єдналися навколо спільного бачення — допомагати відповідально та
          прозоро.
        </p>
      </>
    ),
  },
  {
    title: "Створення організації",
    icon: null,
    content: (
      <>
        <p>
          Було сформовано команду однодумців та офіційно засновано громадську
          організацію «Легіт Надії».
        </p>
        <p className="mt-3">
          Визначено основні напрями діяльності та принципи роботи.
        </p>
      </>
    ),
  },
  {
    title: "Перші ініціативи",
    icon: null,
    content: (
      <>
        <p>
          Розпочато гуманітарну діяльність та підтримку сімей. Сформовано
          волонтерську команду.
        </p>
      </>
    ),
  },
  {
    title: "Системність і технології",
    icon: null,
    content: (
      <>
        <p>
          Запроваджено електронну систему реєстрації заявок та Telegram-бота для
          автоматизації процесів.
        </p>
        <p className="mt-3">
          Це дозволило впорядкувати облік та забезпечити прозорість.
        </p>
      </>
    ),
  },
  {
    title: "Розвиток напрямів",
    icon: null,
    content: (
      <>
        <p>
          Організація розширює діяльність, зокрема готує літні табори та нові
          соціальні проєкти.
        </p>
      </>
    ),
  },
];

export default function ProNasPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Наш шлях розвитку
          </h1>
          <p className="mt-4 text-lg text-[var(--text-muted)]">
            Як ми виростали з ідеї в організацію, що допомагає людям.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl space-y-12">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="relative border-l-2 border-[var(--accent)]/30 pl-8 sm:pl-10"
              >
                <span className="absolute -left-2 top-1 h-4 w-4 rounded-full bg-[var(--accent)]" />
                <h2 className="flex items-center gap-2 font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                  {Icon && (
                    <Icon
                      className="shrink-0 text-[var(--accent)]"
                      size={24}
                      aria-hidden
                    />
                  )}
                  {step.title}
                </h2>
              <div className="mt-4 space-y-2 text-[var(--text-muted)]">
                  {step.content}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA — Telegram звіти */}
      <section className="border-t border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[var(--text-muted)]">
            Ми регулярно публікуємо звіти, фото та оновлення про нашу діяльність
            у Telegram-каналі. Ви можете стежити за реальними результатами нашої
            роботи там.
          </p>
          <a
            href="https://t.me/LegitNadii"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#0088CC] px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#0088CC]/25 transition-all hover:bg-[#0077B5] hover:shadow-[#0088CC]/40"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
            </svg>
            Переглянути звіти в Telegram
          </a>
        </div>
      </section>
    </div>
  );
}
