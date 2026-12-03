import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Dancing_Script, Quicksand } from "next/font/google";
import "./globals.css";

const dancingScript = Dancing_Script({
    subsets: ["latin"],
    variable: "--font-dancing-script",
    display: "swap",
});

const quicksand = Quicksand({
    subsets: ["latin"],
    variable: "--font-quicksand",
    display: "swap",
});

export const metadata: Metadata = {
    title: "It's your birthday...",
    description: "A special surprise.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${dancingScript.variable} ${quicksand.variable}`}>
            <body className="font-sans antialiased bg-[#12121F] text-neutral-100 selection:bg-[#FFB7B2] selection:text-white transition-colors duration-1000 overflow-x-hidden">
                {children}
                <Analytics />
            </body>
        </html>
    );
}
