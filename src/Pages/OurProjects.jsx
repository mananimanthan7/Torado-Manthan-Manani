import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight } from 'lucide-react';

const OurProjects = () => {
    const projects = [
        {
            title: "Warehouse Expansion and Optimization Project: Enhancing Storage Capacity and Efficiency",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project5.jpg"
        },
        {
            title: "Optimizing Inventory Management: A Case Study in Reducing Costs and Improving Efficiency",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project6.jpg"
        },
        {
            title: "Supply Chain Integration: A Case Study in Enhancing Collaboration and Coordination",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/inner-project3.jpg"
        },
        {
            title: "Inventory Management System Implementation Project: Streamlining Stock Control and Replenishment",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/inner-project4.jpg"
        },
        {
            title: "Vendor Relationship Management Project: Strengthening Partnerships and Performance",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/inner-project5.jpg"
        },
        {
            title: "Cross-Docking Implementation Project: Accelerating Product Flow and Reducing Storage Time",
            description: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/inner-project6.jpg"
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
                            Projects
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">PROJECTS</span>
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

            {/* Projects Grid Section */}
            <section className="py-24 px-4 bg-white overflow-hidden">
                <div className="max-w-[1300px] mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-[40px] font-black text-[#111827]">
                            Our Successful Projects
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                        {projects.map((project, index) => (
                            <motion.div 
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group bg-[#f8f9fa] rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-500"
                            >
                                <div className="p-4 bg-white">
                                    <div className="overflow-hidden rounded-xl h-[300px]">
                                        <img 
                                            src={project.image} 
                                            alt={project.title} 
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                </div>
                                <div className="p-8 pb-10">
                                    <h3 className="text-xl font-bold text-[#111827] mb-4 leading-snug group-hover:text-[#ff6d5a] transition-colors line-clamp-2 pr-6">
                                        <Link to="#">{project.title}</Link>
                                    </h3>
                                    <p className="text-[#64748b] text-[15px] leading-relaxed mb-6 font-medium">
                                        {project.description}
                                    </p>
                                    <Link to="#" className="flex items-center text-[#007aff] text-[13px] font-bold uppercase tracking-widest gap-2">
                                        LEARN MORE
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center">
                        <button className="bg-[#007aff] hover:bg-blue-700 text-white text-[13px] font-bold uppercase tracking-wider py-4 px-10 rounded transition-colors shadow-lg shadow-blue-500/30">
                            Load More
                        </button>
                    </div>
                </div>
            </section>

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
    );
};

export default OurProjects;
