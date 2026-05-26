import { cn } from "@/lib/utils";

type SectionProps = {
  title?: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  id?: string;
  inverted?: boolean;
};

export function Section({
  title,
  intro,
  children,
  className,
  contentClassName,
  id,
  inverted,
}: SectionProps) {
  return (
    <section className={cn("section-pad", className)} id={id}>
      <div className={cn("container-page", contentClassName)}>
        {(title || intro) && (
          <div className="mb-10 max-w-3xl">
            {title ? (
              <h2
                className={cn(
                  "font-serif text-[32px] font-semibold leading-[1.15] md:text-[46px]",
                  inverted ? "text-white" : "text-brand-navy",
                )}
              >
                {title}
              </h2>
            ) : null}
            {intro ? (
              <p
                className={cn(
                  "mt-4 text-[17px] leading-8",
                  inverted ? "text-white/76" : "text-brand-muted",
                )}
              >
                {intro}
              </p>
            ) : null}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
