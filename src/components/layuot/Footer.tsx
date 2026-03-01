import Link from "next/link";
import { IoLocationOutline, IoMailOutline, IoCallOutline } from "react-icons/io5";
import { FaTelegram } from "react-icons/fa6";

const navLinks = [
  { href: "/", label: "Головна" },
  { href: "/pro-nas", label: "Про нас" },
  { href: "/diyalnist", label: "Діяльність" },
  { href: "/zvity", label: "Звіти" },
  { href: "/dopomohity", label: "Як допомогти" },
  { href: "/kontakty", label: "Контакти" },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#1A252F] to-[#0F1419] text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {/* 3 колонки */}
        <div className="grid gap-10 text-center sm:gap-8 md:grid-cols-3 md:gap-12 md:text-left">
          {/* 1. Логотип + опис */}
          <div className="md:max-w-xs">
            <Link
              href="/"
              className="inline-block font-[family-name:var(--font-cormorant)] text-2xl font-semibold tracking-tight text-white transition-colors hover:text-[var(--accent)]"
            >
              Легіт Надії
            </Link>
            <p className="mt-4 leading-relaxed text-white/70">
              Громадська організація, що допомагає людям у складних життєвих
              обставинах.
            </p>
          </div>

          {/* 2. Швидкі посилання */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Навігація
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block text-sm text-white/70 transition-colors hover:text-[var(--accent)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Контакти */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              Контакти
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <IoLocationOutline className="shrink-0" size={18} aria-hidden />
                Україна
              </li>
              <li>
                <a
                  href="mailto:info@legitnadii.org"
                  className="flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  <IoMailOutline className="shrink-0" size={18} aria-hidden />
                  info@legitnadii.org
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/LegitNadii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  <FaTelegram className="shrink-0" size={18} aria-hidden />
                  Telegram
                </a>
              </li>
              <li className="flex items-center gap-2">
                <IoCallOutline className="shrink-0" size={18} aria-hidden />
                <span className="text-white/50">(уточнюється)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 4. Кнопка Telegram-бота */}
        <div className="mt-12 flex flex-col items-center border-t border-white/10 pt-10 sm:mt-14 sm:pt-12">
          <a
            href="https://t.me/crmchurchbot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0088CC] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-[#0088CC]/25 transition-all hover:bg-[#0077B5] hover:shadow-[#0088CC]/40 sm:w-auto sm:px-8 sm:py-3.5"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
            </svg>
            Подати заявку через Telegram
          </a>
        </div>

        {/* 5. Юридична інформація */}
        <div className="mt-10 border-t border-white/10 pt-6 sm:mt-12 sm:pt-8">
          <p className="text-center text-xs leading-relaxed text-white/40 sm:text-xs">
            ГО «Легіт Надії» • ЄДРПОУ: XXXXXXX • Усі права захищені © 2025
          </p>
          <p className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/40">
            <Link
              href="/polityka-konfidencialnosti"
              className="transition-colors hover:text-white/60"
            >
              Політика конфіденційності
            </Link>
            <Link
              href="/zgoda-na-obrobku-danyh"
              className="transition-colors hover:text-white/60"
            >
              Згода на обробку персональних даних
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
