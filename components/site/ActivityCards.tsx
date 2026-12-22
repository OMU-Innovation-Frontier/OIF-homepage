import SiteImage from "@/components/site/SiteImage";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Activity } from "@/lib/activities";
import { arrangeCards } from "@/components/site/cardLayout";

export default function ActivityCards({ entries, eagerFirstRow = false }: { entries: Activity[]; eagerFirstRow?: boolean }) {
  const cards = arrangeCards(entries, (entry) => Boolean(entry.thumbnail ?? entry.cover));
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {cards.map(({ entry: { slug, date, category, title, detail, cover, thumbnail = cover }, layout }, index) => {
        const wide = layout === "wide";
        return (
          <li key={slug} className={layout === "paired" ? undefined : "md:col-span-2"}>
            <Link href={`/activities/${slug}/`} className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white transition hover:border-ink/50 hover:shadow-card ${wide ? "md:flex-row" : ""}`}>
              {thumbnail && (
                <div className={`relative aspect-video bg-muted ${wide ? "md:w-1/2" : ""}`}>
                  <SiteImage
                    src={thumbnail.src} alt={thumbnail.alt} fill
                    sizes="(min-width: 1280px) 550px, (min-width: 768px) 45vw, calc(100vw - 48px)"
                    loading={eagerFirstRow && index < 2 ? "eager" : "lazy"}
                    className={cover && cover.width / cover.height > 16 / 9 ? "object-contain" : "object-cover object-top"}
                  />
                </div>
              )}
              <div className={layout === "text" ? "grid items-center gap-x-8 gap-y-3 p-5 md:grid-cols-[1fr_auto] md:px-6" : "flex flex-1 flex-col p-6"}>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="rounded-full bg-muted px-3 py-1">{category}</span>
                  <span className="font-mono text-ink/65">{date}</span>
                </div>
                <p className={`text-xl font-black leading-snug text-balance ${thumbnail ? "mt-5" : ""}`}>{title}</p>
                <p className={`text-sm leading-loose text-ink/75 ${thumbnail ? "mb-6 mt-3" : ""}`}>{detail}</p>
                <span className={`flex items-center justify-between gap-5 border-t border-line pt-4 text-sm font-bold ${thumbnail ? "mt-auto" : "md:col-start-2 md:row-start-1 md:row-span-3 md:border-t-0 md:pt-0"}`}>
                  詳しく見る <ArrowRight aria-hidden size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
