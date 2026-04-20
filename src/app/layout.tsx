import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "三国行迹：袁绍篇",
  description: "袁绍行迹地图与历史问答 Demo"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
