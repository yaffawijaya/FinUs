import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "FinUs — Financial clarity, together", description: "Personal and shared household finance." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
