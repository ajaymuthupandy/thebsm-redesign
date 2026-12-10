import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Bangalore School of Music & Fine Arts",
  description:
    "Western classical, jazz and contemporary music education in Bangalore since 1987. Building Bridges. Crossing Oceans.",
  icons: { icon: "/img/logo-sm.png" },
};

export const viewport: Viewport = { themeColor: "#0A437F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body>{children}</body>
    </html>
  );
}
