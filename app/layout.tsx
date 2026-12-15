import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OncoTwin | Oncology Digital Twin",
  description: "A dark glassmorphism and neumorphism oncology digital twin research workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
