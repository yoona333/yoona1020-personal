import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: {
    default: "Yoona · AI × Web3 Builder",
    template: "%s · Yoona",
  },
  description:
    "Yoona 的个人品牌官网，记录 AI × Web3、智能合约、区块链前端、Web3 定制化开发项目和真实成长故事。",
  keywords: [
    "Yoona",
    "张欢",
    "AI Web3",
    "Web3 定制化开发",
    "智能合约",
    "DApp 前端",
    "Solidity",
  ],
  authors: [{ name: "Yoona" }],
  openGraph: {
    title: "Yoona · AI × Web3 Builder",
    description:
      "做 Web3 定制化开发的 AI × Web3 女生，写智能合约，也做区块链前端。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const themeScript = `
    try {
      var storedTheme = window.localStorage.getItem("theme");
      var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      var useDark = storedTheme ? storedTheme === "dark" : prefersDark;
      document.documentElement.classList.toggle("dark", useDark);
    } catch (error) {}
  `;

  return (
    <html
      lang="zh-CN"
      className={cn("h-full antialiased", "font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
