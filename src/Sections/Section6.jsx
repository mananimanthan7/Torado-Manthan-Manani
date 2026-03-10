import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveLeft, MoveRight } from 'lucide-react';

const Section6 = () => {
    const [current, setCurrent] = useState(0);

    const testimonials = [
        {
            name: "Jennifer Loren",
            role: "Owner of Sekura",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image1.png"
        },
        {
            name: "Renald Vicky",
            role: "CEO, Solit Industries",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image3.png"
        },
        {
            name: "Mandela Watson",
            role: "Owner of Tekno",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image2.png"
        }
    ];

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-12 px-4 overflow-hidden">
            <div className="max-w-8xl mx-auto">
                <div className="bg-[#040a12] rounded-[20px] px-8 md:px-24 pt-20 pb-0 text-white relative">
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-end">

                        {/* Left Side: Testimonial Content */}
                        <div className="relative pb-20">
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="text-4xl md:text-5xl font-bold leading-tight mb-12"
                            >
                                Don’t Take Our Words, Take Our Customers’ Words
                            </motion.h2>

                            <div className="mb-8">
                                <img
                                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/quote.svg"
                                    alt="Quote"
                                    className="w-12 h-12 mb-8 filter brightness-200"
                                />

                                <div className="min-h-[140px]">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={current}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            transition={{ duration: 0.5 }}
                                        >
                                            <p className="text-gray-400 text-lg leading-relaxed mb-8 border-b border-gray-800 pb-12">
                                                {testimonials[current].text}
                                            </p>

                                            <div className="flex justify-between items-end">
                                                <div>
                                                    <h3 className="text-[#ff6d5a] font-bold text-xl mb-1">
                                                        {testimonials[current].name}
                                                    </h3>
                                                    <p className="text-gray-500 text-sm">
                                                        {testimonials[current].role}
                                                    </p>
                                                </div>

                                                {/* Navigation Arrows (Bottom-Left of text area) */}
                                                <div className="flex gap-3">
                                                    <button
                                                        onClick={prev}
                                                        className="p-3 border border-gray-800 rounded-full hover:border-[#ff6d5a] hover:text-[#ff6d5a] transition-all duration-300"
                                                    >
                                                        <MoveLeft className="w-5 h-5" />
                                                    </button>
                                                    <button
                                                        onClick={next}
                                                        className="p-3 border border-gray-800 rounded-full hover:border-[#ff6d5a] hover:text-[#ff6d5a] transition-all duration-300"
                                                    >
                                                        <MoveRight className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Forklift and Avatars */}
                        <div className="relative">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1 }}
                                className="relative z-10 -mb-[50px]"
                            >
                                <img
                                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/customer.png"
                                    alt="Forklift"
                                    className="w-full h-auto object-contain"
                                />
                            </motion.div>

                            {/* Floating Avatars */}
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute -top-10 left-0 z-20 w-16 h-16 rounded-full border-4 border-gray-800 overflow-hidden bg-[#040a12]"
                            >
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image1.png" alt="" className="w-full h-full object-cover" />
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 15, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-1/2 -right-8 z-20 w-16 h-16 rounded-full border-4 border-gray-800 overflow-hidden bg-[#040a12]"
                            >
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image2.png" alt="" className="w-full h-full object-cover" />
                            </motion.div>

                            <motion.div
                                animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-0 right-10 z-20 w-22 h-22 rounded-full border-4 border-gray-800 overflow-hidden bg-[#040a12]"
                            >
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image3.png" alt="" className="w-full h-full object-cover" />
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Section6;
