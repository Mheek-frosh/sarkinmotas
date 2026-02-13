import Link from "next/link"
import { Phone, Search, Menu } from "lucide-react"

const navItems = [
    { name: "Home", href: "/" },
    { name: "Inventory", href: "/inventory" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
]

export default function Header() {
    return (
        <header className="fixed w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/5 transition-all duration-300">
            <div className="container mx-auto px-4">
                {/* Top bar */}
                <div className="hidden lg:flex justify-between items-center py-2 border-b border-white/5 text-[10px] uppercase tracking-widest text-gray-400 font-bold">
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
                        <span className="text-2xl md:text-3xl font-black italic tracking-tighter">
                            SARKIN <span className="text-red-600 group-hover:text-red-500 transition-colors">MOTAS</span>
                        </span>
                    </Link>

                    <nav className="hidden lg:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] font-black">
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
                        <button className="text-white hover:text-red-600 transition-colors p-2 md:p-0">
                            <Search size={20} strokeWidth={3} />
                        </button>
                        <button className="lg:hidden text-white p-2">
                            <Menu size={24} strokeWidth={3} />
                        </button>
                        <Link
                            href="/inventory"
                            className="hidden sm:inline-block bg-red-600 hover:bg-neutral-900 text-white px-8 py-3.5 text-[10px] font-black uppercase tracking-[0.2em] transition-all transform hover:-translate-y-0.5"
                        >
                            Add Listing
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}
