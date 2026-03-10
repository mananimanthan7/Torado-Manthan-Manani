import React from 'react';
import { ArrowRight, Play, Star, Headphones } from 'lucide-react';
import { MdHeadsetMic } from "react-icons/md";
import { motion } from "framer-motion";
import { IoIosStar } from "react-icons/io";


const Section1 = () => {
    return (
        <section className="relative bg-[#F0EFEA] lg:h-[900px] h-[800px] overflow-hidden pt-16 lg:pt-24 pb-20 lg:pb-32 px-4 md:px-8">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape1.png" alt="" className='absolute top-0 left-0 z-0' />
                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape2.png" alt="" className='absolute bottom-0 right-0 z-0' />
                {/* Left Column: Content */}
                <div className="z-10">
                    <h1 className="text-xl md:text-2xl lg:text-[54px] font-bold text-[#000] leading-[1.4] mb-8 tracking-tight">
                        Efficiency in Motion: <br className="hidden lg:block" />
                        Your Most Trusted <br className="hidden lg:block" />
                        Logistics Partner
                    </h1>
                    <p className="text-[#64748b] text-lg leading-relaxed mb-6 max-w-xl font-medium">
                        Torado is a leading logistics company dedicated to providing comprehensive and
                        efficient solutions for businesses of all sizes. With our extensive industry
                        experience and commitment to excellence.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-8">
                        <button className="bg-[#ff6d5a] text-white px-6 lg:px-8 py-3 lg:py-3 font-bold shadow-xl shadow-[#ff6d5a]/20 hover:bg-[#ff5a45] transition-all hover:scale-105 active:scale-95">
                            Get Started
                        </button>
                        <button className="border border-green-500 text-[#1e293b] px-6 lg:px-8 py-3 lg:py-3 font-bold hover:bg-white hover:shadow-md transition-all">
                            Our Services
                        </button>
                    </div>

                    <a href="#" className="group flex items-center space-x-2 text-[#ff6d5a] font-bold text-[15px] tracking-wider uppercase">
                        <span className="border-b-2 border-transparent group-hover:text-blue-500 w-75 transition-all">See how Torado Logistic Works</span>
                        <ArrowRight size={20} className="group-hover:-translate-x-2 transition-transform duration-500 group-hover:text-blue-500 -ml-3" />
                    </a>
                </div>
                {/* Right Column: Visual Assets */}
                <div className="relative mt-12 lg:mt-0 lg:ml-10 ">
                    <div>
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/hero1.jpg" alt="" className='w-1/2 my-5 lg:w-66 lg:h-66 rounded-3xl absolute lg:-top-60 h-56.5 pr-2' />
                        <motion.img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape4.png"
                            alt=""
                            className="absolute -top-45 right-42 z-10 lg:block hidden"
                            animate={{ y: [0, -30, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <motion.img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape3.png"
                            alt=""
                            className="absolute -top-50 right-18 z-10"
                            animate={{ x: [0, 30, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <motion.img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape5.png"
                            alt=""
                            className="absolute -bottom-40 -left-30"
                            animate={{ x: [0, 30, 0] }}
                            transition={{
                                duration: 5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                        <div className='hidden lg:block'>

                            <div className="w-36 h-36 bg-orange-500 text-white lg:bg-transparent rounded-full border border-orange-500 absolute md:top-12 md:left-38 top-10 left-55 z-10 flex flex-col justify-center items-center text-center lg:text-orange-500 hover:bg-orange-500 hover:text-white transition-all duration-500 cursor-pointer ">
                                <MdHeadsetMic className="text-4xl" />
                                <p className=" font-semibold">Talk to us</p>
                            </div>
                        </div>

                    </div>
                    <div className='absolute top-5 rounded-2xl lg:w-66 lg:h-60 w-1/2 right-0 overflow-hidden'>
                        <video
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/hero2.mp4"
                            className='w-full h-full object-cover'
                            autoPlay
                            muted
                            loop
                            playsInline
                        ></video>
                    </div>
                </div>
                <motion.img
                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape6.png"
                    alt=""
                    className="absolute left-215 bottom-32"
                    animate={{ rotate: 360 }}
                    transition={{
                        repeat: Infinity,
                        duration: 6,
                        ease: "linear"
                    }}
                />
                <motion.img
                    src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape7.png"
                    alt=""
                    className="absolute left-155 bottom-5"
                    animate={{ x: [0, 30, 0] }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <div className='absolute flex gap-2 md:gap-4 md:bottom-90 lg:bottom-18 bottom-68'>
                    <div className='flex flex-col'>
                        <p>REVIEWED ON</p>
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo.png" alt="" />
                    </div>
                    <div>
                        <p className='flex gap-1 text-orange-500'><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /><IoIosStar /></p>
                        <p>121 Reviews   </p>
                    </div>
                    <div className='flex flex-col gap-1 h-5'>
                        <div className='flex gap-1'>
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/star1.svg" alt="" />
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/star1.svg" alt="" />
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/star1.svg" alt="" />
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/star1.svg" alt="" />
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/star1.svg" alt="" />
                        </div>
                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo2.png" alt="" />
                    </div>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo3.png" alt="" className='w-12 h-12 ml-10 hidden md:block' />
                </div>
            </div>
        </section>
    );
};

export default Section1;
