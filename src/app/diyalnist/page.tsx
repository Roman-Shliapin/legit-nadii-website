import type { Metadata } from "next";
import Link from "next/link";
import {
  IoCompassOutline,
  IoDocumentText,
  IoCheckmarkCircle,
  IoCube,
  IoImages,
  IoPeople,
  IoLockClosed,
} from "react-icons/io5";
import { FaHandshake, FaTelegram } from "react-icons/fa6";
import { TbCampfire } from "react-icons/tb";

export const metadata: Metadata = {
  title: "Діяльність — Легіт Надії",
  description:
    "Наша діяльність: гуманітарна допомога, літні табори, підтримка сімей. Системна робота для допомоги людям у складних обставинах.",
};

const humanitarianList = [
  "внутрішньо переміщених осіб",
  "багатодітних сімей",
  "людей похилого віку",
  "сімей у кризових обставинах",
];

const humanitarianSteps = [
  "Подання заявки через сайт або Telegram-бота",
  "Перевірка інформації",
  "Формування пакету допомоги",
  "Передача отримувачу",
];

const campList = [
  "безпечний відпочинок",
  "розвиток особистості",
  "формування моральних цінностей",
  "підтримку дітей у непростих умовах",
];

const familyList = [
  "консультаційну підтримку",
  "інформаційну допомогу",
  "координацію з іншими волонтерськими ініціативами",
];

const techList = [
  "електронну реєстрацію заявок",
  "Telegram-бота",
  "внутрішню систему обліку",
  "звітність та фотофіксацію",
];

const joinList = [
  "стати волонтером",
  "підтримати фінансово",
  "поширити інформацію",
  "запропонувати партнерство",
];

export default function DiyalnistPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 flex justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <IoCompassOutline size={36} aria-hidden />
            </span>
          </div>
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Наша діяльність
          </h1>
          <p className="mt-6 text-lg text-[var(--text-muted)]">
            Громадська організація «Легіт Надії» реалізує соціальні ініціативи,
            спрямовані на підтримку людей у складних життєвих обставинах.
          </p>
          <p className="mt-3 text-[var(--text-muted)]">
            Ми працюємо системно та з урахуванням реальних потреб.
          </p>
        </div>
      </section>

      {/* Гуманітарна допомога */}
      <section
        id="gumanitarna"
        className="border-b border-[var(--border)] px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <FaHandshake size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Гуманітарна допомога
            </h2>
          </div>
          <p className="mt-4 text-[var(--text-muted)]">
            Ми організовуємо збір та розподіл гуманітарної допомоги для:
          </p>
          <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
            {humanitarianList.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <IoCheckmarkCircle
                  className="mt-0.5 shrink-0 text-[var(--accent)]"
                  size={20}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-medium text-[var(--foreground)]">
            Як це працює:
          </p>
          <ol className="mt-4 space-y-3 text-[var(--text-muted)]">
            {[
              { Icon: IoDocumentText, text: humanitarianSteps[0] },
              { Icon: IoCheckmarkCircle, text: humanitarianSteps[1] },
              { Icon: IoCube, text: humanitarianSteps[2] },
              { Icon: FaHandshake, text: humanitarianSteps[3] },
            ].map(({ Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]">
                  <Icon size={18} aria-hidden />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[var(--text-muted)]">
            Мета — забезпечити справедливий та впорядкований розподіл.
          </p>
        </div>
      </section>

      {/* Літні табори */}
      <section
        id="tabori"
        className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600">
              <TbCampfire size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Літні табори
            </h2>
          </div>
          <p className="mt-4 text-[var(--text-muted)]">
            Ми організовуємо дитячі та молодіжні табори, спрямовані на:
          </p>
          <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
            {campList.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <IoCheckmarkCircle
                  className="mt-0.5 shrink-0 text-amber-500"
                  size={20}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[var(--text-muted)]">
            Табори створюють простір для спілкування, навчання та відновлення.
          </p>
        </div>
      </section>

      {/* Підтримка сімей */}
      <section
        id="simyi"
        className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#3498DB]/10 text-[#3498DB]">
              <IoPeople size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Підтримка сімей
            </h2>
          </div>
          <p className="mt-4 text-[var(--text-muted)]">
            Окрім гуманітарної допомоги, ми надаємо:
          </p>
          <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
            {familyList.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <IoCheckmarkCircle
                  className="mt-0.5 shrink-0 text-[#3498DB]"
                  size={20}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[var(--text-muted)]">
            Ми прагнемо допомагати комплексно, а не одноразово.
          </p>
        </div>
      </section>

      {/* Системність і технології */}
      <section className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <IoLockClosed size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Системність і технології
            </h2>
          </div>
          <p className="mt-4 text-[var(--text-muted)]">
            Для підвищення ефективності ми використовуємо:
          </p>
          <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
            {techList.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <IoCheckmarkCircle
                  className="mt-0.5 shrink-0 text-[var(--accent)]"
                  size={20}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[var(--text-muted)]">
            Це дозволяє забезпечити порядок і прозорість.
          </p>
        </div>
      </section>

      {/* Результати діяльності — CTA Telegram */}
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-6 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0088CC]/10 text-[#0088CC]">
              <IoImages size={28} aria-hidden />
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
            Результати діяльності
          </h2>
          <p className="mt-4 text-[var(--text-muted)]">
            Ми регулярно публікуємо фото та звіти у нашому Telegram-каналі.
          </p>
          <a
            href="https://t.me/LegitNadii"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#0088CC] px-8 py-3.5 text-sm font-medium text-white shadow-lg shadow-[#0088CC]/25 transition-all hover:bg-[#0077B5] hover:shadow-[#0088CC]/40"
          >
            <FaTelegram
              className="shrink-0"
              size={20}
              aria-hidden
            />
            Переглянути результати в Telegram
          </a>
        </div>
      </section>

      {/* Як долучитися */}
      <section className="border-b border-[var(--border)] bg-white px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
              <FaHandshake size={28} aria-hidden />
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:text-3xl">
              Як долучитися
            </h2>
          </div>
          <p className="mt-4 text-[var(--text-muted)]">Ви можете:</p>
          <ul className="mt-4 space-y-2.5 text-[var(--text-muted)]">
            {joinList.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <IoCheckmarkCircle
                  className="mt-0.5 shrink-0 text-[var(--accent)]"
                  size={20}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 font-medium text-[var(--foreground)]">
            Разом ми можемо зробити більше.
          </p>
          <Link
            href="/dopomohity"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <FaHandshake size={18} aria-hidden />
            Приєднатися
          </Link>
        </div>
      </section>
    </div>
  );
}
