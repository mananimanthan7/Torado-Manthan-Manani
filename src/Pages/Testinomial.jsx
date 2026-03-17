import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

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
    },
    {
        name: "Mandela Watson",
        role: "Owner of Tekno",
        image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial4.png",
        text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
        stars: 5,
        platform: "Clutch",
        platformRating: "5.0"
    },
    {
        name: "Jennifer Loren",
        role: "Owner of Gary Transport",
        image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial5.png",
        text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
        stars: 5,
        platform: "Clutch",
        platformRating: "5.0"
    },
    {
        name: "Brad Traversy",
        role: "Owner of Sakura",
        image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial6.png",
        text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
        stars: 5,
        platform: "Clutch",
        platformRating: "5.0"
    },
    {
        name: "Skyler White",
        role: "Owner of Wisdom Corporate",
        image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial7.png",
        text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
        stars: 5,
        platform: "Clutch",
        platformRating: "5.0"
    },
    {
        name: "Abgala Carter",
        role: "Owner of Banco Investment",
        image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial8.png",
        text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
        stars: 5,
        platform: "Clutch",
        platformRating: "5.0"
    },
    {
        name: "Jonathan Ronan",
        role: "Owner of Solar IT Solution",
        image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial9.png",
        text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
        stars: 5,
        platform: "Clutch",
        platformRating: "5.0"
    }
];

const partners = [
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo1.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo2.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo3.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo4.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo5.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo6.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo7.png",
];

const Testinomial = () => {
    return (
        <div className="bg-[#fff]">
            {/* Page Header / Hero Section */}
            <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 md:mb-0"
                        >
                            Testimonial
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">TESTIMONIAL</span>
                        </motion.nav>
                    </div>
                </div>

                {/* Decorative Shapes */}
                <motion.img
                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape1.png"
                    alt=""
                    className="absolute -top-80 left-0 w-32 md:w-194 pointer-events-none object-contain"
                    animate={{ x: [-20, 0, -20], y: [-20, 0, -20] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.img
                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape2.png"
                    alt=""
                    className="absolute -bottom-130 right-0 w-32 md:w-174 pointer-events-none"
                    animate={{ x: [20, 0, 20], y: [20, 0, 20] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className='relative'>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape5.png" alt="" className='absolute right-160 -top-25'/>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape6.png" alt="" className='absolute right-110'/>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape3.png" alt="" className='absolute right-50 -bottom-20'/>
                </div>
            </section>

            {/* Testimonials Grid Section */}
            <section className="-mb-20 px-4 md:px-8 bg-white relative">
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

                    {/* Load More Button */}
                    <div className="mt-16 text-center">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#3b82f6] text-white px-10 py-4 font-bold rounded-lg shadow-xl shadow-blue-500/20 hover:bg-[#2563eb] transition-all duration-300"
                        >
                            Load More
                        </motion.button>
                    </div>
                </div>
            </section>

            {/* Partners Logos Section */}
            <div className="py-20 border-t border-gray-100 overflow-hidden">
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
                                <div key={index} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500">
                                    <img
                                        src={logo}
                                        alt={`Partner ${index + 1}`}
                                        className="h-10 md:h-12 w-auto object-contain"
                                    />
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Testinomial;