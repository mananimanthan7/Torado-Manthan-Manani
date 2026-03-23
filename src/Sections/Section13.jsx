import React from 'react';
import { FaCheck } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';

const checkItems = [
    'Optimizing supply chains',
    'Streamlining operations to ensure seamless transportation',
    'Extensive industry-level experience',
    'A commitment to excellence',
];

const Section13 = () => {
    return (
        <section className="py-20 bg-white overflow-hidden font-sans">
            <div className=" mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left Side — Image */}
                    <motion.div
                        className="w-full lg:w-1/2 h-full -mt-15"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/globals/global1.jpg"
                            alt="Logistics Truck"
                            className="w-full h-full rounded-r-lg object-cover"
                        />
                    </motion.div>

                    {/* Right Side — Content + Image */}
                    <motion.div
                        className="w-full lg:w-1/2 relative"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1a1a2e] leading-tight mb-5">
                            Global System Integrator <br /> Trusted by Fortune 500 <br /> Companies
                        </h2>

                        <p className="text-[#64748b] text-[15px] leading-relaxed mb-8 max-w-xl">
                            Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                        </p>

                        <ul className="space-y-2 mb-8">
                            {checkItems.map((item, idx) => (
                                <li key={idx} className="flex items-center gap-3 text-[#333] text-[15px]">
                                    <span className="w-5 h-5 rounded-full bg-[#0b66fe]/10 flex items-center justify-center flex-shrink-0">
                                        <FaCheck className="text-[#0b66fe] text-[10px]" />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <a
                            href="#"
                            className="inline-block bg-[#0b66fe] hover:bg-[#0952cc] text-white text-sm font-semibold px-8 py-3.5 rounded transition-all duration-300"
                        >
                            Know More About Us
                        </a>

                        {/* Bottom-right decorative image */}
                        <div className="mt-10 flex justify-end absolute -bottom-10 right-0">
                            <img
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/globals/global2.jpg"
                                alt="Warehouse Logistics"
                                className="w-40 md:w-65 h-auto rounded-l-lg object-cover shadow-lg"
                            />
                        </div>
                    </motion.div>

                </div>
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4 md:px-8">
                        {/* Header */}
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-2 tracking-tight">
                                Why Choose Torado For Logistics
                            </h2>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16">
                            {/* Stat 1 */}
                            <div className="group">
                                <div className="w-full h-0.5 bg-[#ff6d5a] mb-8 transition-all duration-300 group-hover:w-1/2"></div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-5xl md:text-6xl font-black text-[#111827]">23+</h3>
                                    <ArrowUpRight className="text-[#111827]" size={36} strokeWidth={1} />
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                    With 23 years of experience, we've earned hundreds of awards and certificates.
                                </p>
                            </div>

                            {/* Stat 2 */}
                            <div className="group">
                                <div className="w-full h-0.5 bg-[#4372ff] mb-8 transition-all duration-300 group-hover:w-1/2"></div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-5xl md:text-6xl font-black text-[#111827]">10</h3>
                                    <ArrowUpRight className="text-[#111827]" size={36} strokeWidth={1} />
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                    Offices in 4 countries around the world - The United States of America, Germany, Poland, and Canada
                                </p>
                            </div>

                            {/* Stat 3 */}
                            <div className="group">
                                <div className="w-full h-0.5 bg-[#1bc059] mb-8 transition-all duration-300 group-hover:w-1/2"></div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-5xl md:text-6xl font-black text-[#111827]">3500+</h3>
                                    <ArrowUpRight className="text-[#111827]" size={36} strokeWidth={1} />
                                </div>
                                <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                    More than 3,500 successfully implemented projects with 23 years of experience.
                                </p>
                            </div>
                        </div>

                        {/* Video Image Section */}
                        <div className="relative rounded-lg overflow-hidden mb-16 group">
                            <img
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/chooses/choose-video.jpg"
                                alt="Choose Torado"
                                className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700"
                            />
                            {/* Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button
                                    onClick={() => setIsVideoOpen(true)}
                                    className="w-20 h-20 bg-[#4372ff] rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 z-10"
                                >
                                    <Play fill="currentColor" size={28} className="ml-2" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
                {/* Call To Action Section */}
                <section className="py-10 relative overflow-hidden bg-white mb-10 ">
                    {/* Big Background Text */}
                    <div className="absolute w-full flex justify-center text-[12vw] font-black opacity-5 bottom-8 whitespace-nowrap z-0 pointer-events-none select-none text-">
                        Torado Logistics
                    </div>

                    <div className=" max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between">
                        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#111827] leading-tight max-w-[800px] mb-8 md:flex-1 md:pr-10">
                            Transform Your Supply Chains Into a Resilient, Agile, & Flexible Environment
                        </h2>
                        <button className="flex-shrink-0 bg-[#007aff] text-white px-8 py-4 font-bold tracking-widest text-sm uppercase hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
                            Request A Quote
                        </button>
                    </div>
                </section>
            </div>
        </section>
    );
};

export default Section13;
