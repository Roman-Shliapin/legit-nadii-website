import { IoLockClosed } from "react-icons/io5";

export default function TrustBlock() {
  return (
    <section className="border-t border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <IoLockClosed
          className="mx-auto text-4xl text-[var(--accent)]"
          size={48}
          aria-hidden
        />
        <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
          Прозорість і технології
        </h2>
        <p className="mt-4 text-base text-[var(--text-muted)] sm:mt-6 sm:text-lg">
          Ми використовуємо електронну систему реєстрації заявок та Telegram-бота для автоматизації процесів.
          Це дозволяє забезпечити порядок, справедливий розподіл допомоги та прозорість діяльності.
        </p>
        <a
          href="https://t.me/crmchurchbot"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0088CC] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0077B5] sm:mt-8 sm:w-auto"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
          </svg>
          Перейти до бота
        </a>
      </div>
    </section>
  );
}
