import type { Metadata, Viewport } from "next";
import { Dancing_Script, Raleway, Work_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans" });
const raleway = Raleway({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-raleway" });
const dancing = Dancing_Script({ subsets: ["latin"], variable: "--font-dancing" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.saiawellness.co"),
  title: {
    default: "SAIA Wellness | Reformer Pilates & Boutique Gym in Bali",
    template: "%s | SAIA Wellness",
  },
  description:
    "SAIA Wellness Bali: Reformer Pilates and a boutique gym in Renon, Umalas, Gatsu and Jimbaran.",
  openGraph: {
    title: "SAIA Wellness Bali",
    description: "Pilates and Gym in Bali. You deserve quality.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbded5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${raleway.variable} ${dancing.variable}`}
    >
      <body className="flex min-h-svh flex-col">
        <MotionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
