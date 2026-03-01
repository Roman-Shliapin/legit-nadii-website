import { IoDocumentText, IoCheckmarkCircle, IoCube } from "react-icons/io5";
import { FaHandshake } from "react-icons/fa6";

const steps = [
  {
    Icon: IoDocumentText,
    title: "Заявка",
    description: "Отримуємо звернення від тих, хто потребує допомоги.",
  },
  {
    Icon: IoCheckmarkCircle,
    title: "Перевірка",
    description: "Перевіряємо потребу та складаємо план допомоги.",
  },
  {
    Icon: IoCube,
    title: "Формування допомоги",
    description: "Збираємо та комплектуємо необхідну допомогу.",
  },
  {
    Icon: FaHandshake,
    title: "Передача",
    description: "Безпосередньо передаємо допомогу тим, хто потребує.",
  },
];

export default function HowWeWork() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--background)] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:mb-12 sm:text-3xl">
          Як ми працюємо
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 md:gap-8 lg:grid-cols-4">
          {steps.map(({ Icon, title, description }, i) => (
            <div key={title} className="flex flex-col items-center text-center">
              <Icon
                className="shrink-0 text-4xl text-[var(--accent)]"
                size={40}
                aria-hidden
              />
              <span className="mt-3 text-sm font-semibold text-[var(--accent)]">
                Крок {i + 1}
              </span>
              <h3 className="mt-1 font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--foreground)]">
                {title}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
