"use client";

/* eslint-disable @next/next/no-img-element */
import { goHref, referralPath, referrals as allReferrals, referralGroups, disclosureFor, type Referral } from "@/lib/content";
import CopyBlock from "./CopyBlock";
import { matches, referralText } from "@/lib/search";
import { Arrow, Check } from "./Icons";
import { AnimatedBackground } from "./motion/animated-background";
import { InView } from "./motion/in-view";
import { Spotlight } from "./motion/spotlight";
import { Tilt } from "./motion/tilt";
import { BorderTrail } from "./motion/border-trail";
import { useEffect, useState } from "react";

const sponsored = { target: "_blank", rel: "noopener sponsored" } as const;
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

const stageBg: Record<Referral["visual"], string> = {
  "capital-one": "#8ac2f4",
  wise: "#cdeb91",
  "cmb-visa": "#bca7fa",
  starryblu: "#d9e4ff",
  bit: "#dcf59c",
  bybit: "#ffe19c",
  savo: "#c8f0df",
  mexc: "#d5e4ff",
  plasma: "#e1f5b8",
  etherfi: "#e4dcfb",
  muse: "#d9ccff",
  cliproxy: "#e4dcff",
  ipequal: "#cfeedd",
  antbank: "#9ed9da",
  ifast: "#d8e8ff",
  sofi: "#d7f4f8",
  zabank: "var(--stage-zabank)",
  redpocket: "#ffd5de",
  ronvip: "#d9e9ff",
  airnova: "#cde8ff",
};

/** 中心已经是官方 Logo 时，底部只留一行定位，左上角不再重复品牌名。 */
const stageCaption: Partial<Record<Referral["visual"], string>> = {
  antbank: "银行 · 澳门",
  ifast: "英国 · 银行账户",
  sofi: "银行账户",
  zabank: "银行 · 香港",
  bit: "证券 · 港股 · 美股",
  bybit: "加密 U 卡 · Bybit Card",
  savo: "全球加密 U 卡",
  mexc: "交易所 · 加密 U 卡",
  plasma: "稳定币 Visa 卡",
  etherfi: "加密 U 卡",
  muse: "个人 AI 智能体",
  cliproxy: "跨境网络 · 住宅 IP",
  redpocket: "美国手机号 · 实体 / eSIM",
  airnova: "全球旅行 eSIM",
};

const pillLabel: Record<string, string> = {
  bank: "信用卡 · 银行",
  securities: "证券",
  crypto: "加密 U 卡",
  tools: "出海工具",
};

function StageArt({ r, tall = false }: { r: Referral; tall?: boolean }) {
  const photoH = tall ? "h-[168px]" : "h-[112px]";
  if (r.visual === "capital-one" && r.art && r.art.length > 1) {
    const main = r.art.find((a) => a.src.includes("venture")) ?? r.art[0];
    const rest = r.art.filter((a) => a.src !== main.src).slice(0, 2);
    return (
      <div className={`relative z-[1] ${tall ? "h-[190px] w-[280px]" : "h-[124px] w-[220px]"} max-w-[88%]`}>
        {rest.map((a, i) => (
          <img
            key={a.src}
            src={a.src}
            alt=""
            className={`absolute top-5 w-auto max-w-[58%] rounded-[10px] object-contain shadow-[6px_8px_0_#4c375b1f] ${tall ? "h-[120px]" : "h-[84px]"}`}
            style={{ left: i === 0 ? 0 : undefined, right: i === 1 ? 0 : undefined, transform: `rotate(${i === 0 ? -12 : 10}deg)` }}
          />
        ))}
        <img
          src={main.src}
          alt={main.alt}
          className={`absolute left-1/2 top-0 w-auto max-w-[70%] -translate-x-1/2 -rotate-6 rounded-[10px] object-contain shadow-[8px_10px_0_#4c375b22] ${tall ? "h-[156px]" : "h-[108px]"}`}
        />
      </div>
    );
  }
  const photo = r.art?.[0];
  if (photo) {
    return <img src={photo.src} alt={photo.alt} className={`relative z-[1] w-auto max-w-[78%] -rotate-6 object-contain drop-shadow-[8px_10px_0_#4c375b22] ${photoH}`} />;
  }
  if (r.visual === "wise") {
    return <img src="/cards/wise-card.webp" alt="Wise 借记卡" className={`relative z-[1] w-auto max-w-[70%] -rotate-[10deg] object-contain drop-shadow-[8px_10px_0_#4c375b22] ${tall ? "h-[180px]" : "h-[124px]"}`} />;
  }
  return (
    <div className="relative z-[1] px-6 text-center">
      <p className={`max-w-[15rem] text-balance font-black leading-tight tracking-tight text-[#24203d] ${tall ? "text-4xl" : "text-[26px] sm:text-[30px]"}`}>{r.issuer}</p>
      <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#302b43]/80">{r.category}</p>
    </div>
  );
}

