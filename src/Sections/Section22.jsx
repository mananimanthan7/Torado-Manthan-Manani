import React from 'react';
import { motion } from 'framer-motion';

const Section22 = () => {
    const features = [
        "Pre-shipment Inspection Service",
        "CE Marked Products Assessments",
        "ISO 9001 Factories Certifications",
        "UL Certified Products Assessments"
    ];

    return (
        <section className=" px-4 md:px-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    
                    {/* Left Column: Illustration */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <img 
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/productivitys/product-image3.png" 
                            alt="Quality Standards Illustration" 
                            className="w-full h-auto rounded-3xl"
                        />
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:pl-4"
                    >
                        {/* Heading */}
                        <div className="mb-10">
                            <h2 className="text-4xl md:text-[42px] font-bold text-[#111827] leading-tight mb-8">
                                We Maintain Quality Standard For All Your Products
                            </h2>
                            <p className="text-[#64748b] text-lg leading-relaxed mb-12">
                                Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.
                            </p>
                        </div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-gray-100">
                            {features.map((feature, index) => (
                                <motion.div 
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className={`
                                        p-8 md:p-10 border-b border-gray-100 relative
                                        ${index % 2 === 0 ? 'md:border-r' : ''}
                                    `}
                                >
                                    <div className="flex items-start gap-4">
                                        {/* Red vertical bar */}
                                        <div className="w-[3px] h-8 bg-[#ff6d5a] flex-shrink-0 mt-1"></div>
                                        <h3 className="text-xl font-bold text-[#111827] leading-snug">
                                            {feature}
                                        </h3>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Section22;
