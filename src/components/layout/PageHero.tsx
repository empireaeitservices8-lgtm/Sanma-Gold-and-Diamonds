import Image from "next/image";

interface PageHeroProps {
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export default function PageHero({
  eyebrow,
  titleStart,
  titleAccent,
  description,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[170px] items-center justify-center overflow-hidden border-b border-[#D6C5B3]/60 bg-[#2D080D] px-5 py-8 text-center sm:min-h-[240px] sm:py-12 lg:min-h-[270px]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        quality={95}
        priority
        className="object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#240509]/78 via-[#380A11]/68 to-[#240509]/88" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#E2BE68]" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E2BE68] sm:text-xs">
            {eyebrow}
          </p>
          <span className="h-px w-8 bg-[#E2BE68]" />
        </div>
        <h1 className="text-4xl leading-[1.08] tracking-tight sm:text-6xl lg:text-[60px]">
          <span className="font-bold text-white">{titleStart}</span>{" "}
          <span className="font-light text-[#E2BE68]">{titleAccent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
          {description}
        </p>
      </div>
    </section>
  );
}
