import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { FaCheckCircle, FaHeadset } from 'react-icons/fa';

const Section23 = () => {

    const [activeTab, setActiveTab] = useState(0);

    const cases = [
        {
            title: "SAP Yard Logistics Implementation for a Large Port in Europe",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project5.jpg"
        },
        {
            title: "SAP TM And Third-Party Solutions Integration for a Transport Company",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project6.jpg"
        },
        {
            title: "SAP Yard Logistics Implementation for a Large Port in Europe",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project5.jpg"
        },
        {
            title: "SAP Yard Logistics Implementation for a Large Port in Europe",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project6.jpg"
        },
        {
            title: "SAP Yard Logistics Implementation for a Large Port in Europe",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project5.jpg"
        },
        {
            title: "SAP Yard Logistics Implementation for a Large Port in Europe",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project6.jpg"
        }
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

    return (<>
        <section className="py-24 px-4 md:px-8 bg-[#F6F1F0] overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[#ff6d5a] font-bold tracking-widest uppercase text-sm mb-4 block"
                    >
                        OUR WORKS
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold text-[#111827]"
                    >
                        Latest Case Studies
                    </motion.h2>
                </div>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                        el: '.custom-pagination',
                    }}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 2,
                        }
                    }}
                    className="pb-20"
                >
                    {cases.map((item, index) => (
                        <SwiperSlide key={index}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-[20px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group"
                            >
                                {/* Image Container */}
                                <div className="relative h-[300px] md:h-[450px] overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transition-transform duration-700"
                                    />
                                    {/* Overlay effect could go here */}
                                </div>

                                {/* Content Container */}
                                <div className="p-8 md:p-10">
                                    <h3 className="text-2xl font-bold text-[#111827] mb-6 leading-tight group-hover:text-[#ff6d5a] transition-colors duration-300 min-h-[64px]">
                                        {item.title}
                                    </h3>
                                    <p className="text-[#64748b] text-base leading-relaxed mb-8">
                                        {item.description}
                                    </p>
                                    <a
                                        href="#"
                                        className="inline-flex items-center gap-3 text-[#007aff] font-bold uppercase tracking-wider text-sm hover:gap-5 transition-all duration-300"
                                    >
                                        LEARN MORE <MoveRight size={20} />
                                    </a>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Pagination Container */}
                <div className="custom-pagination flex justify-center gap-2 mt-4"></div>
            </div>

            <style jsx="true">{`
                .custom-pagination .swiper-pagination-bullet {
                    width: 10px;
                    height: 10px;
                    background: #d1d5db;
                    opacity: 1;
                    transition: all 0.3s ease;
                }
                .custom-pagination .swiper-pagination-bullet-active {
                    background: #ff6d5a;
                    width: 25px;
                    border-radius: 5px;
                }
            `}</style>
        </section>
        {/* We Can Help You Solve Your Biggest Challenges */}
        <div className="relative bg-[#F6F1F0] py-8 md:py-12">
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
                                    className={`flex-1 min-w-[140px] px-4 py-4 text-xs font-bold tracking-[0.1em] uppercase text-center transition-all duration-300 cursor-pointer ${activeTab === index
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
    );
};

export default Section23;