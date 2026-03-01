import type { Metadata } from "next";
import {
  IoBarChart,
  IoImages,
  IoDocumentText,
  IoCardOutline,
  IoShieldCheckmark,
  IoMailOutline,
  IoCheckmarkCircle,
} from "react-icons/io5";
import { FaTelegram } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Звіти — Легіт Надії",
  description:
    "Прозорість нашої діяльності. Фотозвіти, звіти по гуманітарній допомозі, фінансова звітність.",
};

const reportCards = [
  { label: "Кількість отриманих заявок", value: "—" },
  { label: "Кількість опрацьованих заявок", value: "—" },
  { label: "Видана допомога (типи)", value: "—" },
  { label: "Фотофіксація", value: "Telegram" },
];

const financialItems = [
  "надходження пожертв",
  "використання коштів",
  "витрати за проєктами",
];

const documents = [
  { label: "Статут організації", type: "PDF", href: "#" },
  { label: "Витяг з реєстру", type: "PDF", href: "#" },
  { label: "Реквізити", type: "PDF", href: "#" },
];

export default function ZvityPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 flex justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <IoBarChart size={36} aria-hidden />
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Прозорість нашої діяльності
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)]">
            Ми дотримуємося принципу відкритості та публікуємо інформацію про
            реалізовані ініціативи, отриману допомогу та її розподіл.
          </p>
          <p className="mt-3 text-[var(--text-muted)]">
            Наша мета — забезпечити прозорість і довіру до кожного етапу
            діяльності.
          </p>
        </div>
      </section>

      {/* Фотозвіти */}
      <section className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0088CC]/10 text-[#0088CC]">
              <IoImages size={28} aria-hidden />
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
            Фотозвіти
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            Ми регулярно публікуємо фото з гуманітарних ініціатив, заходів та
            таборів.
          </p>
          <a
            href="https://t.me/LegitNadii"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#0088CC] px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#0088CC]/25 transition-all hover:bg-[#0077B5] hover:shadow-[#0088CC]/40"
          >
            <FaTelegram size={20} aria-hidden />
            Переглянути фотозвіти у Telegram
          </a>
        </div>
      </section>

      {/* Звіти по гуманітарній допомозі — картки */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
            Звіти по гуманітарній допомозі
          </h2>
          <p className="mb-6 text-[var(--text-muted)]">Формат звітності:</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {reportCards.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-sm"
              >
                <p className="text-sm text-[var(--text-muted)]">{label}</p>
                <p className="mt-2 font-semibold text-[var(--foreground)]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Фінансова звітність */}
      <section className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
              <IoCardOutline size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Фінансова звітність
            </h2>
          </div>
          <p className="text-[var(--text-muted)]">Ми публікуємо:</p>
          <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
            {financialItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <IoCheckmarkCircle
                  className="mt-0.5 shrink-0 text-emerald-500"
                  size={20}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--background)] p-4 text-sm italic text-[var(--text-muted)]">
            Фінансова звітність буде публікуватися після завершення перших
            повноцінних проєктів.
          </p>
        </div>
      </section>

      {/* Офіційні документи */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <IoDocumentText size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Офіційні документи
            </h2>
          </div>
          <ul className="space-y-3">
            {documents.map(({ label, type, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-white p-4 transition-colors hover:border-[var(--accent)]/50 hover:bg-[var(--background)]"
                >
                  <span className="font-medium text-[var(--foreground)]">
                    {label}
                  </span>
                  <span className="text-sm text-[var(--text-muted)]">
                    {type}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            Посилання будуть додані після офіційної реєстрації.
          </p>
        </div>
      </section>

      {/* Захист персональних даних */}
      <section className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#3498DB]/10 text-[#3498DB]">
              <IoShieldCheckmark size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Захист персональних даних
            </h2>
          </div>
          <ul className="space-y-3 text-[var(--text-muted)]">
            <li className="flex items-start gap-3">
              <IoCheckmarkCircle
                className="mt-0.5 shrink-0 text-[#3498DB]"
                size={20}
                aria-hidden
              />
              Ми не публікуємо персональні дані отримувачів допомоги.
            </li>
            <li className="flex items-start gap-3">
              <IoCheckmarkCircle
                className="mt-0.5 shrink-0 text-[#3498DB]"
                size={20}
                aria-hidden
              />
              Фото та матеріали розміщуються з дотриманням етичних норм.
            </li>
          </ul>
        </div>
      </section>

      {/* Додаткові питання — контакти */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
            Додаткові питання
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            Якщо у вас є питання щодо звітності, ви можете зв'язатися з нами:
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:info@legitnadii.org"
              className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <IoMailOutline size={20} aria-hidden />
              info@legitnadii.org
            </a>
            <a
              href="https://t.me/LegitNadii"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[#0088CC] hover:text-[#0088CC]"
            >
              <FaTelegram size={20} aria-hidden />
              Telegram
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
