import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Phone } from 'lucide-react';

const Section7 = () => {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        {
            title: "COST & BUDGET",
            heading: "Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/expert-service1.jpg",
            features: [
                "Determine if savings opportunities are realistic.",
                "Get real-time market rates directly in your TMS or ERP",
                "Reduce safety stock with more reliable delivery performance"
            ]
        },
        {
            title: "SERVICE AND RELIABILITY",
            heading: "Service and reliability freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/expert-service2.jpg",
            features: [
                "Determine if savings opportunities are realistic.",
                "Get real-time market rates directly in your TMS or ERP",
                "Reduce safety stock with more reliable delivery performance"
            ]
        },
        {
            title: "SUPPLY CHAIN AGILITY",
            heading: "Supply chain Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/expert-service3.jpg",
            features: [
                "Determine if savings opportunities are realistic.",
                "Get real-time market rates directly in your TMS or ERP",
                "Reduce safety stock with more reliable delivery performance"
            ]
        },
        {
            title: "TRACKING AND VISIBILITY",
            heading: "Better manage your freight and logistics expenses",
            description: "Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/expert-service4.jpg",
            features: [
                "Determine if savings opportunities are realistic.",
                "Get real-time market rates directly in your TMS or ERP",
                "Reduce safety stock with more reliable delivery performance"
            ]
        }
    ];

    return (
        <section className="pt-20 px-4 overflow-hidden bg-white lg:-mb-26">
            <div className="max-w-5xl mx-auto relative">
                {/* Section Header */}
                <div className="text-center mb-10">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl md:text-3xl font-bold text-[#1e293b] leading-tight"
                    >
                        We Can Help You Solve Your <br />
                        Biggest Challenges
                    </motion.h2>
                </div>

                <div className="relative pt-10">
                    {/* Tabs Navigation */}
                    <div className="flex flex-wrap justify-between items-center bg-[#f7f5f2] rounded-xl p-2 mb-12 max-w-3xl  relative z-30 ">
                        {tabs.map((tab, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className={`px-3 py-4 rounded-lg font-bold text-xs tracking-widest transition-all duration-300 ${activeTab === index
                                    ? "bg-white text-[#ff6d5a] shadow-sm italic"
                                    : "text-[#64748b] hover:text-[#ff6d5a]"
                                    }`}
                            >
                                {tab.title}
                            </button>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-start  pb-24">
                        {/* Tab Content */}
                        <div className="relative z-10 ">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ duration: 0.5 }}
                                >
                                    <h3 className="text-xl md:text-2xl font-bold text-[#1e293b] mb-6 leading-tight max-w-md">
                                        {tabs[activeTab].heading}
                                    </h3>
                                    <p className="text-[#64748b] text- mb-8 leading-relaxed max-w-md">
                                        {tabs[activeTab].description}
                                    </p>

                                    <ul className="space-y-4 mb-8">
                                        {tabs[activeTab].features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-4 text-[#1e293b] font-medium">
                                                <Check className="w-5 h-5 text-[#3b82f6] shrink-0 mt-1" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Image Layer (Behind content/form visually but between them in grid) */}
                        <div className="relative h-[300px] lg:h-[500px] lg:absolute lg:inset-y-0 lg:right-70 z-0 -top-52 lg:w-[300px] w-full mt-40 lg:mt-0 ">
                            <AnimatePresence mode="wait">
                                <motion.img
                                    key={activeTab}
                                    src={tabs[activeTab].image}
                                    alt={tabs[activeTab].title}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.05 }}
                                    transition={{ duration: 0.7 }}
                                    className="w-full h-full object-cover rounded-[30px] shadow-2xl"
                                />
                            </AnimatePresence>

                            <div
                            >
                                {/* Decorative Red Shape */}
                                <motion.img
                                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/expert-shape1.png"
                                    alt=""
                                    className="absolute -top-10 -right-65 w-15 h-15 hidden lg:block"
                                    animate={{ x: [0, 30, 0] }}
                                    transition={{
                                        duration: 5,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                />

                            </div>
                        </div>

                        {/* Expert Contact Form */}
                        <div className="lg:ml-auto lg:w-[70%] w-full lg:max-w-md relative z-10 lg:translate-x-12 -mt-50 lg:mt-0">
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="bg-[#ffcc00] p-4 mb:p-6 rounded shadow-xl"
                            >
                                <h3 className="text-xl font-bold text-[#1e293b] mb-8 text-center uppercase tracking-wide italic">
                                    Connect With An Expert
                                </h3>
                                <form className="space-y-2">
                                    <input type="text" placeholder="Name" className="w-full bg-[#fce06b] border-none rounded-lg p-4 text-[#1e293b] placeholder-[#1e293b]/50 outline-none" />
                                    <input type="email" placeholder="Email" className="w-full bg-[#fce06b] border-none rounded-lg p-4 text-[#1e293b] placeholder-[#1e293b]/50 outline-none" />
                                    <input type="text" placeholder="Phone No" className="w-full bg-[#fce06b] border-none rounded-lg p-4 text-[#1e293b] placeholder-[#1e293b]/50 outline-none" />
                                    <textarea placeholder="Your Message" rows="4" className="w-full bg-[#fce06b] border-none rounded-lg p-4 text-[#1e293b] placeholder-[#1e293b]/50 outline-none resize-none"></textarea>

                                    <div className="flex items-center gap-3 py-2">
                                        <input type="checkbox" id="terms" className="w-4 h-4 accent-[#1e293b]" />
                                        <label htmlFor="terms" className="text-sm font-medium text-[#1e293b]">
                                            I agree to all <span className="font-bold">Terms & Conditions</span>
                                        </label>
                                    </div>

                                    <button className="w-full bg-[#0a0f1c] text-white font-bold py-5 rounded-lg hover:bg-opacity-90 transition-all duration-300">
                                        Send Message Now
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    </div>
                </div>

                {/* Blue Contact Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#3b82f6] text-white py-3 lg:px-5 px-2 rounded flex flex-wrap lg:justify-start justify-center items-center lg:gap-6 gap-2 lg:mt-5 -mt-12 lg:w-[700px] w-full  lg:absolute bottom-50 "
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center">
                            <Phone className="w-6 h-6 fill-white" />
                        </div>
                        <p className="text-xl font-medium italic">Call Anytime To Discuss Your Business</p>
                    </div>
                    <div className="text-xl md:text-2xl font-bold tracking-tighter">
                        +44 0203059368
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Section7;
