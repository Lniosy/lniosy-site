import Image from "next/image";
import Link from "next/link";
import { X_FOLLOWERS_AS_OF, X_FOLLOWERS_LABEL, X_URL, profile, referrals, referralGroups } from "@/lib/content";
import { guides } from "@/lib/guides";
import { homeJsonLd } from "@/lib/jsonld";
import { SiteHeader, SiteFooter, Disclaimer } from "@/components/SiteChrome";
import GuideCard from "@/components/GuideCard";
import LegacyHash from "@/components/LegacyHash";
import { HomeReferrals } from "@/components/Referrals";
import { HomeProjects } from "@/components/Projects";
import { Arrow } from "@/components/Icons";
import HeroTitle from "@/components/HeroTitle";
import { InView } from "@/components/motion/in-view";
import { Magnetic } from "@/components/motion/magnetic";
import { Spotlight } from "@/components/motion/spotlight";
import { Tilt } from "@/components/motion/tilt";
import { BorderTrail } from "@/components/motion/border-trail";
import { CountUp } from "@/components/motion/count-up";
import { ShinyText } from "@/components/motion/shiny-text";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const categoryTitle: Record<string, string> = {
  tools: "出海工具",
};
const categoryHint: Record<string, string> = {
  bank: "招行 · Wise · Capital One",
  securities: "BIT 证券",
  crypto: "Bybit · Savo · MEXC · ether.fi",
  tools: "AI / IP / 手机号",
};

export default function Home() {
  return (
    <main id="main" className="relative min-h-dvh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c") }} />
      <LegacyHash />
      <SiteHeader current="/" />

      <div id="top" className="relative z-10 mx-auto max-w-[75rem] px-4 sm:px-8">
        <section className="grid items-stretch gap-4 pb-2 pt-5 lg:grid-cols-[1.55fr_1fr] lg:pt-7">
          <Tilt rotationFactor={4} className="h-full">
            <div className="hero-panel relative flex h-full flex-col px-6 py-7 sm:px-9 sm:py-9 lg:min-h-[440px] lg:pr-[210px]">
              <BorderTrail />
              <Spotlight />
              <p className="relative z-10 font-mono text-xs text-muted">
                <ShinyText>{profile.handle} / {profile.bio}</ShinyText>
              </p>
              <HeroTitle />
              <p className="relative z-10 mt-3 max-w-md text-base leading-7 text-muted">
                美卡 / ITIN、AI 工具和独立开发。
                <br />
                把实战经历写出来，把邀请入口放清楚。
              </p>
              <div className="relative z-10 mt-5 flex flex-col gap-3 sm:flex-row">
                <Magnetic className="inline-flex w-full sm:w-auto">
                  <a href={X_URL} {...ext} className="btn-solid relative inline-flex min-h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-full px-5 text-sm font-bold sm:w-auto">
                    <BorderTrail />
                    在 X 关注我 <Arrow className="h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic className="inline-flex w-full sm:w-auto">
                  <Link href="/guides/" className="btn-ghost inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 text-sm font-bold sm:w-auto">
                    看实战教程
                  </Link>
                </Magnetic>
              </div>
              <div className="relative z-0 mt-6 self-end lg:absolute lg:bottom-5 lg:right-5 lg:mt-0">
                <div className="w-[148px] -rotate-6 rounded-[28px] border border-white/70 bg-surface/80 p-1.5 shadow-[0_18px_40px_#6d4dff33] sm:w-[168px]">
                  <Image src="/avatar.jpg" alt="天才毛球" width={400} height={400} priority className="h-auto w-full object-contain" />
                </div>
              </div>
            </div>
          </Tilt>

          <div className="grid grid-cols-2 gap-4">
            <div className="stat-tile relative col-span-2 grid grid-cols-1 items-start gap-3 overflow-hidden rounded-[28px] px-6 py-6 sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:px-7">
              <BorderTrail />
              <Spotlight />
              <div className="relative z-10">
                <p className="text-[56px] font-extrabold leading-none tracking-[-0.05em] text-ink sm:text-[68px]">
                  <CountUp value={X_FOLLOWERS_LABEL} />
                </p>
                <p className="mt-1 text-lg font-bold text-ink">位 X 关注者</p>
              </div>
              <p className="relative z-10 text-xs leading-5 text-muted">
                {X_FOLLOWERS_AS_OF} 更新
                <br />
                静态快照 · 非实时
              </p>
            </div>
            <a href={X_URL} {...ext} className="texture-card relative flex min-h-[132px] flex-col justify-between p-5">
              <Spotlight />
              <span className="relative z-10 font-mono text-[11px] text-muted">FOLLOW THE JOURNEY</span>
              <span className="relative z-10 text-xl font-extrabold leading-tight">去 X 找我 <Arrow className="inline h-4 w-4" /></span>
            </a>
            <div className="texture-card relative flex min-h-[132px] flex-col justify-between p-5">
              <Spotlight />
              <span className="relative z-10 font-mono text-[11px] text-muted">THE LITTLE BLACK FUZZ</span>
              <span className="relative z-10 text-xl font-extrabold leading-tight">天才毛球<br />不是普通名片。</span>
            </div>
          </div>
        </section>

        <nav aria-label="邀请分类" className="grid grid-cols-2 gap-3 py-6 lg:grid-cols-4">
          {referralGroups.map((g, i) => (
            <Link key={g.id} href={`/referrals/#ref-${g.id}`} className="texture-card relative flex min-h-[84px] items-center gap-3 px-4 py-3">
              <Spotlight size={160} />
              <span className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-copy font-mono text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative z-10 min-w-0">
                <span className="block text-[15px] font-extrabold leading-tight">{categoryTitle[g.id] ?? g.label}</span>
                <span className="mt-0.5 block text-[11px] leading-4 text-muted">{categoryHint[g.id]}</span>
              </span>
            </Link>
          ))}
        </nav>

        <InView delay={0.04}>
          <HomeProjects />
        </InView>

        <InView delay={0.06}>
          <section aria-labelledby="pick-title" className="pb-10">
            <div className="mb-4 flex items-end justify-between gap-3">
              <h2 id="pick-title" className="text-2xl font-black tracking-tight">邀请入口，按需选择。</h2>
              <Link href="/referrals/" className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold underline underline-offset-4">全部 {referrals.length} 张</Link>
            </div>
            <HomeReferrals />
          </section>
        </InView>

        <InView delay={0.08}>
          <section aria-labelledby="guide-title" className="pb-10">
            <div className="mb-4 flex items-end justify-between gap-3">
              <h2 id="guide-title" className="text-2xl font-black tracking-tight">实战教程</h2>
              <Link href="/guides/" className="inline-flex min-h-11 shrink-0 items-center text-sm font-bold underline underline-offset-4">全部教程</Link>
            </div>
            <p className="mb-4 max-w-xl text-sm leading-6 text-muted">正文都在 X。点「去 X 阅读」会在新标签打开原文，不经过站内正文。</p>
            <ul className="grid gap-4 md:grid-cols-2">
              {guides.map((g) => (
                <li key={g.id} className="min-w-0">
                  <GuideCard guide={g} showCover={false} />
                </li>
              ))}
            </ul>
          </section>
        </InView>

        <Disclaimer />
      </div>
      <SiteFooter />
    </main>
  );
}