function LogoImg({ src, alt, className, ratio }: { src: string; alt: string; className: string; ratio: string }) {
  return <img src={src} alt={alt} draggable={false} style={{ aspectRatio: ratio }} className={`block max-w-full object-contain ${className}`} />;
}

function CornerMark({ r }: { r: Referral }) {
  if (r.visual === "capital-one") {
    return (
      <span className="logo-chip absolute left-3 top-2.5 z-[2] inline-flex max-w-[52%] items-center rounded-full px-2.5 py-1 shadow-sm">
        <LogoImg src="/logos/capital-one.svg" alt="Capital One" ratio="418 / 150" className="h-5 w-auto" />
      </span>
    );
  }
  if (r.visual === "wise") {
    return <LogoImg src="/logos/wise.svg" alt="Wise" ratio="106 / 24" className="absolute left-3.5 top-3 z-[2] h-4 w-auto" />;
  }
  if (r.visual === "cmb-visa") {
    return <span className="absolute left-4 top-3 z-[2] text-xs font-bold text-[#302b43]">招商银行</span>;
  }
  return null;
}

function CenterMark({ r }: { r: Referral }) {
  const word = "text-[32px] font-black leading-none tracking-tight text-ink";
  if (r.visual === "antbank") {
    return (
      <div className="logo-chip relative z-[1] flex max-w-[92%] items-center justify-center rounded-2xl px-5 py-3.5 shadow-sm">
        <LogoImg src="/logos/antbank.svg" alt="蚂蚁银行（澳门）" ratio="290 / 26" className="h-auto max-h-7 w-auto" />
      </div>
    );
  }
  if (r.visual === "ifast") {
    return <LogoImg src="/logos/ifast.svg" alt="iFAST Global Bank" ratio="91.135 / 44" className="relative z-[1] h-14 w-auto max-w-[88%]" />;
  }
  if (r.visual === "sofi") {
    return <LogoImg src="/logos/sofi.svg" alt="SoFi" ratio="84 / 24" className="relative z-[1] h-10 w-auto max-w-[88%]" />;
  }
  if (r.visual === "zabank") {
    return (
      <div className="relative z-[1] flex max-w-[92%] items-center gap-3">
        <LogoImg src="/logos/zabank.svg" alt="" ratio="1 / 1" className="h-12 w-12 shrink-0" />
        <span className={word}>ZA Bank</span>
      </div>
    );
  }
  if (r.visual === "bit") {
    return <LogoImg src="/logos/bit.svg" alt="BIT" ratio="48 / 24" className="relative z-[1] h-11 w-auto" />;
  }
  if (r.visual === "bybit") {
    return (
      <div className="relative z-[1] flex max-w-[92%] items-center justify-center rounded-2xl bg-[#1b182e] px-6 py-3.5 shadow-sm">
        <LogoImg src="/logos/bybit-light.svg" alt="Bybit" ratio="362 / 146" className="h-9 w-auto" />
      </div>
    );
  }
  if (r.visual === "savo") {
    return (
      <div className="relative z-[1] flex max-w-[92%] items-center gap-3">
        <LogoImg src="/logos/savo.svg" alt="" ratio="1 / 1" className="h-12 w-12 shrink-0" />
        <span className={word}>Savo</span>
      </div>
    );
  }
  if (r.visual === "mexc") {
    return <LogoImg src="/logos/mexc.svg" alt="MEXC" ratio="355 / 64" className="relative z-[1] h-10 w-auto max-w-[88%]" />;
  }
  if (r.visual === "plasma") {
    return <LogoImg src="/logos/plasma.svg" alt="Plasma" ratio="120 / 28" className="relative z-[1] h-10 w-auto max-w-[88%]" />;
  }
  if (r.visual === "etherfi") {
    return <LogoImg src="/logos/etherfi.svg" alt="ether.fi" ratio="1 / 1" className="relative z-[1] h-20 w-20" />;
  }
  if (r.visual === "muse") {
    return (
      <div className="relative z-[1] flex max-w-[92%] items-center gap-3">
        <span className="logo-chip grid h-[68px] w-[68px] shrink-0 place-items-center rounded-2xl shadow-sm">
          <LogoImg src="/logos/muse.svg" alt="" ratio="1 / 1" className="h-11 w-11" />
        </span>
        <span className={word}>Muse</span>
      </div>
    );
  }
  if (r.visual === "cliproxy") {
    return (
      <div className="relative z-[1] flex max-w-[92%] items-center justify-center rounded-2xl bg-[#1b182e] px-5 py-3 shadow-sm">
        <LogoImg src="/logos/cliproxy-light.svg" alt="CliProxy" ratio="173 / 41" className="h-8 w-auto" />
      </div>
    );
  }
  if (r.visual === "redpocket") {
    return (
      <div className="logo-chip relative z-[1] flex max-w-[92%] items-center justify-center rounded-2xl px-5 py-3 shadow-sm">
        <LogoImg src="/logos/redpocket.png" alt="RedPocket" ratio="350 / 106" className="h-11 w-auto" />
      </div>
    );
  }
  if (r.visual === "airnova") {
    return (
      <div className="relative z-[1] flex max-w-[92%] items-center gap-3">
        <LogoImg src="/logos/airnova.png" alt="" ratio="561 / 570" className="h-11 w-auto shrink-0" />
        <span className={word}>Airnova</span>
      </div>
    );
  }
  if (r.visual === "ipequal") {
    return (
      <div className="relative z-[1] flex max-w-[90%] flex-col items-center text-center">
        <p className="text-[34px] font-black leading-none tracking-tight text-ink">IPEqual</p>
        <p className="mt-2.5 text-xs font-semibold text-ink">EqualDCDN · 住宅 IP</p>
      </div>
    );
  }
  return (
    <div className="relative z-[1] px-6 text-center">
      <p className="text-[30px] font-black leading-tight tracking-tight text-ink">{r.issuer}</p>
      <p className="mt-2 text-xs font-semibold text-ink/80">{r.category}</p>
    </div>
  );
}

