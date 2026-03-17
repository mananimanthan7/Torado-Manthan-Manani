import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ArrowUpRight, Play, Star, X } from "lucide-react";
import { Link } from "react-router-dom";
import Section2 from "../Sections/Section2";
import Section7 from "../Sections/Section7";
import Section9 from "../Sections/Section9";
const About = () => {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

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

    const testimonials = [
        {
            name: "Jane Ronan",
            role: "Owner of Wisdom Corporate",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial1.png",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
            stars: 5,
            platform: "Clutch",
            platformRating: "5.0"
        },
        {
            name: "Victor James",
            role: "Owner of Banco Investment",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial2.png",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
            stars: 5,
            platform: "Clutch",
            platformRating: "5.0"
        },
        {
            name: "Walter White",
            role: "Owner of Solar IT Solution",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/tstimonial3.png",
            text: "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.",
            stars: 5,
            platform: "Clutch",
            platformRating: "5.0"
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
        <div>
            {/* Page Header / Hero Section */}
            <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 md:mb-0"
                        >
                            About Us
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">About Us</span>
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

            <Section2 />
            {/* Why Choose Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-2 tracking-tight">
                            Why Choose Torado For Logistics
                        </h2>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-16">
                        {/* Stat 1 */}
                        <div className="group">
                            <div className="w-full h-0.5 bg-[#ff6d5a] mb-8 transition-all duration-300 group-hover:w-1/2"></div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-5xl md:text-6xl font-black text-[#111827]">23+</h3>
                                <ArrowUpRight className="text-[#111827]" size={36} strokeWidth={1} />
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                With 23 years of experience, we've earned hundreds of awards and certificates.
                            </p>
                        </div>

                        {/* Stat 2 */}
                        <div className="group">
                            <div className="w-full h-0.5 bg-[#4372ff] mb-8 transition-all duration-300 group-hover:w-1/2"></div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-5xl md:text-6xl font-black text-[#111827]">10</h3>
                                <ArrowUpRight className="text-[#111827]" size={36} strokeWidth={1} />
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                Offices in 4 countries around the world - The United States of America, Germany, Poland, and Canada
                            </p>
                        </div>

                        {/* Stat 3 */}
                        <div className="group">
                            <div className="w-full h-0.5 bg-[#1bc059] mb-8 transition-all duration-300 group-hover:w-1/2"></div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-5xl md:text-6xl font-black text-[#111827]">3500+</h3>
                                <ArrowUpRight className="text-[#111827]" size={36} strokeWidth={1} />
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                More than 3,500 successfully implemented projects with 23 years of experience.
                            </p>
                        </div>
                    </div>

                    {/* Video Image Section */}
                    <div className="relative rounded-lg overflow-hidden mb-16 group">
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/chooses/choose-video.jpg"
                            alt="Choose Torado"
                            className="w-full h-[400px] md:h-[500px] object-cover transition-transform duration-700"
                        />
                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <button 
                                onClick={() => setIsVideoOpen(true)}
                                className="w-20 h-20 bg-[#4372ff] rounded-full flex items-center justify-center text-white shadow-xl transition-all duration-300 z-10"
                            >
                                <Play fill="currentColor" size={28} className="ml-2" />
                            </button>
                        </div>
                    </div>

                    {/* Mission & Vision Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 pt-4">
                        {/* Mission */}
                        <div>
                            <h4 className="text-xl font-bold text-[#111827] mb-4">Our Mission</h4>
                            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                                Our objective is to develop a profitable and effective solution that helps
                                clients expand their businesses and overcome financial constraints. We are
                                dedicated to providing world-class logistics and supply chain services.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="relative">
                            <div className="hidden md:block absolute -left-8 md:-left-10 top-3 w-4 md:w-5 h-0.5 bg-[#ff6d5a]"></div>
                            <h4 className="text-xl font-bold text-[#111827] mb-4">Our Vision</h4>
                            <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                                Creating a revolutionized process for efficient transporting of freight across
                                the nation. Our objective is to develop a profitable and effective solution that
                                supports global connectivity seamlessly and affordably.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-[#F6F1F0] py-24 px-4 md:px-20 overflow-hidden">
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

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-30 items-center pt-20">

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

            {/* Testimonials Grid Section */}
            <section className="py-24 px-4 md:px-8 bg-white relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-[#111827]"
                        >
                            What Our Clients Say
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group bg-[#F3F5F9] rounded-[10px] p-8 md:p-10 relative"
                            >
                                {/* Header with Profile */}
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm transition-transform duration-500 group-hover:scale-110">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-[#111827] group-hover:text-[#ff6d5a] transition-colors duration-300">
                                            {item.name}
                                        </h3>
                                        <p className="text-[#64748b] text-sm font-medium">
                                            {item.role}
                                        </p>
                                    </div>

                                    {/* Quote Icon */}
                                    <div className="absolute top-10 right-10">
                                        <svg width="30" height="30" viewBox="0 0 26 23" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#ffcc00] fill-current">
                                            <path d="M6.5 0C2.91 0 0 2.91 0 6.5V22.75H10.8333V9.75H4.33333C4.33333 7.95 5.78333 6.5 7.58333 6.5V0H6.5ZM21.6667 0C18.0767 0 15.1667 2.91 15.1667 6.5V22.75H26V9.75H19.5C19.5 7.95 20.95 6.5 22.75 6.5V0H21.6667Z" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Testimonial Text */}
                                <p className="text-[#111827] text-lg leading-relaxed mb-10 font-medium">
                                    Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints.
                                </p>

                                {/* Footer with Rating */}
                                <div className="flex items-center gap-6 pt-5">
                                    <div className="flex flex-col">
                                        {/* <span className="text-[10px] font-bold text-[#64748b] uppercase tracking-widest mb-1">Reviewed on</span> */}
                                        <div className="flex items-center gap-3">
                                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo.png" alt="Clutch" className="h-4" />
                                            <span className="text-[#111827] font-extrabold text-lg leading-none">{item.platformRating}</span>
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} className={`fill-[#ff6d5a] text-[#ff6d5a]`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    {/* Partners Logos Section */}
                    <div className="py-20 border-t border-gray-100 overflow-hidden">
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
                                                className="h-10 md:h-12 w-auto object-contain"
                                            />
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Section7/>
            <Section9/>

            {/* Video Modal */}
            {isVideoOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
                    {/* Backdrop */}
                    <div 
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={() => setIsVideoOpen(false)}
                    ></div>
                    
                    {/* Modal Content */}
                    <div className="relative w-full max-w-5xl z-10">
                        {/* Close Button */}
                        <button 
                            onClick={() => setIsVideoOpen(false)}
                            className="absolute -top-12 right-0 md:-right-12 lg:-right-16 text-white/70 hover:text-white transition-colors hover:scale-110"
                            aria-label="Close video"
                        >
                            <X size={36} />
                        </button>
                        
                        {/* 16:9 Aspect Ratio Container */}
                        <div className="relative pt-[56.25%] w-full rounded-xl overflow-hidden shadow-2xl bg-black">
                            <iframe 
                                className="absolute inset-0 w-full h-full"
                                src="https://www.youtube.com/embed/3nQNiWdeH2Q?si=ErKPdyG2WpR06d_b&autoplay=1" 
                                title="YouTube video player" 
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};
export default About