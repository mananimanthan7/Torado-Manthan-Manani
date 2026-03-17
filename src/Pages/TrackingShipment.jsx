import React from 'react'
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';


const partners = [
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo3.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo4.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo5.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo6.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo7.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo1.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo2.png",
];
const TrackingShipment = () => {
    return (
        <>
            <div>
                {/* Page Header / Hero Section */}
                <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center justify-between">
                            <motion.h1
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-xl md:text-2xl font-extrabold text-[#111827] mb-4 md:mb-0"
                            >
                                Tracking Shipment
                            </motion.h1>
                            <motion.nav
                                initial={{ opacity: 0, x: 30 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                            >
                                <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                                <ChevronRight size={16} />
                                <span className="text-[#ff6d5a]">Tracking Shipment</span>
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
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape5.png" alt="" className='absolute right-160 -top-25' />
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape6.png" alt="" className='absolute right-110' />
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape3.png" alt="" className='absolute right-50 -bottom-20' />
                    </div>
                </section>

                {/* Package Tracking Section */}
                <section className="py-8 px-4 bg-white">
                    <div className="max-w-7xl mx-auto text-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-4xl font-bold text-[#111827] mb-12"
                        >
                            All-In-One Package <br /> Tracking
                        </motion.h2>

                        <div className="max-w-7xl mx-auto bg-[#f7f5f2] p-8 md:p-16 rounded-lg text-left shadow-sm">
                            <h3 className="text-xl font-bold text-[#111827] mb-6">Enter Tracking ID</h3>
                            <div className="flex flex-col md:flex-row gap-4">
                                <input
                                    type="text"
                                    placeholder="Place your tracking ID here"
                                    className="flex-1 bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                />
                                <button className="bg-[#ff6d5a] text-white font-bold py-5 px-10 rounded-lg shadow-xl shadow-[#ff6d5a]/30 hover:bg-[#ff5a45] transition-all duration-300">
                                    Track Your Shipment
                                </button>
                            </div>
                        </div>

                        <p className="mt-12 text-[#64748b] max-w-2xl mx-auto leading-relaxed">
                            Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels.
                        </p>
                    </div>
                </section>

                {/* slider area  */}
                <div className="my-6 border-t border-gray-100 pt-16">
                    <div className="max-w-7xl mx-auto px-4 ">
                        <div className="overflow-hidden relative">
                            <motion.div
                                className="flex items-center space-x-12 md:space-x-24"
                                animate={{
                                    x: [0, -100 * partners.length],
                                }}
                                transition={{
                                    x: {
                                        repeat: Infinity,
                                        repeatType: "loop",
                                        duration: 20,
                                        ease: "linear",
                                    },
                                }}
                                style={{ width: "max-content" }}
                            >
                                {[...partners, ...partners].map((logo, index) => (
                                    <div key={index} className="flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300">
                                        <img
                                            src={logo}
                                            alt={`Partner ${index + 1}`}
                                            className="h-8 md:h-12 w-auto object-contain opacity-60 hover:opacity-100"
                                        />
                                    </div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default TrackingShipment