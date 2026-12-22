import type { Metadata } from "next";
import SiteImage from "@/components/site/SiteImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { activities } from "@/lib/activities";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return activities.map(({ slug }) => ({ slug }));
}

async function getActivity({ params }: Props) {
  const { slug } = await params;
  return activities.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await getActivity(props);
  return {
    title: entry.title,
    description: entry.detail,
    alternates: { canonical: `https://oif-ai.com/activities/${entry.slug}/` },
  };
}

export default async function ActivityPage(props: Props) {
  const entry = await getActivity(props);
  const posters = entry.items.flatMap(({ title, poster }, index) =>
    poster ? [{ ...poster, title, id: "poster-" + (index + 1) }] : [],
  );
  return (
    <article className={posters.length ? "mx-auto max-w-6xl px-6 py-10 md:px-12 md:py-16" : "mx-auto max-w-4xl px-6 py-10 md:px-12 md:py-16"}>
      <div className="mx-auto max-w-3xl">
      <Link href="/activities/" className="text-sm font-bold hover:underline">← 活動一覧</Link>
      <header className="py-10 md:py-14">
        <p className="flex flex-wrap items-center gap-4 text-sm font-bold">
          <span className="rounded-full bg-ink px-4 py-1 text-white">{entry.category}</span>
          <span className="font-mono">{entry.date}</span>
        </p>
        <h1 className="mt-5 text-balance text-3xl font-black leading-tight md:text-5xl">{entry.title}</h1>
        <p className="mt-6 leading-loose text-ink/75 md:text-lg">{entry.detail}</p>
        {entry.cover && (
          <figure className="mx-auto mt-8" style={{ maxWidth: entry.cover.width }}>
            <SiteImage src={entry.cover.src} alt={entry.cover.alt} width={entry.cover.width} height={entry.cover.height}
              loading="eager" fetchPriority="high" sizes="(min-width: 864px) 768px, calc(100vw - 48px)" className="h-auto w-full rounded-2xl" />
            <figcaption className="mt-3 text-sm leading-relaxed text-ink/70">{entry.cover.caption}</figcaption>
          </figure>
        )}
        {entry.reference && (
          <a href={entry.reference.href} className="mt-4 block text-center text-sm font-bold underline underline-offset-4">{entry.reference.label} ↗</a>
        )}
      </header>
      {entry.items.map((item, index) => (
        <section key={item.title} className={item.images?.length ? "grid items-center gap-6 border-t border-line py-9 md:grid-cols-2" : "border-t border-line py-9"}>
          <div>
            {item.date && <p className="mb-3 text-sm font-bold text-ink/60">{item.date}</p>}
            <h2 className="text-xl font-black md:text-2xl">{item.title}</h2>
            <p className="mt-4 leading-loose text-ink/80">{item.description}</p>
            {item.poster && (
              <a href={"#poster-" + (index + 1)} className="mt-4 block w-fit text-sm font-semibold underline underline-offset-4">展示ポスターを見る ↓</a>
            )}
            {item.links?.map((link) => (
              <a key={link.href} href={link.href} className="mt-4 block w-fit font-bold underline underline-offset-4">{link.label} →</a>
            ))}
          </div>
          {item.images?.length ? (
            <div className="grid gap-3">
              {item.images.map((image, imageIndex) => (
                <figure key={image.src}>
                  <a href={image.src} className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                    <SiteImage src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 372px, calc(100vw - 48px)"
                      loading={!entry.cover && index === 0 && imageIndex === 0 ? "eager" : "lazy"} className="object-contain" />
                  </a>
                  {image.caption && <figcaption className="mt-1.5 text-xs text-ink/65">{image.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : null}
        </section>
      ))}
      </div>
      {posters.length > 0 && (
        <section aria-labelledby="posters-heading" className="border-t border-line py-10">
          <h2 id="posters-heading" className="text-2xl font-black md:text-3xl">展示ポスター</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/75">画像を押すと拡大できます。</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4">
            {[...posters.filter((item) => item.height >= item.width), ...posters.filter((item) => item.height < item.width)].map((poster) => {
              const wide = poster.width > poster.height;
              return (
                <li key={poster.src} id={poster.id} className={wide ? "col-span-2 mx-auto w-full max-w-2xl scroll-mt-24 lg:col-start-2" : "min-w-0 scroll-mt-24"}>
                  <figure>
                    <a href={poster.src} aria-label={poster.title + "のポスターを拡大"} className="block overflow-hidden rounded-xl border border-line bg-white transition hover:border-ink/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                      <SiteImage src={poster.src} alt={poster.alt} width={poster.width} height={poster.height}
                        sizes={wide ? "(min-width: 768px) 672px, calc(100vw - 48px)" : "(min-width: 1024px) 246px, calc(50vw - 32px)"}
                        className="block h-auto w-full" />
                    </a>
                    <figcaption className="mt-2.5 break-words text-sm font-semibold leading-snug">
                      {poster.title}
                      {poster.caption === "展示ポスター（共有版）" && <span className="mt-1 block text-xs font-normal text-ink/65">共有版</span>}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <div className="mx-auto max-w-3xl border-t border-line pt-8">
        <Link href="/activities/" className="font-bold hover:underline">← 活動一覧に戻る</Link>
      </div>
    </article>
  );
}
