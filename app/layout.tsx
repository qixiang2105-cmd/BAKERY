import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "小烤炉 | 手作面包与法式甜点",
  description:
    "小烤炉是一家主打手作面包、法式甜点和精品咖啡的本地烘焙店。每日新鲜出炉，可到店选购或提前预订。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
