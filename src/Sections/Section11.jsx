import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, EffectFade } from 'swiper/modules';
import { FaStar, FaHeadset, FaArrowRight } from 'react-icons/fa';
import { BsArrowLeft, BsArrowRight } from 'react-icons/bs';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { motion } from 'framer-motion';

const slides = [
    {
        bg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/hero2-bg1.jpg',
        title: 'Best Seamless Solutions for Your \n Supply Chain Success',
        subtitle: 'Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.'
    },
    {
        bg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/hero2-bg2.jpg',
        title: 'Delivering Excellence: the Power \n of Logistics & Supply Chain',
        subtitle: 'Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.'
    }
];

const Section11 = () => {
    return (
        <section className="relative w-full h-screen min-h-[900px] overflow-hidden group font-sans">
            <motion.img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero2-shape1.png" alt="" className='absolute bottom-0 left-120 z-10'
                animate={{ x: [-20, 0, -20] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
            <Swiper
                modules={[Navigation, Autoplay, EffectFade]}
                navigation={{
                    nextEl: '.swiper-button-next-custom',
                    prevEl: '.swiper-button-prev-custom',
                }}
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                effect="fade"
                loop={true}
                allowTouchMove={true}
                className="w-full h-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        {({ isActive }) => (
                            <div
                                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat  before:to-transparent"
                                style={{ backgroundImage: `url(${slide.bg})` }}
                            >
                                <div className="container mx-auto h-full flex flex-col justify-center px-6 md:px-12 lg:px-20 ">
                                    <div className={`max-w-4xl z-10 transition-all duration-1000 ease-in-out ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                                        <h1 className="text-xl md:text-2xl lg:text-[42px] font-bold text-white leading-[1.1] mb-6 whitespace-pre-line tracking-tight drop-shadow-md">
                                            {slide.title}
                                        </h1>
                                        <p className="text-gray-200 text-base md:text-[17px] mb-10 max-w-2xl leading-relaxed">
                                            {slide.subtitle}
                                        </p>

                                        <div className="flex flex-wrap items-center gap-4 mb-10">
                                            <button className="bg-[#ff5e5e] hover:bg-white hover:text-black hover:shadow-lg text-white px-8 py-3.5 rounded text-[15px] font-bold transition-all duration-300">
                                                Get Started
                                            </button>
                                            <button className="bg-[#0b66fe] hover:bg-white hover:text-black hover:shadow-lg text-white px-8 py-3.5 rounded text-[15px] font-bold transition-all duration-300">
                                                Our Services
                                            </button>
                                        </div>

                                        <a href="#" className="inline-flex items-center gap-2 text-[#ffb700] hover:text-yellow-300 font-bold text-[13px] tracking-widest uppercase transition-colors">
                                            SEE HOW TORADO LOGISTIC WORKS <FaArrowRight className="text-lg ml-1" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Navigation Arrows */}
            <button className="swiper-button-prev-custom absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center text-white hover:text-[#ff5e5e] transition-all cursor-pointer">
                <BsArrowLeft className="text-3xl font-light" />
            </button>
            <button className="swiper-button-next-custom absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center text-white hover:text-[#ff5e5e] transition-all cursor-pointer">
                <BsArrowRight className="text-3xl font-light" />
            </button>


            {/* Reviews positioning block */}
            <div className="absolute bottom-36 left-6 md:left-12 lg:left-20 z-20 flex flex-wrap items-center gap-10 md:gap-14">
                {/* Clutch */}
                <div className="flex items-center gap-4">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-gray-300 font-bold tracking-[0.2em] mb-0.5">REVIEWED ON</span>
                        <span className="text-[28px] font-extrabold text-white tracking-tight leading-none flex items-center">
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo-white.png" alt="" />
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 items-start mt-2">
                        <div className="flex text-[#ff5e5e] text-[15px] gap-0.5">
                            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                        </div>
                        <span className="text-white text-[13px] font-medium">121 Reviews</span>
                    </div>
                </div>

                {/* Trustpilot */}
                <div className="flex flex-col gap-1.5 items-start mt-3">
                    <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-[22px] h-[22px] bg-[#00b67a] flex items-center justify-center text-white text-[11px] rounded-[1px]">
                                <FaStar />
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center gap-1.5 font-bold text-white text-[15px] mt-0.5">
                        <div className="text-[#00b67a] text-lg">
                            <FaStar />
                        </div>
                        Trustpilot
                    </div>
                </div>
            </div>

            {/* Talk To Us Floating Button */}
            <div className="absolute bottom-12 right-6 md:right-12 lg:right-20 z-20">
                <button className="w-[110px] h-[110px] bg-[#ff5e5e] hover:bg-transparent rounded-full flex flex-col items-center justify-center text-white transition-all duration-300 shadow-[0_10px_30px_rgba(255,94,94,0.4)] hover:scale-105 group/btn">
                    <FaHeadset className="text-[32px] mb-1.5 transition-transform group-hover/btn:-rotate-12" />
                    <span className="font-bold text-[13px] tracking-wide">Talk To Us</span>
                </button>
            </div>
        </section>
    )
}

export default Section11