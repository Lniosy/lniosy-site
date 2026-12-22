import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL, X_FOLLOWERS_AS_OF, X_FOLLOWERS_LABEL, X_URL } from "@/lib/content";
import { MotionProvider } from "@/components/motion/provider";
import Atmosphere from "@/components/Atmosphere";

const title = "李天才 @Lniosytest｜美卡 ITIN · AI · 独立开发";
const description =
  `李天才（天才毛球）的个人主页：分享我用 ITIN 办美卡的经验、AI 工具实战与独立开发。X 关注者 ${X_FOLLOWERS_LABEL}（${X_FOLLOWERS_AS_OF} 更新，静态标注，非实时）。`;

// Google Search Console「HTML 标记」验证：把 content 值填到环境变量 NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION 或下面常量；空则不输出。
const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "";

const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

export const metadata: Metadata = {
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["李天才", "Lniosytest", "天才毛球", "ITIN", "美卡", "Capital One", "AI", "独立开发"],
  authors: [{ name: "李天才", url: X_URL }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "/",
    siteName: "李天才",
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "天才毛球" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Lniosytest",
    creator: "@Lniosytest",
    title,
    description,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = { themeColor: [
  { media: "(prefers-color-scheme: light)", color: "#eef1ff" },
  { media: "(prefers-color-scheme: dark)", color: "#09090b" },
] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Atmosphere />
        <MotionProvider>{children}</MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
