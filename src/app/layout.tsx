import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://touseef-amjad.vercel.app"),
  title: "Touseef Amjad — Senior React Native Developer",
  description:
    "Cross-platform mobile developer building production-ready apps with React Native, Expo, Flutter and Firebase. Based in Islamabad, Pakistan.",
  openGraph: {
    title: "Touseef Amjad — Senior React Native Developer",
    description:
      "Production-ready mobile apps with React Native, Expo, Flutter and Firebase.",
    images: ["/touseef.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="grain min-h-full">{children}</body>
    </html>
  );
}
