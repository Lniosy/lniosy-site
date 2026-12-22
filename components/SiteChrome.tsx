"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X_URL, profile } from "@/lib/content";
import { GITHUB_HANDLE, GITHUB_URL } from "@/lib/projects";
import { Arrow } from "./Icons";
import { AnimatedBackground } from "./motion/animated-background";
import { Magnetic } from "./motion/magnetic";
import { BorderTrail } from "./motion/border-trail";
import ThemeToggle from "./theme/ThemeToggle";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const nav = [
  { href: "/referrals/", label: "邀请推荐" },
  { href: "/guides/", label: "精选教程" },
  { href: "/projects/", label: "开源项目" },
  { href: "/friends/", label: "推友友链" },
];

function FollowX({ className }: { className: string }) {
  return (
    <Magnetic className={className}>
      <a href={X_URL} {...ext} className="btn-solid relative inline-flex min-h-11 shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-3.5 text-[13px] font-bold sm:px-4 sm:text-sm">
        <BorderTrail />
        在 X 关注我 <Arrow className="h-3.5 w-3.5" />
      </a>
    </Magnetic>
  );
}

function currentNavId(pathname: string | null, current?: string) {
  const path = current ?? pathname ?? "";
  return nav.find((n) => path === n.href || path.startsWith(n.href))?.href;
}

export function SiteHeader({ current }: { current?: string }) {
  const pathname = usePathname();
  const active = currentNavId(pathname, current);

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-5">
      <a href="#main" className="skip-link">跳到主要内容</a>
      <div className="glass-nav mx-auto flex max-w-[75rem] flex-col gap-2 rounded-[28px] px-3 py-2 md:flex-row md:items-center md:justify-between md:px-4">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2 sm:gap-2.5">
            <Image src="/avatar.jpg" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full ring-2 ring-white/70 dark:ring-white/15" />
            <span className="whitespace-nowrap text-[15px] font-extrabold tracking-tight sm:text-[17px]">
              李天才<span className="hidden font-semibold text-muted lg:inline"> / TianCai</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <FollowX className="inline-flex" />
          </div>
        </div>
        <nav aria-label="主导航" className="flex flex-nowrap items-center gap-2 overflow-x-auto">
          <AnimatedBackground
            defaultValue={active}
            enableHover
            className="rounded-full bg-copy shadow-[inset_0_1px_0_var(--card-highlight)]"
            transition={{ type: "spring", bounce: 0.16, duration: 0.38 }}
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                data-id={n.href}
                aria-current={active === n.href ? "page" : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-2.5 text-[13px] font-bold sm:px-3 sm:text-sm ${active === n.href ? "text-ink" : "text-muted"}`}
              >
                {n.label}
              </Link>
            ))}
          </AnimatedBackground>
          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <FollowX className="inline-flex" />
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Disclaimer() {
  return (
    <p className="texture-card mb-10 px-4 py-3 text-sm leading-6 text-muted">
      说明：本站内容为个人经验分享，不构成任何金融、税务或法律建议。本站不是银行或金融机构；信用卡、ITIN 等申请条件与结果以官方机构为准。部分链接为我的邀请链接。
    </p>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative z-10">
      <div className="mx-auto flex max-w-[75rem] flex-col items-start justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-8">
        <p>李天才 / {profile.mascot} · {profile.handle}</p>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 font-bold">
          {nav.map((n) => <Link key={n.href} href={n.href} className="inline-flex min-h-11 items-center">{n.label}</Link>)}
          <a href={GITHUB_URL} {...ext} className="inline-flex min-h-11 items-center">GitHub {GITHUB_HANDLE}</a>
          <a href={X_URL} {...ext} className="inline-flex min-h-11 items-center">x.com/Lniosytest</a>
        </nav>
      </div>
    </footer>
  );
}

export function PageBg() {
  return null;
}
