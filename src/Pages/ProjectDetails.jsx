import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Check, ArrowLeft, ArrowRight } from 'lucide-react';

const ProjectDetails = () => {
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
                            Project Details
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">PROJECT DETAILS</span>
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

            {/* Main Content */}
            <section className="py-24 bg-white relative">
                <div className="max-w-[1000px] mx-auto px-4 md:px-8">
                    
                    <h2 className="text-3xl md:text-[38px] font-bold text-[#111827] leading-tight mb-4">
                        SAP TM And Third-Party Solutions Integration for a Transport Company
                    </h2>

                    <div className="flex items-center space-x-4 text-[#64748b] text-[15px] font-medium mb-10">
                        <span>Duration: 2 Months</span>
                        <span className="text-[#ff6d5a]">—</span>
                        <span>Budget: $1000-1200</span>
                    </div>

                    <img 
                        src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project-details1.jpg" 
                        alt="Project Overview" 
                        className="w-full h-auto rounded-2xl z-10 relative mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] object-cover max-h-[500px]"
                    />

                    {/* Customer Block */}
                    <div className="bg-[#f2f8ff] border-l-4 border-[#007aff] p-8 md:p-10 mb-8 flex flex-col md:flex-row gap-6 md:gap-12 rounded-r">
                        <div className="md:w-1/4">
                            <span className="font-extrabold text-[#111827] text-lg">Customer</span>
                        </div>
                        <div className="md:w-3/4">
                            <p className="text-[#475569] text-[15px] leading-relaxed font-medium">
                                Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                            </p>
                        </div>
                    </div>

                    <p className="text-[#64748b] text-[15px] leading-relaxed mb-6">
                        Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                    </p>
                    <p className="text-[#64748b] text-[15px] leading-relaxed mb-12">
                        Our client's requirement varies from seeking single service or bundled packages for customs clearance, airport cargo collections, or drop-offs to final mile connections and management of final mile to the customer door or just performing the full operational spec through consolidation and fulfillment.
                    </p>

                    {/* Challenge Block */}
                    <div className="bg-[#fff5f4] border-l-4 border-[#ff6d5a] p-8 md:p-10 mb-12 flex flex-col md:flex-row gap-6 md:gap-12 rounded-r">
                        <div className="md:w-1/4">
                            <span className="font-extrabold text-[#111827] text-lg">Challenge</span>
                        </div>
                        <div className="md:w-3/4">
                            <p className="text-[#475569] text-[15px] leading-relaxed font-medium">
                                Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                            </p>
                        </div>
                    </div>

                    {/* Feature List */}
                    <ul className="space-y-4 mb-12 pl-4 md:pl-0 md:ml-12">
                        {[
                            'Optimizing supply chains',
                            'Streamlining operations to ensure seamless transportation',
                            'Extensive industry-level experience',
                            'A commitment to excellence'
                        ].map((item, i) => (
                            <li key={i} className="flex items-center text-[#111827] font-bold text-[15px]">
                                <Check className="text-[#007aff] mr-4" size={20} strokeWidth={3} />
                                {item}
                            </li>
                        ))}
                    </ul>

                    {/* Solution Block */}
                    <div className="bg-[#f0fff4] border-l-4 border-[#3CB879] p-8 md:p-10 mb-8 flex flex-col md:flex-row gap-6 md:gap-12 rounded-r">
                        <div className="md:w-1/4">
                            <span className="font-extrabold text-[#111827] text-lg">Solution</span>
                        </div>
                        <div className="md:w-3/4">
                            <p className="text-[#475569] text-[15px] leading-relaxed font-medium">
                                Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                            </p>
                        </div>
                    </div>

                    <p className="text-[#64748b] text-[15px] leading-relaxed mb-6">
                        Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                    </p>
                    <p className="text-[#64748b] text-[15px] leading-relaxed mb-12">
                        Our client's requirement varies from seeking single service or bundled packages for customs clearance, airport cargo collections, or drop-offs to final mile connections and management of final mile to the customer door or just performing the full operational spec through consolidation and fulfillment.
                    </p>

                    {/* Image Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <img 
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project5.jpg" 
                            alt="Forklift" 
                            className="w-full h-[250px] object-cover rounded shadow-lg"
                        />
                        <img 
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/inner-project4.jpg" 
                            alt="Warehouse Worker" 
                            className="w-full h-[250px] object-cover rounded shadow-lg"
                        />
                    </div>

                    <p className="text-[#64748b] text-[15px] leading-relaxed mb-16">
                        cargo collections, or drop-offs to final mile connections and management of final mile to the customer door or just performing the full operational spec through consolidation and fulfillment.
                    </p>

                    {/* Prev / Next Pagination */}
                    <div className="flex flex-col sm:flex-row justify-between items-center py-6 border-t border-gray-100 gap-4">
                        <Link to="#" className="flex items-center text-[#ff6d5a] text-xs font-bold uppercase tracking-widest hover:text-[#111827] transition-colors gap-2">
                            <ArrowLeft size={16} />
                            PREVIOUS PROJECT
                        </Link>
                        <Link to="#" className="flex items-center text-[#ff6d5a] text-xs font-bold uppercase tracking-widest hover:text-[#111827] transition-colors gap-2">
                            NEXT PROJECT
                            <ArrowRight size={16} />
                        </Link>
                    </div>

                </div>
            </section>
        </>
    );
};

export default ProjectDetails;
