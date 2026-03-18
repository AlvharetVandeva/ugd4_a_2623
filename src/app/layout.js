// Import font Geist dan Geist Mono dari Google Fonts
import { Geist, Geist_Mono } from "next/font/google";

// Import file CSS global
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Memory Card Game",
    description: "Latihan React Dasar – Memory Card Game",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}