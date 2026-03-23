import React from 'react';
import { Check, ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { IoIosStar } from 'react-icons/io';
import { useState } from "react";

const Section19 = () => {
    const features = [
        "Optimizing supply chains",
        "Streamlining operations to ensure seamless transportation",
        "Extensive industry-level experience",
        "A commitment to excellence"
    ];

    const steps = [
        {
            title: "Feasibility of Product",
            icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product1.svg"
        },
        {
            title: "Sourcing Network",
            icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product2.svg"
        },
        {
            title: "Manufacturing Monitoring",
            icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product3.svg"
        },
        {
            title: "Inspect Goods",
            icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product4.svg"
        },
        {
            title: "Shipping from China",
            icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product5.svg"
        },
        {
            title: "Improving R.O.I",
            icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product6.svg"
        }
    ];

    const [openVideo, setOpenVideo] = useState(false);

    return (
        <section className="pt-18 pb-48 px-4 md:px-8 bg-[#F6F1F0] overflow-hidden">
            <div className='max-w-7xl h-auto mx-auto '>
                {/* Steps Grid */}
                <div className="bottom-5 z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white p-6 rounded-2xl shadow-sm  transition-all duration-300 flex flex-col items-center text-center"
                        >
                            <div className="mb-6 transform transition-transform duration-300 rounded-full bg-[#f1f1f1]">
                                <img src={step.icon} alt={step.title} className="w-18 h-18" />
                            </div>
                            <h3 className="text-[#1e293b] font-bold text-base leading-tight hover:text-orange-500 duration-500 cursor-pointer">
                                {step.title}
                            </h3>
                        </motion.div>
                    ))}
                </div>
            </div>
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 mt-20">

                {/* Left Column: Overlapping Images */}
                <div className="relative mb-20 lg:mb-0">
                    <motion.img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/service-provide-shape1.png" alt="" className='z-10 absolute -bottom-10 left-80'
                        animate={{ y: [0, 30, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                    />
                    <motion.img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/service-provide-shape2.png" alt="" className='z-10 absolute -bottom-20 left-180'
                        animate={{ y: [0, 30, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                    />

                    <div className="relative w-full h-full overflow-hidden lg:-mt-13 
                    " >
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/trusteds/trusted1.jpg"
                            alt="Warehouse Staff"
                            className="w-[90%] lg:w-[80%] h-full object-cover 
                            "
                        />
                    </div>
                    {/* Overlapping small image */}
                    <div className="absolute -bottom-16 -right-4 lg:-bottom-32 lg:-right-15 w-[55%] lg:w-1/2 rounded-3xl overflow-hidden shadow-2xl">
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/trusteds/trusted2.jpg"
                            alt="Warehouse Staff"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Decorative Shape */}
                    <div className="absolute -top-10 -left-10 z-[-1] opacity-20">
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape1.png" alt="" className="w-40" />
                    </div>
                </div>

                {/* Right Column: Content */}
                <div className="lg:pl-8">
                    <h2 className="text-3xl md:text-5xl font-bold text-[#1e293b] leading-[1.2] mb-6">
                        Global System Integrator Trusted by Fortune 500 Companies
                    </h2>

                    <p className="text-[#64748b] text-lg mb-8 leading-relaxed">
                        Torado is a leading logistics company dedicated to providing comprehensive and
                        efficient solutions for businesses of all sizes. With our extensive industry
                        experience and commitment to excellence.
                    </p>

                    <ul className="space-y-4 mb-10">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-start space-x-3 text-[#1e293b] font-semibold">
                                <div className="mt-1 bg-[#007aff]/10 p-1 rounded-full">
                                    <Check size={18} className="text-[#007aff]" />
                                </div>
                                <span className="text-[17px]">{feature}</span>
                            </li>
                        ))}
                    </ul>

                    <a href="#" className="group flex items-center space-x-2 text-green-400 font-bold text-[15px] tracking-wider uppercase">
                        <span className="border-b-2 border-transparent group-hover:text-[#ff6d5a] w-75 transition-all">Know More About Torado</span>
                        <ArrowRight size={20} className="group-hover:-translate-x-2 transition-transform duration-500 group-hover:text-[#ff6d5a] -ml-15" />
                    </a>

                    <div className="mt-10 relative">
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/trusteds/trusted3.jpg"
                            alt=""
                            className="w-60 h-35 rounded-2xl object-cover absolute right-24"
                        />

                        <div
                            onClick={() => setOpenVideo(true)}
                            className="absolute w-12 h-12 bg-blue-600 rounded-full top-10 right-48 flex justify-center items-center cursor-pointer"
                        >
                            <Play className="text-white text-2xl" />
                        </div>
                    </div>
                    {openVideo && (
                        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                            <div className="relative w-[1100px]">

                                <button
                                    onClick={() => setOpenVideo(false)}
                                    className="absolute -top-10 right-0 text-white text-2xl"
                                >
                                    ✕
                                </button>

                                <iframe
                                    width="100%"
                                    height="600"
                                    src="https://www.youtube.com/embed/3nQNiWdeH2Q"
                                    title="YouTube video"
                                    allowFullScreen
                                    className="rounded-lg"
                                ></iframe>

                            </div>
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
};

export default Section19;
