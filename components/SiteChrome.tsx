"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X_URL, profile } from "@/lib/content";
import { GITHUB_HANDLE, GITHUB_URL } from "@/lib/projects";
import { Arrow } from "./Icons";
import { AnimatedBackground } from "./motion/animated-background";
import { Magnetic } from "./motion/magnetic";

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
      <a href={X_URL} {...ext} className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 text-[13px] font-bold text-white sm:px-4 sm:text-sm">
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
    <header className="sticky top-0 z-30 bg-paper/90 backdrop-blur-md">
      <a href="#main" className="skip-link">跳到主要内容</a>
      <div className="mx-auto flex max-w-[75rem] flex-col gap-1 px-4 py-2.5 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5">
            <Image src="/avatar.jpg" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full" />
            <span className="truncate whitespace-nowrap text-[15px] font-extrabold tracking-tight sm:text-[17px]">
              李天才 <span className="font-semibold text-muted">/ TianCai</span>
            </span>
          </Link>
          <FollowX className="inline-flex md:hidden" />
        </div>
        <nav aria-label="主导航" className="flex flex-nowrap items-center">
          <AnimatedBackground
            defaultValue={active}
            enableHover
            className="rounded-full bg-white shadow-[var(--shadow-raised)]"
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
          <FollowX className="hidden md:inline-flex" />
        </nav>
      </div>
    </header>
  );
}

export function Disclaimer() {
  return (
    <p className="mb-10 rounded-3xl bg-white px-4 py-3 text-sm leading-6 text-muted shadow-[var(--shadow-raised)]">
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
