import Link from "next/link"
import Image from "next/image"
import { Fuel, Gauge, Settings } from "lucide-react"
import second from "@/assets/second.png"
import car1 from "@/assets/2.jpg"
import car2 from "@/assets/3.jpg"
import car3 from "@/assets/4.jpg"
import car4 from "@/assets/5.jpg"

const cars = [
    {
        id: 1,
        name: "2017 Audi A4 Prestige",
        price: "$23,900",
        image: car1.src,
        mileage: "12,000",
        fuel: "Petrol",
        transmission: "Auto",
    },
    {
        id: 2,
        name: "2017 Audi A7 3.0T Prestige",
        price: "$45,500",
        image: car2.src,
        mileage: "8,500",
        fuel: "Petrol",
        transmission: "Auto",
    },
    {
        id: 3,
        name: "2017 Bentley Bentayga",
        price: "$150,000",
        image: car3.src,
        mileage: "5,200",
        fuel: "Petrol",
        transmission: "Auto",
    },
    {
        id: 4,
        name: "2017 Bentley Flying Spur",
        price: "$120,400",
        image: car4.src,
        mileage: "15,000",
        fuel: "Petrol",
        transmission: "Auto",
    },
]

export default function FeaturedCars() {
    return (
        <section className="py-24 bg-black bg-cover bg-center relative" style={{ backgroundImage: `url(${second.src})` }}>
            <div className="absolute inset-0 bg-black/90"></div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-6 md:space-y-0">
                    <div className="space-y-4">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-red-600">Premium Inventory</h2>
                        <h3 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">Our Featured Cars</h3>
                    </div>
                    <Link href="/inventory" className="text-sm font-black uppercase tracking-widest text-red-600 hover:text-white transition-colors flex items-center group">
                        All Featured Cars
                        <span className="ml-3 w-8 h-px bg-red-600 group-hover:bg-white transition-all" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {cars.map((car) => (
                        <div key={car.id} className="group bg-neutral-900 border border-white/5 overflow-hidden hover:border-red-600/30 transition-all duration-500">
                            <div className="relative h-64 overflow-hidden">
                                <Image
                                    src={car.image}
                                    alt={car.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                                    Featured
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-md py-3 px-4 flex justify-between items-center translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-[10px] font-black uppercase tracking-widest">Details</span>
                                    <div className="flex space-x-3">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                                    </div>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <h4 className="text-sm font-black uppercase tracking-widest truncate group-hover:text-red-500 transition-colors">
                                    {car.name}
                                </h4>
                                <div className="text-xl font-black italic text-red-600 italic">
                                    {car.price}
                                </div>

                                <div className="pt-4 border-t border-white/5 grid grid-cols-3 gap-2">
                                    <div className="flex flex-col items-center space-y-1">
                                        <Gauge size={14} className="text-gray-500" />
                                        <span className="text-[10px] font-bold text-gray-400">{car.mileage}</span>
                                    </div>
                                    <div className="flex flex-col items-center space-y-1 border-x border-white/5">
                                        <Fuel size={14} className="text-gray-500" />
                                        <span className="text-[10px] font-bold text-gray-400">{car.fuel}</span>
                                    </div>
                                    <div className="flex flex-col items-center space-y-1">
                                        <Settings size={14} className="text-gray-500" />
                                        <span className="text-[10px] font-bold text-gray-400">{car.transmission}</span>
                                    </div>
                                </div>
                            </div>

                            <Link href={`/cars/${car.id}`} className="block w-full text-center py-4 bg-white/5 hover:bg-neutral-100 hover:text-black text-[10px] font-black uppercase tracking-[0.2em] transition-all">
                                View Details
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
