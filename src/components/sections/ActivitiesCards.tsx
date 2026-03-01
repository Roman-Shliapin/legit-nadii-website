import Link from "next/link";
import { FaHandshake } from "react-icons/fa6";
import { TbCampfire } from "react-icons/tb";
import { IoPeople, IoHeart } from "react-icons/io5";

const cards = [
  {
    Icon: FaHandshake,
    title: "Гуманітарна допомога",
    description: "Збір та розподіл допомоги, підтримка сімей, співпраця з міжнародними партнерами.",
    href: "/diyalnist#gumanitarna",
  },
  {
    Icon: TbCampfire,
    title: "Літні табори",
    description: "Дитячі та молодіжні табори, духовно-моральне виховання, безпечне середовище.",
    href: "/diyalnist#tabori",
  },
  {
    Icon: IoPeople,
    title: "Підтримка сімей",
    description: "Допомога переселенцям, соціальна та консультаційна підтримка.",
    href: "/diyalnist#simyi",
  },
  {
    Icon: IoHeart,
    iconClassName: "text-[#3498DB]",
    title: "Волонтерство",
    description: "Приєднуйтесь до команди тих, хто несе допомогу туди, де вона потрібна.",
    href: "/dopomohity",
  },
];

export default function ActivitiesCards() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 text-center font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--foreground)] sm:mb-10 sm:text-3xl">
          Наші напрями
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {cards.map(({ Icon, title, description, href, iconClassName }) => (
            <Link
              key={title}
              href={href}
              className="group rounded-2xl border border-[var(--border)] bg-white p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-[var(--accent)]/30 hover:shadow-md sm:p-6"
            >
              <Icon
                className={`shrink-0 text-3xl ${iconClassName ?? "text-[var(--accent)]"}`}
                size={32}
                aria-hidden
              />
              <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]">
                {title}
              </h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
