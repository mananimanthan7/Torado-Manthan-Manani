import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaCheckCircle, FaHeadset } from 'react-icons/fa'

const Section16 = () => {
    const partners = [
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo1.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo2.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo3.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo4.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo5.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo6.png",
        "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo7.png",
    ];

    const tabs = [
        {
            label: "Cost & Budget",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/solve1.jpg",
            title: "Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            points: [
                { text: "Determine if ", highlight: "savings opportunities", after: " are realistic." },
                { text: "Get ", highlight: "real-time market rates", after: " directly in your TMS or ERP" },
                { text: "Reduce safety stock with more ", highlight: "reliable delivery performance", after: "" },
            ],
        },
        {
            label: "Service and Reliability",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/solve4.jpg",
            title: "Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            points: [
                { text: "Determine if ", highlight: "savings opportunities", after: " are realistic." },
                { text: "Get ", highlight: "real-time market rates", after: " directly in your TMS or ERP" },
                { text: "Reduce safety stock with more ", highlight: "reliable delivery performance", after: "" },
            ],
        },
        {
            label: "Supply Chain Agility",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/solve3.jpg",
            title: "Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            points: [
                { text: "Determine if ", highlight: "savings opportunities", after: " are realistic." },
                { text: "Get ", highlight: "real-time market rates", after: " directly in your TMS or ERP" },
                { text: "Reduce safety stock with more ", highlight: "reliable delivery performance", after: "" },
            ],
        },
        {
            label: "Tracking and Visibility",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/solve2.jpg",
            title: "Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            points: [
                { text: "Determine if ", highlight: "savings opportunities", after: " are realistic." },
                { text: "Get ", highlight: "real-time market rates", after: " directly in your TMS or ERP" },
                { text: "Reduce safety stock with more ", highlight: "reliable delivery performance", after: "" },
            ],
        },
    ];

    const [activeTab, setActiveTab] = useState(0);

    return (
        <>
            {/* Partners Logos Section */}
            <div className="pb-5 pt-10 border-t border-gray-100 overflow-hidden bg-white">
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
                                        className="h-10 md:h-12 w-auto object-contain opacity-60 hover:opacity-100"
                                    />
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* We Can Help You Solve Your Biggest Challenges */}
            <div className="relative bg-white py-8 md:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
                        {/* Left — Contact Form */}
                        <div className="lg:col-span-4">
                            <div className="bg-[#fbbf24] rounded-2xl p-8 md:p-10">
                                <h3 className="text-xl md:text-2xl font-bold text-[#1e293b] text-center mb-8">
                                    Connect With An Expert
                                </h3>
                                <form className="flex flex-col gap-4">
                                    <input
                                        type="text"
                                        placeholder="Name"
                                        className="w-full px-4 py-3.5 bg-[#f5d76e] rounded-lg text-[#1e293b] placeholder-[#8b7a2e] text-sm outline-none focus:ring-2 focus:ring-[#1e293b]/20 transition-all"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        className="w-full px-4 py-3.5 bg-[#f5d76e] rounded-lg text-[#1e293b] placeholder-[#8b7a2e] text-sm outline-none focus:ring-2 focus:ring-[#1e293b]/20 transition-all"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone No"
                                        className="w-full px-4 py-3.5 bg-[#f5d76e] rounded-lg text-[#1e293b] placeholder-[#8b7a2e] text-sm outline-none focus:ring-2 focus:ring-[#1e293b]/20 transition-all"
                                    />
                                    <textarea
                                        placeholder="Your Message"
                                        rows="4"
                                        className="w-full px-4 py-3.5 bg-[#f5d76e] rounded-lg text-[#1e293b] placeholder-[#8b7a2e] text-sm outline-none focus:ring-2 focus:ring-[#1e293b]/20 transition-all resize-y"
                                    />
                                    <label className="flex items-center gap-2 text-[#1e293b] text-sm cursor-pointer mt-1">
                                        <input type="checkbox" className="w-4 h-4 accent-[#1e293b]" />
                                        I agree to all <span className="font-bold">Terms & Conditions</span>
                                    </label>
                                    <button
                                        type="submit"
                                        className="w-full bg-[#1e293b] hover:bg-[#0f172a] text-white font-bold py-3.5 rounded-lg transition-colors duration-300 text-sm mt-2"
                                    >
                                        Send Message Now
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Right — Tabs + Content */}
                        <div className="lg:col-span-8">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="text-3xl md:text-4xl font-bold text-[#000000] leading-tight mb-8"
                            >
                                We Can Help You Solve Your Biggest Challenges
                            </motion.h2>

                            {/* Tab Navigation */}
                            <div className="flex flex-wrap gap-0 bg-[#f8fafc] rounded-xl overflow-hidden mb-8">
                                {tabs.map((tab, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setActiveTab(index)}
                                        className={`flex-1 min-w-[140px] px-4 py-4 text-xs font-bold tracking-[0.1em] uppercase text-center transition-all duration-300 cursor-pointer ${
                                            activeTab === index
                                                ? "text-[#ff5e5e] border-b-2 border-[#ff5e5e] bg-white"
                                                : "text-[#1e293b] hover:text-[#ff5e5e]"
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>

                            {/* Tab Content */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                                >
                                    {/* Image */}
                                    <div className="rounded-2xl overflow-hidden">
                                        <img
                                            src={tabs[activeTab].image}
                                            alt={tabs[activeTab].label}
                                            className="w-full h-[480px] object-cover"
                                        />
                                    </div>

                                    {/* Text Content */}
                                    <div className="flex flex-col justify-center">
                                        <h3 className="text-lg md:text-xl font-bold text-[#1e293b] mb-7 leading-snug">
                                            {tabs[activeTab].title}
                                        </h3>
                                        <p className="text-[#64748b] text-sm leading-relaxed mb-9">
                                            {tabs[activeTab].description}
                                        </p>
                                        <ul className="flex flex-col gap-4">
                                            {tabs[activeTab].points.map((point, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <FaCheckCircle className="text-[#22c55e] text-base mt-0.5 shrink-0" />
                                                    <span className="text-[#1e293b] text-sm leading-relaxed">
                                                        {point.text}
                                                        <span className="text-[#ff5e5e] font-medium">{point.highlight}</span>
                                                        {point.after}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Call Banner */}
                <div className="absolute bottom-15 left-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                    <div className="bg-[#0b66fe] rounded px-3 md:px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center">
                                <FaHeadset className="text-white text-xl" />
                            </div>
                            <span className="text-white font-medium text-base md:text-lg">
                                Call Anytime To Discuss Your Business
                            </span>
                        </div>
                        <a
                            href="tel:+440203059368"
                            className="bg-[#0b66fe] hover:bg-[#0952cc] text-white font-bold text-lg md:text-xl px-8 py-3 rounded-xl transition-colors duration-300"
                        >
                            +44 0203059368
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Section16