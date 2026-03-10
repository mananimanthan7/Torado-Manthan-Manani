import React from "react";
import { motion } from "framer-motion";

const Section5 = () => {
    const standards = [
        {
            title: "Pre-shipment Inspection Service",
        },
        {
            title: "CE Marked Products Assessments",
        },
        {
            title: "ISO 9001 Factories Certifications",
        },
        {
            title: "UL Certified Products Assessments",
        }
    ];

    return (
        <section className="py-24 px-4 md:px-20 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-30 items-center">

                {/* Left Column: Image & Shapes */}
                <div className="relative">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10 rounded-3xl overflow-hidden shadow-[20px_20px_0px_#f1f1f1]"
                    >
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/productivitys/product-image2.jpg"
                            alt="Quality Standards"
                            className="w-full h-auto object-cover"
                        />
                    </motion.div>

                    {/* Decorative Shapes */}
                    <motion.div
                        className="absolute -right-10 top-20 z-20 w-24 h-24"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 10, 0]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/product-shape3.png" alt="" className="w-full h-full object-contain" />
                    </motion.div>

                    <motion.div
                        className="absolute -right-20 bottom-10 z-0 w-32 h-32"
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, -10, 0]
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/product-shape4.png" alt="" className="w-full h-full object-contain opacity-80" />
                    </motion.div>
                </div>

                {/* Right Column: Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-[2px] bg-[#ff6d5a]"></div>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] leading-tight mb-8">
                        We Maintain Quality Standard For All Your Products
                    </h2>

                    <p className="text-[#64748b] text-lg leading-relaxed mb-12">
                        Our objective is to develop a profitable and effective solution that helps clients
                        expand their businesses and overcome financial constraints. We are committed to
                        exceptional service.
                    </p>

                    {/* Standards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12 border-t border-gray-100 pt-12">
                        {standards.map((item, index) => (
                            <div key={index} className="flex items-start gap-4">
                                <div className="w-1 h-12 bg-[#ff6d5a] shrink-0"></div>
                                <h3 className="text-[#1e293b] font-bold text-lg leading-snug  cursor-pointer">
                                    {item.title}
                                </h3>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Section5;
