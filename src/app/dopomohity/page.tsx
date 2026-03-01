import type { Metadata } from "next";
import JoinForm from "./JoinForm";

export const metadata: Metadata = {
  title: "Як допомогти — Легіт Надії",
  description:
    "Приєднайтеся до нас: стати волонтером, підтримати фінансово, поширити інформацію або запропонувати партнерство.",
};

export default function DopomohityPage() {
  return (
    <div className="min-h-screen">
      <section className="border-b border-[var(--border)] bg-[var(--background)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            Приєднатися
          </h1>
          <p className="mt-6 text-[var(--text-muted)]">
            Заповніть форму, і ми зв'яжемося з вами. Разом ми можемо зробити
            більше.
          </p>
          <JoinForm />
        </div>
      </section>
    </div>
  );
}
