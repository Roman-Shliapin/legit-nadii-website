import type { Metadata } from "next";
import {
  IoMailOutline,
  IoLocationOutline,
  IoCallOutline,
  IoChatbubbleEllipsesOutline,
} from "react-icons/io5";
import { FaTelegram } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Контакти — Легіт Надії",
  description:
    "Контактна інформація ГО «Легіт Надії». Для отримання допомоги — Telegram-бот.",
};

export default function KontaktyPage() {
  return (
    <div className="min-h-screen">
      {/* Контактна інформація */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Контактна інформація
          </h1>
          <p className="mt-4 text-xl font-medium text-[var(--foreground)]">
            Громадська організація «Легіт Надії»
          </p>
          <ul className="mt-8 space-y-4">
            <li>
              <a
                href="mailto:info@legitnadii.org"
                className="flex items-center gap-3 text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                  <IoMailOutline size={24} aria-hidden />
                </span>
                <div>
                  <span className="text-sm text-[var(--text-muted)]">Email</span>
                  <p className="font-medium text-[var(--foreground)]">
                    info@legitnadii.org
                  </p>
                </div>
              </a>
            </li>
            <li>
              <a
                href="https://t.me/LegitNadii"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[var(--text-muted)] transition-colors hover:text-[#0088CC]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0088CC]/10 text-[#0088CC]">
                  <FaTelegram size={24} aria-hidden />
                </span>
                <div>
                  <span className="text-sm text-[var(--text-muted)]">
                    Telegram
                  </span>
                  <p className="font-medium text-[var(--foreground)]">
                    @LegitNadii
                  </p>
                </div>
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <IoCallOutline size={24} aria-hidden />
              </span>
              <div>
                <span className="text-sm text-[var(--text-muted)]">
                  Телефон
                </span>
                <p className="font-medium text-[var(--foreground)]">
                  +380… <span className="text-[var(--text-muted)]">(уточнюється)</span>
                </p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <IoLocationOutline size={24} aria-hidden />
              </span>
              <div>
                <span className="text-sm text-[var(--text-muted)]">Країна</span>
                <p className="font-medium text-[var(--foreground)]">Україна</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Для отримання допомоги — Telegram-бот */}
      <section className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0088CC]/10 text-[#0088CC]">
              <IoChatbubbleEllipsesOutline size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Для отримання допомоги
            </h2>
          </div>
          <p className="text-[var(--text-muted)]">
            Якщо вам потрібна допомога — скористайтеся нашим Telegram-ботом.
            Заявки на допомогу приймаються саме через бота, а не через форму
            контактів.
          </p>
          <a
            href="https://t.me/crmchurchbot"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#0088CC] px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#0088CC]/25 transition-all hover:bg-[#0077B5] hover:shadow-[#0088CC]/40"
          >
            <FaTelegram size={20} aria-hidden />
            Подати заявку
          </a>
        </div>
      </section>
    </div>
  );
}
