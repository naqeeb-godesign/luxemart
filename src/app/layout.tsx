import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import { StoreHydrator } from "@/components/shared/store-hydrator";
import { DEFAULT_SETTINGS } from "@/data/settings";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: { default: `${DEFAULT_SETTINGS.storeName} | ${DEFAULT_SETTINGS.tagline}`, template: `%s | ${DEFAULT_SETTINGS.storeName}` },
  description: "Jewellery, perfume, watches and gifts, delivered across the United Kingdom.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <StoreHydrator />
        {children}
        <Toaster position="bottom-right" style={{ fontFamily: "inherit" }} />
      </body>
    </html>
  );
}
