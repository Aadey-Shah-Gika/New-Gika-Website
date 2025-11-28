import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
});

export const metadata: Metadata = {
    title: "GikaGraph - Entity Intelligence Platform",
    description: "World's most intelligent decision agent — redefining decision-making for investments, portfolio management, market analysis, and customer risk.",
    keywords: ["AI", "Entity Intelligence", "Portfolio Analytics", "Investment Intelligence", "Knowledge Graph"],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark">
            <body className={inter.variable}>{children}</body>
        </html>
    );
}
