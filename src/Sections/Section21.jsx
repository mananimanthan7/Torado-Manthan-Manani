import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Globe, X, Star } from 'lucide-react';

const Section21 = () => {
    const [isOpen, setIsOpen] = useState(false);
    const partners = [
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo1.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo2.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo3.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo4.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo5.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo6.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo7.png",
    ];

    const testimonials = [
        {
            name: "Jane Ronan",
            role: "Owner of Wisdom Corporate",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial1.png",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
            stars: 5,
            platform: "Clutch",
            platformRating: "5.0"
        },
        {
            name: "Victor James",
            role: "Owner of Banco Investment",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial2.png",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
            stars: 5,
            platform: "Clutch",
            platformRating: "5.0"
        },
        {
            name: "Walter White",
            role: "Owner of Solar IT Solution",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial3.png",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
            stars: 5,
            platform: "Clutch",
            platformRating: "5.0"
        }
    ];

    return (
        <section className="py-8 px-4 md:px-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Left Column: Image with Play Button */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative group cursor-pointer"
                        onClick={() => setIsOpen(true)}
                    >
                        <div className="rounded-2xl overflow-hidden shadow-2xl relative">
                            <img
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/chooses/service-choose1.jpg"
                                alt="Logistics Service"
                                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Play Button Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-20 h-20 md:w-24 md:h-24 bg-[#007aff] rounded-full flex items-center justify-center relative">
                                    {/* Pulse Animation */}
                                    <div className="absolute inset-0 rounded-full bg-[#007aff] animate-ping opacity-20"></div>
                                    <Play size={32} className="text-white fill-current ml-1" />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <div className="lg:pl-8">
                        {/* Heading */}
                        <div className="mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] leading-tight mb-6">
                                Why Choose For Torado Logistic Service
                            </h2>
                            <div className="w-56 h-1 bg-[#2eb872] rounded-full"></div>
                        </div>

                        {/* Top Stat */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 relative overflow-hidden">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="relative pr-8"
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <span className="text-5xl font-bold text-[#1e293b]">3500+</span>
                                    <ArrowUpRight size={28} className="text-[#64748b]" />
                                </div>
                                <p className="text-[#64748b] text-[15px] leading-relaxed">
                                    More than 3,500 successfully implemented projects with 23 years of experience.
                                </p>
                            </motion.div>

                            {/* Decorative Dashed Arc - SVG embedded directly for precision */}
                            <div className="hidden md:block absolute right-0 top-0 translate-x-10 -translate-y-10 group-hover:scale-110 duration-1000">
                                <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
                                    <circle cx="90" cy="90" r="80" stroke="#ff6d5a" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" opacity="0.6" />
                                </svg>
                            </div>
                        </div>

                        {/* Bottom Grid: Yellow Box and Second Stat */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            {/* Yellow Box */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="bg-[#f1c40f] p-8 py-10 rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:-translate-y-2 shadow-lg group/box"
                            >
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-6 group-hover/box:bg-white/30 transition-colors">
                                    <Globe size={32} className="text-[#1e293b]" />
                                </div>
                                <span className="text-[#1e293b] font-bold text-lg leading-snug max-w-[120px]">
                                    See All Locations
                                </span>
                            </motion.div>

                            {/* Second Stat with blue line */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="w-full h-1 bg-[#007aff] rounded-full mb-6"></div>
                                <div className="flex items-start justify-between">
                                    <span className="text-5xl font-bold text-[#1e293b]">10+</span>
                                    <ArrowUpRight size={28} className="text-[#64748b]" />
                                </div>
                                <p className="text-[#64748b] text-[15px] leading-relaxed">
                                    Offices in 4 countries around the world - The United States of America, Germany, Poland & ...
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[9999] p-4">
                    <div className="relative w-full max-w-5xl bg-black rounded-2xl overflow-hidden">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10 p-2 bg-black/50 rounded-full"
                        >
                            <X size={24} />
                        </button>
                        <div className="aspect-video">
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/3nQNiWdeH2Q?autoplay=1"
                                title="Torado Logistics Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}


            {/* Call To Action Section */}
            <section className="py-12 relative overflow-hidden bg-white mb-10 ">
                {/* Big Background Text */}
                <div className="absolute w-full flex justify-center text-[12vw] font-black opacity-5 top-2 whitespace-nowrap z-0 pointer-events-none select-none">
                    Torado Logistics
                </div>

                <div className=" max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between">
                    <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#111827] leading-tight max-w-[800px] mb-8 md:flex-1 md:pr-10">
                        Transform Your Supply Chains Into a Resilient, Agile, & Flexible Environment
                    </h2>
                    <button className="flex-shrink-0 bg-[#007aff] text-white px-8 py-4 font-bold tracking-widest   text-sm uppercase hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
                        Request A Quote
                    </button>
                </div>
            </section>

            {/* Partners Logos Section */}
            <div className="py-20 border-t border-gray-100 overflow-hidden bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex overflow-hidden relative group">
                        <motion.div
                            className="flex items-center space-x-20 md:space-x-32"
                            animate={{
                                x: [0, -100 * partners.length],
                            }}
                            transition={{
                                x: {
                                    repeat: Infinity,
                                    repeatType: "loop",
                                    duration: 30,
                                    ease: "linear",
                                },
                            }}
                            style={{ width: "max-content" }}
                        >
                            {[...partners, ...partners].map((logo, index) => (
                                <div key={index} className="flex-shrink-0  grayscale hover:grayscale-0 transition-all duration-500">
                                    <img
                                        src={logo}
                                        alt={`Partner ${index + 1}`}
                                        className="h-10 md:h-12 w-auto object-contain opacity-60 hover:opacity-100"
                                    />
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Testimonials Grid Section */}
            <section className="py-8 px-4 md:px-8 bg-white relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-[#111827]"
                        >
                            What Our Clients Say
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group bg-[#F3F5F9] rounded-[10px] p-8 md:p-10 relative"
                            >
                                {/* Header with Profile */}
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm transition-transform duration-500 group-hover:scale-110">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#ff6d5a] transition-colors duration-300">
                                            {item.name}
                                        </h3>
                                        <p className="text-[#64748b] text-sm font-medium">
                                            {item.role}
                                        </p>
                                    </div>

                                    {/* Quote Icon */}
                                    <div className="absolute top-10 right-10">
                                        <svg width="30" height="30" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ffcc00] fill-current">
                                            <path d="M6.5 0C2.91 0 0 2.91 0 6.5V22.75H10.8333V9.75H4.33333C4.33333 7.95 5.78333 6.5 7.58333 6.5V0H6.5ZM21.6667 0C18.0767 0 15.1667 2.91 15.1667 6.5V22.75H26V9.75H19.5C19.5 7.95 20.95 6.5 22.75 6.5V0H21.6667Z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Testimonial Text */}
                                <p className="text-[#111827] text-lg leading-relaxed mb-10 font-medium">
                                    Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.
                                </p>

                                {/* Footer with Rating */}
                                <div className="flex items-center gap-6 pt-5">
                                    <div className="flex flex-col">
                                        {/* <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest mb-1">Reviewed on</span> */}
                                        <div className="flex items-center gap-3">
                                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo.png" alt="Clutch" className="h-4" />
                                            <span className="text-[#111827] font-extrabold text-lg leading-none">{item.platformRating}</span>
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} className={`fill-[#ff6d5a] text-[#ff6d5a]`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </section>
    );
};

export default Section21;
