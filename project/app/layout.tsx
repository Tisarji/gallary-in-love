import type { Metadata } from "next";
import { ConfigProvider } from "antd";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { DM_Serif_Display, Outfit, Chonburi, Prompt } from "next/font/google"; // Import Google Fonts
import "./globals.css";

const dmSerif = DM_Serif_Display({ 
  weight: "400",
  subsets: ["latin"],
  variable: '--font-dm-serif',
});

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: '--font-outfit',
});

const chonburi = Chonburi({
  weight: "400",
  subsets: ["thai", "latin"],
  variable: '--font-chonburi',
});

const prompt = Prompt({
  weight: ['300', '400', '700'],
  subsets: ["thai", "latin"],
  variable: '--font-prompt',
});

export const metadata: Metadata = {
  title: "Our Love Gallery",
  description: "A gallery of our memories together.",
};

import { BackgroundDecoration } from "./components/BackgroundDecoration";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSerif.variable} ${outfit.variable} ${chonburi.variable} ${prompt.variable}`}>
      <body className={`font-sans antialiased relative ${outfit.className}`}>
        <BackgroundDecoration />
        <AntdRegistry>
          <ConfigProvider
            theme={{
              token: {
                colorPrimary: "#008080",
                colorBgContainer: "rgba(255, 255, 255, 0.8)", // Semi-transparent for glass effect
                fontFamily: "var(--font-outfit), var(--font-prompt), sans-serif",
              },
            }}
          >
            {children}
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
