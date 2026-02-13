import Link from "next/link"
import { Mail, MapPin, Phone, ArrowUp } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-neutral-950 text-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Logo & Info */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <span className="text-3xl font-black italic tracking-tighter">
                                SARKIN <span className="text-red-600">MOTAS</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            Sarkin Motas Autos is the most entice, creative, modern and multipurpose auto dealer premium theme.
                        </p>
                        <div className="space-y-4 pt-2">
                            <div className="flex items-start">
                                <MapPin className="text-red-600 mr-4 shrink-0" size={20} />
                                <span className="text-sm text-gray-400">123 Car Street, Lagos, Nigeria</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="text-red-600 mr-4 shrink-0" size={20} />
                                <span className="text-sm text-gray-400">+234 800 SARKIN</span>
                            </div>
                            <div className="flex items-center">
                                <Mail className="text-red-600 mr-4 shrink-0" size={20} />
                                <span className="text-sm text-gray-400">info@sarkinmotas.com</span>
                            </div>
                        </div>
                    </div>

                    {/* Useful Links */}
                    <div className="space-y-6">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-black border-l-2 border-red-600 pl-4">Useful Links</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Change Oil</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Brake Service</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Battery Service</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Tire Service</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Engine Repair</Link></li>
                        </ul>
                    </div>

                    {/* Our Services */}
                    <div className="space-y-6">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-black border-l-2 border-red-600 pl-4">Our Services</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Customer Support</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Terms & Conditions</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">About Us</Link></li>
                            <li><Link href="/" className="hover:text-red-500 transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h4 className="text-xs uppercase tracking-[0.3em] font-black border-l-2 border-red-600 pl-4">Newsletter</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Keep up on our always evolving products features and technology. Enter your e-mail and subscribe to our newsletter.
                        </p>
                        <div className="pt-2">
                            <form className="flex flex-col space-y-3">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-red-600 transition-colors"
                                />
                                <button className="bg-red-600 hover:bg-neutral-100 hover:text-black py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all">
                                    Subscribe
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] font-bold text-gray-500">
                    <p>© {new Date().getFullYear()} Sarkin Motas Autos. All rights reserved.</p>
                    <div className="flex space-x-6 mt-6 md:mt-0">
                        <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms</Link>
                        <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