function CardVisual({ r, tall = false }: { r: Referral; tall?: boolean }) {
  const photo = r.visual === "capital-one" || r.visual === "wise" || r.visual === "cmb-visa";
  const caption = stageCaption[r.visual];
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${caption ? "pb-8" : ""} ${tall ? "h-full min-h-[240px]" : "h-[168px] shrink-0"}`}
      style={{ background: stageBg[r.visual] }}
    >
      <span aria-hidden className="pointer-events-none absolute -right-8 -top-10 h-36 w-36 rounded-full border-[22px] border-white/45" />
      <CornerMark r={r} />
      {photo ? <StageArt r={r} tall={tall} /> : <CenterMark r={r} />}
      {caption ? <p className="absolute inset-x-3 bottom-3 z-[2] text-center text-xs font-semibold text-ink">{caption}</p> : null}
    </div>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5 text-sm leading-6 text-ink">
          <Check className="mt-1 h-4 w-4 shrink-0" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function ReferralCard({ r, delay = 0 }: { r: Referral; delay?: number }) {
  return (
    <InView delay={delay} className="h-full">
    <article id={`referral-${r.id}`} className="texture-card relative flex h-full min-w-0 scroll-mt-28 flex-col">
      <BorderTrail />
      <Spotlight />
      <a href={goHref(r.id)} {...sponsored} aria-label={`${r.title}（邀请链接）`} className="relative z-10 block">
        <CardVisual r={r} />
      </a>
      <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-muted">{r.category}</p>
          <a href={referralPath(r)} className="inline-flex min-h-11 shrink-0 items-center text-xs font-bold">详情</a>
        </div>
        <h3 className="text-xl font-extrabold leading-snug tracking-tight">{r.title}</h3>
        <p className="line-clamp-2 min-h-[3rem] text-sm leading-6 text-muted">{r.tagline}</p>
        <CopyBlock r={r} />
        {r.guide && (
          <a href={r.guide.href} {...(r.guide.href.startsWith("http") ? ext : {})} className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">
            {r.guide.label}
          </a>
        )}
        <div className="mt-auto flex flex-col gap-3">
          <a href={goHref(r.id)} {...sponsored} className="btn-solid inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold">
            {r.cta} <Arrow className="h-4 w-4" />
          </a>
          {r.footnote ? <p className="text-xs leading-6 text-muted">{r.footnote}</p> : null}
        </div>
      </div>
    </article>
    </InView>
  );
}

export function HomeReferrals() {
  const want = ["cmb-visa", "capital-one", "wise"];
  const items = want.flatMap((id) => {
    const found = allReferrals.find((x) => x.id === id);
    return found ? [found] : [];
  });
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-3">
      {items.map((r, i) => <ReferralCard key={r.id} r={r} delay={i * 0.05} />)}
    </div>
  );
}

export function SingleReferral({ r }: { r: Referral }) {
  return (
    <div>
      <article className="grid items-stretch gap-4 lg:grid-cols-2">
        <Tilt rotationFactor={5} className="h-full">
          <div className="texture-card relative h-full overflow-hidden lg:h-full">
            <BorderTrail />
            <Spotlight size={260} />
            <div className="relative z-10 h-full">
              <CardVisual r={r} tall />
            </div>
          </div>
        </Tilt>
        <div className="texture-card flex min-w-0 flex-col gap-4 p-5 sm:p-7">
          <p className="text-xs font-bold text-muted">{r.category}</p>
          <h1 className="text-[28px] font-black leading-tight tracking-tight sm:text-[34px]">{r.title}</h1>
          <p className="text-base leading-7 text-muted">{r.tagline}</p>
          <Points items={r.points} />
          {r.tiers && (
            <ol className="space-y-2">
              {r.tiers.map((t, i) => (
                <li key={t.when} className="rounded-2xl bg-copy px-3 py-2 text-sm leading-6">
                  <p className="font-mono text-[11px] font-bold text-muted">{i + 1}. {t.when}</p>
                  <p className="font-bold">{t.reward}</p>
                  {t.valueHint && <p className="text-xs text-muted">{t.valueHint}</p>}
                  {t.note && <p className="text-xs text-muted">{t.note}</p>}
                </li>
              ))}
            </ol>
          )}
          {r.feeHighlight && (
            <div className="rounded-2xl bg-[#fff8d8] px-3 py-2 text-sm leading-6">
              <p className="text-xs font-bold">{r.feeHighlight.title}</p>
              {r.feeHighlight.lines.map((l) => <p key={l}>{l}</p>)}
            </div>
          )}
          {r.abilities && (
            <ul className="flex flex-wrap gap-1.5">
              {r.abilities.map((a) => <li key={a} className="rounded-full bg-copy px-2.5 py-1 text-xs font-semibold">{a}</li>)}
            </ul>
          )}
          <CopyBlock r={r} />
          <a href={goHref(r.id)} {...sponsored} className="btn-solid inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold">
            {r.cta} <Arrow className="h-4 w-4" />
          </a>
          {r.guide && (
            <a href={r.guide.href} {...(r.guide.href.startsWith("http") ? ext : {})} className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">
              {r.guide.label}
            </a>
          )}
          {r.story && r.story.href !== r.guide?.href && (
            <a href={r.story.href} {...ext} className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">
              {r.story.label}
            </a>
          )}
        </div>
      </article>
      <aside className="texture-card mt-4 px-5 py-4 text-sm leading-6 text-muted">
        {r.footnote && <p>{r.footnote}</p>}
        <p className={r.footnote ? "mt-2" : ""}>{disclosureFor(r)}</p>
        <p className="mt-2">本站不是银行或金融机构。申请条件、费用和结果以官方机构为准。个人经验不构成税务或法律建议。</p>
      </aside>
    </div>
  );
}

function groupFromHash() {
  if (typeof window === "undefined") return referralGroups[0]?.id ?? "bank";
  const hash = window.location.hash.replace("#ref-", "");
  return referralGroups.some((g) => g.id === hash) ? hash : (referralGroups[0]?.id ?? "bank");
}

export default function Referrals({ q = "" }: { q?: string }) {
  const referrals = q.trim() ? allReferrals.filter((r) => matches(referralText(r), q)) : allReferrals;
  const [activeGroup, setActiveGroup] = useState<string>(referralGroups[0]?.id ?? "bank");

  useEffect(() => {
    const sync = () => setActiveGroup(groupFromHash());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <section id="referrals" aria-label="邀请推荐" className="scroll-mt-28 pb-4">
      <nav aria-label="邀请分类" className="mb-5">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          <AnimatedBackground
            defaultValue={activeGroup}
            enableHover
            className="rounded-full bg-copy"
            transition={{ type: "spring", bounce: 0.16, duration: 0.38 }}
          >
            {referralGroups.map((g, i) => {
              const count = referrals.filter((r) => r.group === g.id).length;
              return (
                <a
                  key={g.id}
                  href={`#ref-${g.id}`}
                  data-id={g.id}
                  title={g.label}
                  onClick={() => setActiveGroup(g.id)}
                  className="flex min-h-11 w-full items-center gap-2 rounded-full border border-line bg-surface/80 px-3"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-copy font-mono text-[11px] font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1 text-sm font-bold leading-tight">{pillLabel[g.id] ?? g.label}</span>
                  <span className="ml-auto font-mono text-[11px] text-muted">{count}</span>
                </a>
              );
            })}
          </AnimatedBackground>
        </div>
      </nav>

      {referralGroups.map((g) => {
        const items = referrals.filter((r) => r.group === g.id);
        if (!items.length) return null;
        return (
          <div key={g.id} id={`ref-${g.id}`} className="mb-8 scroll-mt-28">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-extrabold">{g.label}</h2>
              <span className="font-mono text-xs text-muted">{items.length}</span>
            </div>
            <div className={`grid items-stretch gap-4 md:grid-cols-2 ${items.length >= 3 && items.length % 3 !== 1 ? "xl:grid-cols-3" : ""}`}>
              {items.map((r, i) => <ReferralCard key={r.id} r={r} delay={Math.min(i, 5) * 0.04} />)}
            </div>
          </div>
        );
      })}
    </section>
  );
}
