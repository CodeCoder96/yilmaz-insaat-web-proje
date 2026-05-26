import type { FAQ } from "@/lib/data";

export function FAQList({ items }: { items: FAQ[] }) {
  return (
    <div className="grid gap-3">
      {items.map((item) => (
        <details
          className="group rounded-[8px] border border-brand-border bg-white p-5 open:border-brand-accent"
          key={item.question}
        >
          <summary className="cursor-pointer list-none text-[16px] font-semibold text-brand-navy">
            {item.question}
          </summary>
          <p className="mt-3 text-[15px] leading-7 text-brand-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
