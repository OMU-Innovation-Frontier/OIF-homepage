import type { Metadata } from "next";
import SiteImage from "@/components/site/SiteImage";
import Link from "next/link";
import ActivityCards from "@/components/site/ActivityCards";
import { arrangeCards } from "@/components/site/cardLayout";
import { activities, readingGroups } from "@/lib/activities";
import { achievements } from "@/lib/achievements";
import { projects } from "@/lib/projects";
import { pastSessions } from "@/lib/archive";
import { ltEvents } from "@/lib/lt-events";

export const metadata: Metadata = {
  title: "活動",
  description: "大阪公立大学の OIF がイベントで発表した作品や、メンバーが開いた講座、勉強会の資料を紹介します。",
  alternates: { canonical: "https://oif-ai.com/activities/" },
};

const sections = [
  { id: "events", title: "登壇・大会・出展" },
  { id: "projects", title: "開発" },
  { id: "sessions", title: "LT会" },
  { id: "workshops", title: "ハンズオン" },
  { id: "reading", title: "輪講" },
];

export default function ActivitiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
      <header className="grid items-center gap-8 py-10 md:grid-cols-2 md:py-16">
        <div>
          <h1 className="text-5xl font-black md:text-6xl">活動</h1>
          <p className="mt-6 max-w-md leading-loose text-ink/75 md:text-lg">
            学園祭でアプリを展示したり、地域のイベントで AI の使い方を教えたり。OIF のメンバーがつくったものや、発表の様子を紹介します。
          </p>
          <nav aria-label="活動の目次" className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold">
            {sections.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="border-b border-ink pb-1 hover:text-ink/65">{title} ↓</a>
            ))}
          </nav>
        </div>
        <figure>
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <SiteImage src="/images/lt/lt1-02.webp" alt="第1回 LT会で形式ニューロンについて発表する様子" fill loading="eager" fetchPriority="high" sizes="(min-width: 1280px) 544px, (min-width: 768px) 45vw, calc(100vw - 48px)" className="object-cover object-[center_58%]" />
          </div>
          <figcaption className="mt-2 text-right text-xs text-ink/65">2026.07.01　中百舌鳥キャンパスでの第1回 LT会</figcaption>
        </figure>
      </header>
      <section id="events" className="scroll-mt-16 border-t border-line py-10 md:py-14">
        <h2 className="mb-7 text-2xl font-black md:text-3xl">登壇・大会・出展</h2>
        <ActivityCards entries={activities} eagerFirstRow />
      </section>
      <section id="projects" className="scroll-mt-16 border-t border-line py-10 md:py-14">
        <h2 className="mb-7 text-2xl font-black md:text-3xl">メンバーの開発プロジェクト</h2>
        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}/`} className="group rounded-2xl border border-line p-5 hover:border-ink/40">
              {project.image && (
                <div className="relative mb-4 aspect-video overflow-hidden rounded-xl border border-line">
                  <SiteImage src={project.image} alt="" fill sizes="(min-width: 1280px) 504px, (min-width: 768px) 41vw, calc(100vw - 90px)" className={project.showFullImage ? "object-contain" : "object-cover object-top transition-transform group-hover:scale-105"} />
                </div>
              )}
              <p className="mb-2 text-xs font-bold text-ink/65">{project.status}</p>
              <h3 className="text-lg font-black group-hover:underline">{project.name} →</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{project.tagline}</p>
              {!project.image && <p className="mt-4 text-sm leading-loose">{project.summary}</p>}
            </Link>
          ))}
        </div>
      </section>
      <section id="sessions" className="scroll-mt-16 border-t border-line py-10 md:py-14">
        <h2 className="mb-4 text-2xl font-black md:text-3xl">LT会（ライトニングトーク）</h2>
        <p className="mb-5 leading-loose">最近気になった技術や自分でつくったものを短く発表し、参加者と話し合います。</p>
        <ul className="divide-y divide-line">
          {ltEvents.map((event) => (
            <li key={event.slug} className="grid gap-5 py-7 md:grid-cols-3 md:gap-9">
              <div className={event.photos.length ? "md:col-span-2" : "md:col-span-3"}>
                <time className="text-sm font-bold text-ink/65" dateTime={event.date}>{event.dateLabel}</time>
                <h3 className="mt-2 text-xl font-black">{event.title}</h3>
                {event.place && <p className="mt-1 text-sm text-ink/65">{event.place}</p>}
                <p className="mt-3 leading-loose">{event.summary}</p>
                {event.talks.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-4 text-sm">
                    <span className="font-bold">発表資料</span>
                    {event.talks.map((talk) => talk.slideUrl ? (
                      <a key={talk.title} href={talk.slideUrl} className="underline underline-offset-4">{talk.title} ↗</a>
                    ) : <span key={talk.title}>{talk.title}</span>)}
                  </div>
                )}
              </div>
              {event.photos[0] && (
                <a href={event.photos[0].src} className="relative block aspect-video w-full self-center overflow-hidden rounded-xl bg-muted">
                  <SiteImage src={event.photos[0].src} alt={event.photos[0].alt} fill sizes="(min-width: 1280px) 350px, (min-width: 768px) 28vw, calc(100vw - 48px)" className={event.slug === "lt-2026-07-01" ? "object-cover object-[center_72%]" : "object-cover object-[center_38%]"} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section id="workshops" className="scroll-mt-16 border-t border-line py-10 md:py-14">
        <h2 className="text-2xl font-black md:text-3xl">ハンズオン・ワークショップ</h2>
        <p className="mt-4 leading-loose">参加者が自分のパソコンで AI を動かしながら学ぶ体験会です。</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {arrangeCards(pastSessions, (session) => Boolean(session.image)).map(({ entry: session, layout }) => (
            <article key={session.date} className={`overflow-hidden rounded-2xl border border-line ${layout === "paired" ? "" : "md:col-span-2"} ${layout === "wide" ? "md:grid md:grid-cols-2 md:items-center" : ""}`}>
              {session.image && (
                <div className="relative aspect-video">
                  <SiteImage src={session.image} alt={session.imageAlt ?? ""} fill sizes="(min-width: 1280px) 560px, (min-width: 768px) 45vw, calc(100vw - 48px)" className="object-cover" />
                </div>
              )}
              <div className={layout === "text" ? "grid items-center gap-x-8 gap-y-3 p-5 md:grid-cols-[1fr_auto] md:px-6" : "p-6"}>
                <p className="font-mono text-xs">{session.date}</p>
                <h3 className={`text-lg font-black ${session.image ? "mt-3" : ""}`}>{session.title}</h3>
                <p className={`text-sm leading-loose text-ink/75 ${session.image ? "mt-2" : ""}`}>{session.description}</p>
                {session.materialHref && <a href={session.materialHref} className={`inline-block text-sm font-bold underline underline-offset-4 ${session.image ? "mt-4" : "md:col-start-2 md:row-start-1 md:row-span-3"}`}>{session.materialLabel} ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section id="reading" className="scroll-mt-16 border-t border-line py-10 md:py-14">
        <h2 className="text-2xl font-black md:text-3xl">輪講</h2>
        <p className="mt-4 leading-loose">技術書を分担して読み、担当者が図や式を使って説明します。その場で解決しなかった疑問は、後から資料やメモで振り返ります。</p>
        <div className="mt-7 space-y-6">
          {readingGroups.map((group) => (
            <article key={group.title} className="rounded-2xl bg-muted p-6">
              <p className="text-xs font-bold text-ink/65">{group.start} 開始</p>
              <h3 className="mt-3 text-lg font-black">{group.title}</h3>
              <p className="mt-3 text-sm leading-loose">{group.description}</p>
              {group.photos && (
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {group.photos.map((photo) => (
                    <a key={photo.src} href={photo.src}>
                      <SiteImage src={photo.src} alt={photo.alt} width={1080} height={615} sizes="(min-width: 1280px) 526px, (min-width: 640px) 43vw, calc(100vw - 96px)" className="aspect-video w-full rounded-xl object-cover" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-line py-10 md:py-14">
        <h2 className="text-2xl font-black md:text-3xl">講座・資格・執筆</h2>
        <div className="mt-5 divide-y divide-line">
          {achievements.map((entry) => (
            <div key={entry.title} className="grid gap-2 py-4 md:grid-cols-3 md:gap-8">
              <h3 className="font-bold">{entry.title}</h3>
              <p className="text-sm leading-loose text-ink/75 md:col-span-2">{entry.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
