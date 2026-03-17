import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const partners = [
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo3.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo4.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo5.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo6.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo7.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo1.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo2.png",
];

const Quote = () => {
    return (
        <div className="bg-[#fff]">
            {/* Page Header / Hero Section */}
                        <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                                <div className="flex flex-col md:flex-row md:items-center justify-between">
                                    <motion.h1
                                        initial={{ opacity: 0, x: -30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="text-xl md:text-2xl font-extrabold text-[#111827] mb-4 md:mb-0"
                                    >
                                        Get A Quote
                                    </motion.h1>
                                    <motion.nav
                                        initial={{ opacity: 0, x: 30 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                                    >
                                        <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                                        <ChevronRight size={16} />
                                        <span className="text-[#ff6d5a]">Get A Quote</span>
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

            {/* Request A Quote Form Section */}
            <section className="py-24 px-4 md:px-8 bg-white">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827]">
                            Request A Quote
                        </h2>
                    </div>

                    <div className="max-w-5xl mx-auto">
                        <form className="space-y-3">
                            {/* Personal Data */}
                            <div className="bg-[#f7f5f2] p-8 md:p-12 rounded-lg">
                                <h3 className="text-lg font-bold text-[#111827] mb-8">Personal Data</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Phone no"
                                        className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            {/* Shipment Data */}
                            <div className="bg-[#f7f5f2] p-8 md:p-12 rounded-lg">
                                <h3 className="text-lg font-bold text-[#111827] mb-8">Shipment Data</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Number of Parcels Per day *</label>
                                        <input
                                            type="text"
                                            placeholder="minimum 500 items"
                                            className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Country of Origin *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g China"
                                            className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Delivery Country *</label>
                                        <select className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] outline-none transition-all appearance-none cursor-pointer">
                                            <option>United States</option>
                                            <option>United Kingdom</option>
                                            <option>Germany</option>
                                            <option>France</option>
                                        </select>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Customs Clearance *</label>
                                        <select className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] outline-none transition-all appearance-none cursor-pointer">
                                            <option>Yes</option>
                                            <option>No</option>
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Airport Collections *</label>
                                        <select className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] outline-none transition-all appearance-none cursor-pointer">
                                            <option>Yes</option>
                                            <option>No</option>
                                        </select>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Final Mile Required *</label>
                                        <select className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] outline-none transition-all appearance-none cursor-pointer">
                                            <option>Yes</option>
                                            <option>No</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Average Parcels Dimensions */}
                            <div className="bg-[#f7f5f2] p-8 md:p-12 rounded-lg">
                                <h3 className="text-lg font-bold text-[#111827] mb-8">Average Parcels Dimensions*</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Average Weight *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g 500gm"
                                            className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Average Height *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g 20m"
                                            className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-sm font-bold text-[#111827] uppercase">Average Width *</label>
                                        <input
                                            type="text"
                                            placeholder="e.g 20m"
                                            className="w-full bg-white border border-transparent focus:border-[#ff6d5a] rounded-lg p-5 text-[#111827] placeholder-gray-400 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="text-center pt-8">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="bg-[#ff6d5a] text-white font-bold py-5 px-12 rounded-lg shadow-xl shadow-[#ff6d5a]/30 hover:bg-[#ff5a45] transition-all duration-300"
                                >
                                    Send A Quote Request
                                </motion.button>
                            </div>
                        </form>
                    </div>

                     {/* slider area  */}
                                <div className="mt-16 border-t border-gray-100 pt-16">
                                    <div className="max-w-6xl mx-auto px-4 ">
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
            </section>
        </div>
    );
};

export default Quote;
