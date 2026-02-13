"use client"

import Link from "next/link"
import { Phone, Search, Menu, Sun, Moon } from "lucide-react"
import { useTheme } from "@/components/ThemeProvider"
import { useEffect, useState } from "react"

const navItems = [
    { name: "Home", href: "/" },
    { name: "Inventory", href: "/inventory" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
]

export default function Header() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <header className="fixed w-full z-50 bg-white/90 dark:bg-black/50 backdrop-blur-md border-b border-gray-200 dark:border-white/5 transition-all duration-300">
            <div className="container mx-auto px-4">
                {/* Top bar */}
                <div className="hidden lg:flex justify-between items-center py-2 border-b border-gray-200 dark:border-white/5 text-[10px] uppercase tracking-widest text-gray-600 dark:text-gray-400 font-bold">
                    <div className="flex space-x-6">
                        <span>Welcome to Sarkin Motas Autos</span>
                        <span>Monday - Saturday: 9:00AM - 8:00PM</span>
                    </div>
                    <div className="flex space-x-6 items-center">
                        <Link href="tel:+234800SARKIN" className="flex items-center hover:text-red-600 transition-colors">
                            <Phone size={12} className="mr-2" /> +234 800 SARKIN
                        </Link>
                        <div className="flex space-x-4">
                            <Link href="#" className="hover:text-red-500">FB</Link>
                            <Link href="#" className="hover:text-red-500">TW</Link>
                            <Link href="#" className="hover:text-red-500">IG</Link>
                        </div>
                    </div>
                </div>

                {/* Main Nav */}
                <div className="flex justify-between items-center py-4 lg:py-6">
                    <Link href="/" className="group">
                        <span className="text-2xl md:text-3xl font-black italic tracking-tighter text-black dark:text-white">
                            SARKIN <span className="text-red-600 group-hover:text-red-500 transition-colors">MOTAS</span>
                        </span>
                    </Link>

                    <nav className="hidden lg:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] font-black text-black dark:text-white">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="relative py-2 hover:text-red-600 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-red-600 after:transition-all hover:after:w-full"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center space-x-4 md:space-x-6">
                        {mounted && (
                            <button
                                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                            >
                                {theme === "dark" ? <Sun size={20} className="text-white" /> : <Moon size={20} className="text-black" />}
                            </button>
                        )}
                        <button className="text-black dark:text-white hover:text-red-600 transition-colors p-2 md:p-0">
                            <Search size={20} strokeWidth={3} />
                        </button>
                        <button className="lg:hidden text-black dark:text-white p-2">
                            <Menu size={24} strokeWidth={3} />
                        </button>
                        <Link
                            href="/inventory"
                            className="hidden sm:inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all transform hover:-translate-y-0.5"
                        >
                            Add Listing
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
