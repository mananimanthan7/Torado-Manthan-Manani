import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Truck, Package, Globe, BarChart, Settings } from 'lucide-react';

const services = [
    {
        title: "Fleet Management Service",
        description: "Lower your total cost of ownership with a flexible lease and built-in maintenance.",
        icon: <Truck size={40} className="text-[#007aff]" />,
        iconBg: "bg-[#007aff]/10",
        color: "text-[#007aff]"
    },
    {
        title: "Transportation Solution",
        description: "Lower your total cost of ownership with a flexible lease and built-in maintenance.",
        icon: <Settings size={40} className="text-[#2eb872]" />,
        iconBg: "bg-[#2eb872]/10",
        color: "text-[#2eb872]"
    },
    {
        title: "Supply Chain Solution",
        description: "Lower your total cost of ownership with a flexible lease and built-in maintenance.",
        icon: <BarChart size={40} className="text-[#f1c40f]" />,
        iconBg: "bg-[#f1c40f]/10",
        color: "text-[#f1c40f]"
    },
    {
        title: "eCommerce Fulfillment",
        description: "Lower your total cost of ownership with a flexible lease and built-in maintenance.",
        icon: <Globe size={40} className="text-[#ff6d5a]" />,
        iconBg: "bg-[#ff6d5a]/10",
        color: "text-[#ff6d5a]"
    },
    {
        title: "Custom Solution Service",
        description: "Lower your total cost of ownership with a flexible lease and built-in maintenance.",
        icon: <Package size={40} className="text-[#27ae60]" />,
        iconBg: "bg-[#27ae60]/10",
        color: "text-[#27ae60]"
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

const Section3 = () => {
    return (
        <section className="py-24 px-4 md:px-8 bg-white overflow-hidden">
            <div className="max-w-screen-2xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] leading-tight max-w-2xl mx-auto">
                        Services That We Provide For Your Logistics
                    </h2>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:px-20 px-4">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}

                            className="bg-[#f8f7f0] px-8 py-6 flex flex-col items-start transition-all duration-300 hover:border hover:border-orange-500 border border-transparent"
                        >
                            <div className={`relative mb-8 w-20 h-20 rounded-full flex items-center justify-center`}>
                                <div className="absolute inset-0 bg-white rounded-full translate-x-3 translate-y-1 opacity-50 border border-gray-100"></div>
                                <div className="relative z-10">
                                    {service.icon}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold text-[#1e293b] mb-4 leading-snug">
                                {service.title}
                            </h3>

                            <p className="text-[#64748b] text-[15px] mb-8 leading-relaxed">
                                {service.description}
                            </p>

                            <a
                                href="#"
                                className="mt-auto inline-flex items-center space-x-2 text-[#ff6d5a] font-bold text-[13px] tracking-widest"
                            >
                                <span>Learn More</span>
                                <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Link */}
                <div className="mt-16 text-center">
                    <a
                        href="#"
                        className="inline-flex items-center space-x-2 text-[#007aff] font-bold text-[15px] tracking-widest uppercase border-transparent  transition-all"
                    >
                        <span>View All Services</span>
                        <ArrowRight size={20} />
                    </a>
                </div>
            </div>
            {/* slider area  */}
            <div className="mt-16 border-t border-gray-100 pt-16">
                <div className="max-w-screen-2xl mx-auto px-4 md:px-20">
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
        </section>
    );
};

export default Section3;
