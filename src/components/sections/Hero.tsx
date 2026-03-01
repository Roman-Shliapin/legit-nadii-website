import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:py-24">
      <Image
        src="/hero-v2.png"
        alt=""
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-black/30"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h1 className="font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
          Легіт Надії
        </h1>
        <p className="mt-3 text-lg italic text-white/90 sm:mt-4 sm:text-xl md:text-2xl">
          Теплий подих підтримки там, де його потребують найбільше.
        </p>
        <p className="mt-4 text-sm text-white/80 sm:mt-6 sm:text-base">
          Громадська організація, що допомагає людям у складних обставинах.
          Гуманітарна допомога, підтримка сімей, дитячі табори.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
          <Link
            href="/dopomohity"
            className="w-full rounded-full bg-[var(--accent)] px-6 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] sm:w-auto"
          >
            Допомогти
          </Link>
          <Link
            href="/pro-nas"
            className="w-full rounded-full border border-white/60 px-6 py-3 text-center text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
          >
            Дізнатися більше
          </Link>
        </div>
      </div>
    </section>
  );
}
