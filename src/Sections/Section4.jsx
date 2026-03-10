import React from "react";
import { ArrowUpRight, Star, Phone } from "lucide-react";
import { motion } from "framer-motion";

const Section4 = () => {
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

    const stats = [
        {
            value: "23+",
            label: "With 23 years of experience, we've earned hundreds of awards and certificates.",
            borderColor: "border-[#ff6b6b]"
        },
        {
            value: "10",
            label: "Offices in 4 countries around the world - The United States of America, Germany, Poland, and Canada",
            borderColor: "border-[#4dabf7]"
        },
        {
            value: "250+",
            label: "We employ over 250 certified full-time professionals with 23 years of experience.",
            borderColor: "border-[#fcc419]"
        },
        {
            value: "3500+",
            label: "More than 3,500 successfully implemented projects with 23 years of experience.",
            borderColor: "border-[#51cf66]"
        }
    ];

    return (
        <>
            <section className="bg-[#F6F1F0] py-24 px-4 md:px-20 overflow-hidden">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.7fr_1.3fr] items-start gap-10 border-b-2 border-white pb-22">

                    {/* Left Side: Images & Reviews */}
                    <div className="relative flex flex-col items-center lg:items-start border-r-2 border-white ">
                        {/* Clutch Review Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-white p-6 rounded-2xl shadow-sm flex gap-4 justify-center items-center w-64 mb-12"
                        >
                            <div className="flex flex-col items-center">
                                <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-2">Reviewed On</p>
                                <div className="flex items-center space-x-1 mb-1">
                                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo.png" alt="" />
                                </div>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="flex text-orange-500 mb-1">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                                </div>
                                <p className="text-[12px] text-gray-400 font-medium">121 Reviews</p>
                            </div>
                        </motion.div>

                        {/* Main Image Container */}
                        <div className="relative w-full max-w-sm">


                            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/chooses/choose1.jpg"
                                    alt="Logistics Professional"
                                    className="w-full h-auto object-cover"
                                />
                            </div>

                            {/* Little yellow decoration */}
                            <div className="absolute -top-8 left-6 z-20 w-30 h-20">
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/choose-shape1.png" alt="" className="absolute w-full h-full object-contain" />
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/choose-shape2.png" alt="" className="absolute bottom-2 right-6 " />
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Content & Stats Grid */}
                    <div>
                        <div className="flex items-center relative space-x-4 mb-4">
                            <div className="absolute w-8 h-[3px] -left-15 bg-[#ff6d5a]"></div>
                        </div>

                        <div className="flex justify-between items-start mb-8">
                            <h2 className="text-4xl md:text-5xl font-bold text-[#1e293b] leading-tight max-w-xl">
                                Why Choose Torado For Logistics
                            </h2>
                            <div className=" md:block hidden">
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/choose-shape3.png" alt="" />
                            </div>
                        </div>

                        <p className="text-[#64748b] text-lg mb-12 leading-relaxed max-w-2xl">
                            Our objective is to develop a profitable and effective solution that helps clients
                            expand their businesses and overcome financial constraints. We are committed to
                            exceptional service.
                        </p>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3 border-t border-gray-200/50 pt-12">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className={`pt-8 border-t-4 ${stat.borderColor} group cursor-pointer`}
                                >
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-4xl md:text-6xl font-bold text-[#1e293b]">{stat.value}</span>
                                        <ArrowUpRight className="text-gray-300 group-hover:text-[#1e293b] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" size={32} />
                                    </div>
                                    <p className="text-[#64748b] text-sm leading-relaxed pr-8 font-medium">
                                        {stat.label}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* 6 Steps To A More Profitable Supply Chain */}
                <div className="max-w-7xl mx-auto pt-24 relative py-15">
                    <div className="grid lg:grid-cols-2 gap-12 mb-16">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] leading-tight mb-8">
                                6 Steps To A More Profitable Supply Chain
                            </h2>
                            <p className="text-[#64748b] text-lg leading-relaxed">
                                Our objective is to develop a profitable and effective solution that helps clients
                                expand their businesses and overcome financial constraints. We are committed to
                                exceptional service.
                            </p>
                        </div>

                        <div className="relative">
                            <div className="relative z-10 rounded-3xl overflow-hidden  ">
                                <img
                                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/productivitys/product-image1.jpg"
                                    alt="Supply Chain"
                                    className="w-full h-auto object-cover"
                                />
                            </div>
                            {/* Decorative shape */}
                            <motion.div className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-24"
                                initial={{ y: -30 }}
                                animate={{ y: 30 }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    repeatType: "reverse"
                                }}>
                                <img
                                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/product-style2-shape1.png"
                                    alt=""
                                    className="w-full h-full object-contain"
                                />
                            </motion.div>
                            <motion.div
                                initial={{ x: -30 }}
                                animate={{ x: 30 }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    repeatType: "reverse"
                                }}
                            >
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/product-shape2.png" alt="" className="absolute -bottom-40  z-10 -right-10
                                "/>
                            </motion.div>
                        </div>
                    </div>

                    {/* Steps Grid */}
                    <div className="md:absolute bottom-5 z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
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
            </section>
        </>
    );
};

export default Section4;
