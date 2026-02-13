import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Services from "@/components/sections/Services"
import FeaturedCars from "@/components/sections/FeaturedCars"
import ElectricPromo from "@/components/sections/ElectricPromo"
import Testimonials from "@/components/sections/Testimonials"
import Blog from "@/components/sections/Blog"
import { Search, ChevronDown } from "lucide-react"

import herocar from "@/assets/herocar.png"

export default function Home() {
    return (
        <div className="min-h-screen bg-black text-white">
            <Header />

            <main>
                {/* Hero Section */}
                <section className="relative h-[95vh] min-h-[700px] flex items-center pt-20 overflow-hidden">
                    {/* Background with parallax effect simulation */}
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />
                        <div className="absolute inset-0 bg-black/20 z-10" />
                        <div
                            className="w-full h-full bg-cover bg-center scale-110 animate-pulse-slow font-display"
                            style={{ backgroundImage: `url(${herocar.src})`, animation: 'slowZoom 20s infinite alternate' }}
                        />
                    </div>

                    <div className="container mx-auto px-4 relative z-20">
                        <div className="max-w-4xl">
                            <h2 className="text-red-600 text-xs md:text-sm font-black uppercase tracking-[0.4em] mb-6 animate-in fade-in slide-in-from-bottom duration-700">
                                Welcome to Sarkin Motas Autos
                            </h2>
                            <h1 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-[0.9] mb-8 animate-in fade-in slide-in-from-left duration-1000 delay-200">
                                FIND YOUR <br />
                                <span className="text-transparent outline-text text-white">DREAM</span> CAR
                            </h1>

                            {/* Quick Search Filter */}
                            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-2 md:p-3 mt-12 max-w-5xl animate-in fade-in slide-in-from-top duration-1000 delay-500">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                                    <div className="relative group">
                                        <select className="w-full bg-white/5 border border-white/10 text-white px-6 py-4 text-xs font-black uppercase tracking-widest appearance-none focus:outline-none focus:border-red-600 transition-colors">
                                            <option>All Makes</option>
                                            <option>Audi</option>
                                            <option>BMW</option>
                                            <option>Mercedes</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                    </div>
                                    <div className="relative group">
                                        <select className="w-full bg-white/5 border border-white/10 text-white px-6 py-4 text-xs font-black uppercase tracking-widest appearance-none focus:outline-none focus:border-red-600 transition-colors">
                                            <option>All Models</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                    </div>
                                    <div className="relative group">
                                        <select className="w-full bg-white/5 border border-white/10 text-white px-6 py-4 text-xs font-black uppercase tracking-widest appearance-none focus:outline-none focus:border-red-600 transition-colors">
                                            <option>Max Price</option>
                                            <option>$10,000</option>
                                            <option>$50,000</option>
                                            <option>$100,000+</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500" size={14} />
                                    </div>
                                    <button className="bg-red-600 hover:bg-neutral-100 hover:text-black text-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-3 group">
                                        <Search size={16} strokeWidth={3} className="group-hover:scale-110 transition-transform" />
                                        <span>Search Cars</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500">Scroll</span>
                        <div className="w-px h-12 bg-gradient-to-b from-red-600 to-transparent" />
                    </div>
                </section>

                <section id="inventory">
                    <FeaturedCars />
                </section>

                <section id="promo">
                    <ElectricPromo />
                </section>

                <section id="services">
                    <Services />
                </section>

                <section id="testimonials">
                    <Testimonials />
                </section>

                <section id="blog">
                    <Blog />
                </section>

            </main>

            <Footer />

        </div>
    )
}
