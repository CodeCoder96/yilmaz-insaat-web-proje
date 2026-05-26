import Image from "next/image";
import { ButtonLink } from "./button-link";
import { imageBank } from "@/lib/site";

type PageHeroProps = {
  title: string;
  description: string;
  image?: string;
  primaryCta?: { href: string; label: string };
  secondaryCta?: { href: string; label: string };
  compact?: boolean;
};

export function PageHero({
  title,
  description,
  image = imageBank.hero,
  primaryCta,
  secondaryCta,
  compact,
}: PageHeroProps) {
  return (
    <section
      className={
        compact
          ? "relative min-h-[420px] overflow-hidden bg-brand-navy text-white"
          : "relative min-h-[calc(86svh-80px)] overflow-hidden bg-brand-navy text-white"
      }
    >
      <Image
        alt=""
        className="object-cover"
        fill
        priority={!compact}
        sizes="100vw"
        src={image}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,32,51,0.92),rgba(23,32,51,0.64),rgba(23,32,51,0.18))]" />
      <div className="container-page relative flex min-h-[inherit] items-center py-16">
        <div className="max-w-3xl">
          <h1 className="max-w-[330px] break-words font-serif text-[30px] font-semibold leading-[1.1] text-white sm:max-w-[560px] sm:text-[42px] md:max-w-[720px] md:text-[64px]">
            {title}
          </h1>
          <p className="mt-6 max-w-[330px] text-[16px] leading-7 text-white/84 sm:max-w-[560px] md:max-w-2xl md:text-[20px] md:leading-8">
            {description}
          </p>
          {(primaryCta || secondaryCta) && (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              {primaryCta ? (
                <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
              ) : null}
              {secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="light">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
