import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
    title: "Sarkin Motas Autos | Premium Car Dealer",
    description: "Nigeria's most trusted luxury car dealer. High-quality vehicles and premium automotive services.",
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
