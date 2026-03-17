import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Truck, Settings, BarChart, Globe, Ship, Plane, FileText, Share2 } from 'lucide-react';
import Section8 from '../Sections/Section8';

const OurService = () => {
    const services = [
        {
            title: "Fleet Management Service",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Truck size={40} className="text-[#27ae60]" />,
            iconBg: "bg-[#27ae60]/10",
            color: "text-[#27ae60]"
        },
        {
            title: "Supply Chain Solution",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Share2 size={40} className="text-[#f1c40f]" />,
            iconBg: "bg-[#f1c40f]/10",
            color: "text-[#f1c40f]"
        },
        {
            title: "Transportation Solution",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Settings size={40} className="text-[#007aff]" />,
            iconBg: "bg-[#007aff]/10",
            color: "text-[#007aff]"
        },
        {
            title: "E-commerce Fulfillment",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Globe size={40} className="text-[#ff6d5a]" />,
            iconBg: "bg-[#ff6d5a]/10",
            color: "text-[#ff6d5a]"
        },
        {
            title: "Ocean Freight",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Ship size={40} className="text-[#007aff]" />,
            iconBg: "bg-[#007aff]/10",
            color: "text-[#007aff]"
        },
        {
            title: "Road Freight",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Truck size={40} className="text-[#27ae60]" />,
            iconBg: "bg-[#27ae60]/10",
            color: "text-[#27ae60]"
        },
        {
            title: "Air Freight",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <Plane size={40} className="text-[#ff6d5a]" />,
            iconBg: "bg-[#ff6d5a]/10",
            color: "text-[#ff6d5a]"
        },
        {
            title: "Contract Logistics",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            icon: <FileText size={40} className="text-[#f1c40f]" />,
            iconBg: "bg-[#f1c40f]/10",
            color: "text-[#f1c40f]"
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

  return (
    <>
        {/* Page Header / Hero Section */}
        <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 md:mb-0"
                    >
                        Services
                    </motion.h1>
                    <motion.nav
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                    >
                        <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                        <ChevronRight size={16} />
                        <span className="text-[#ff6d5a]">SERVICES</span>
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

        {/* Services Grid Section */}
        <section className="py-24 px-4 md:px-8 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] leading-tight max-w-2xl mx-auto">
                        Services That We Provide For Your Logistics
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[#f8f7f0] px-8 py-10 flex flex-col items-start transition-all duration-300 hover:-translate-y-2 group"
                        >
                            <div className={`relative mb-8 w-20 h-20 rounded-full flex items-center justify-center`}>
                                <div className="absolute inset-0 bg-white rounded-full translate-x-2 translate-y-1 border border-gray-100/50"></div>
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
                                className="mt-auto inline-flex items-center space-x-2 text-[#ff6d5a] font-bold text-[13px] tracking-widest uppercase"
                            >
                                <span>Learn More</span>
                                <ArrowRight size={16} />
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>

        {/* Call To Action Section */}
        <section className="py-20 relative overflow-hidden bg-white mb-10 ">
            {/* Big Background Text */}
            <div className="absolute w-full flex justify-center text-[12vw] font-black opacity-5 top-2 whitespace-nowrap z-0 pointer-events-none select-none">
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

        {/* Video / Watch How Section */}
        <Section8 />

        {/* Partners Logos Section */}
        <div className="py-20 border-t border-gray-100 overflow-hidden bg-white">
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
    </>
  )
}

export default OurService