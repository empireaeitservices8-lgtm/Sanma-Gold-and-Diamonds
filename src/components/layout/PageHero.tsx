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
    <section className="relative flex min-h-[200px] items-center justify-center overflow-hidden border-b border-[#D6C5B3]/60 bg-[#F4E9D7] px-5 py-10 text-center sm:min-h-[240px] sm:py-12 lg:min-h-[270px]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        quality={95}
        priority
        className="object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,242,227,0.86)_0%,rgba(251,242,227,0.55)_55%,rgba(251,242,227,0.30)_100%)]" />

      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#C9A24B]" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5A0F18] sm:text-xs">
            {eyebrow}
          </p>
          <span className="h-px w-8 bg-[#C9A24B]" />
        </div>
        <h1 className="text-4xl leading-[1.08] tracking-tight text-[#1A1412] sm:text-6xl lg:text-[60px]">
          <span className="font-bold">{titleStart}</span>{" "}
          <span className="font-light text-[#5A0F18]">{titleAccent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#3A302C] sm:text-base sm:leading-8">
          {description}
        </p>
      </div>
    </section>
  );
}

