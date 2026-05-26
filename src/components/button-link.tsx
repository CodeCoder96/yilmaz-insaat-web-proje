import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "ghost";
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: ButtonLinkProps) {
  const classes = cn(
    "focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-[6px] px-5 py-3 text-[15px] font-semibold transition",
    variant === "primary" &&
      "bg-brand-accent text-white shadow-[0_14px_36px_rgba(23,32,51,0.18)] hover:bg-[#a37a3d]",
    variant === "secondary" &&
      "border border-brand-navy/18 bg-white text-brand-navy hover:border-brand-accent hover:text-brand-accent",
    variant === "light" &&
      "border border-white/36 bg-white text-brand-navy hover:bg-brand-stone",
    variant === "ghost" &&
      "text-brand-navy hover:bg-brand-stone/70",
    className,
  );

  if (external) {
    return (
      <a className={classes} href={href} rel="noreferrer" target="_blank">
        {children}
        <ArrowRight aria-hidden="true" size={17} />
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
      <ArrowRight aria-hidden="true" size={17} />
    </Link>
  );
}
