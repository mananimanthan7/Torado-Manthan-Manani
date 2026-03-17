import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Check, ArrowUpRight } from 'lucide-react'

const OurServiceDetails = () => {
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
                            Service Details
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">SERVICE DETAILS</span>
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

            {/* Main Content Area */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        
                        {/* Left Sidebar (col-span-4) */}
                        <div className="lg:col-span-4">
                            
                            {/* Service Links Menu */}
                            <div className="bg-[#F3F5F9] p-8 rounded-sm mb-10">
                                <ul className="space-y-0">
                                    {[
                                        'Fleet Management Service',
                                        'Supply Chain Solution',
                                        'Custom Solution Service',
                                        'Transportation Solution',
                                        'Ocean Freight',
                                        'Air Freight',
                                        'Road Freight',
                                        'Contract Logistics'
                                    ].map((service, i) => (
                                        <li key={i} className="border-b border-gray-200 last:border-0 py-4 first:pt-0 last:pb-0">
                                            <Link to="#" className={`text-sm md:text-[15px] transition-colors ${service === 'Supply Chain Solution' ? 'font-black text-[#111827]' : 'text-[#111827] hover:text-[#ff6d5a] font-medium'}`}>
                                                {service}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* CTA Box */}
                            <div className="bg-[#ff6d5a] rounded-sm p-10 relative overflow-hidden">
                                <div className="absolute top-10 right-10 w-4 h-4 rounded-full bg-[#ffcc00]"></div>
                                <div className="absolute bottom-10 left-10 w-6 h-6 rounded-full border-4 border-[#007aff] opacity-60 border-t-transparent border-r-transparent -rotate-45"></div>
                                
                                <h3 className="text-[28px] leading-tight font-bold text-white mb-4 relative z-10">How Can We Help You Let Us Know?</h3>
                                <p className="text-white/90 text-[15px] leading-relaxed mb-8 font-medium relative z-10 pr-4">We understand the importance of approaching each work integrally and believe in the power of simple and easy communication.</p>
                                <Link to="/contact" className="inline-block bg-[#111827] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#111827] transition-colors relative z-10">
                                    Contact Us
                                </Link>
                            </div>

                        </div>

                        {/* Right Content (col-span-8) */}
                        <div className="lg:col-span-8">
                            
                            <h2 className="text-3xl md:text-[32px] font-bold text-[#111827] leading-tight mb-8">
                                Supply Chain Services Under "Torado" Umbrella Platforms Including Linehaul For Air, Road, Sea, and Warehousing
                            </h2>

                            <img 
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/productivitys/service-details.jpg" 
                                alt="Service Details" 
                                className="w-full h-auto mb-8 object-cover"
                            />

                            <div className="text-[#64748b] text-[15px] leading-relaxed space-y-6 mb-12">
                                <p>
                                    Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                                </p>
                                <p>
                                    Our client's requirement varies from seeking single service or bundled packages for customs clearance, airport cargo collections, or drop-offs to final mile connections and management of final mile to the customer door or just performing the full operational spec through consolidation and fulfillment.
                                </p>
                                <p>
                                    Cost-competent and quality-driven Third Party Logistics services including linehaul for Air, Road, Sea, and Warehousing with a critical focus on customs clearance and airport cargo collections and drop offs.
                                </p>
                            </div>

                            <h3 className="text-[26px] font-bold text-[#111827] mb-6">How It Works</h3>
                            <p className="text-[#64748b] text-[15px] leading-relaxed mb-6">
                                Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                            </p>

                            <ul className="space-y-4 mb-8">
                                {[
                                    'Optimizing supply chains',
                                    'Streamlining operations to ensure seamless transportation',
                                    'Extensive industry-level experience',
                                    'A commitment to excellence'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-[#111827] font-bold text-[15px]">
                                        <Check className="text-[#007aff] mr-3" size={20} strokeWidth={3} />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <p className="text-[#64748b] text-[15px] leading-relaxed mb-12">
                                We specialize in all value-added activities for all movements of e-commerce and cross-border distribution, serving the largest marketplaces we have intense on-ground experience in managing the complex operations of end-to-end services with a detailed eye on compliance and proven quality control strategies.
                            </p>


                            <h3 className="text-[26px] font-bold text-[#111827] mb-6">Why Us?</h3>
                            <p className="text-[#64748b] text-[15px] leading-relaxed mb-12">
                                Logistics services require a myriad of detailed planning driven by time, cost, and quality at Torado we have a highly organized team with superior technology to complete the required task with ease and deliver KPIs for serving clients, we have a proven track record of clearing and collecting airport cargo within four hours of STAT 1 clearance.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 border-t border-gray-100 pt-10">
                                <div className="group">
                                    <div className="flex items-center justify-between mb-4 relative">
                                        <div className="absolute top-0 left-0 w-full h-0.5 bg-[#111827] -mt-10 opacity-10"></div>
                                        <div className="absolute top-0 left-0 w-12 h-0.5 bg-[#111827] -mt-10"></div>
                                        <h3 className="text-4xl font-extrabold text-[#111827]">3500+</h3>
                                        <ArrowUpRight className="text-[#111827] opacity-60" size={20} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-[#64748b] text-[13px] leading-relaxed font-medium">
                                        More than 3,500 successfully implemented projects with 23 years of experience.
                                    </p>
                                </div>
                                <div className="group">
                                    <div className="flex items-center justify-between mb-4 relative">
                                        <div className="absolute top-0 left-0 w-full h-0.5 bg-[#111827] -mt-10 opacity-10"></div>
                                        <div className="absolute top-0 left-0 w-12 h-0.5 bg-[#007aff] -mt-10"></div>
                                        <h3 className="text-4xl font-extrabold text-[#111827]">10+</h3>
                                        <ArrowUpRight className="text-[#111827] opacity-60" size={20} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-[#64748b] text-[13px] leading-relaxed font-medium">
                                        Offices in 4 countries around the world - The United States of America, Germany, Poland & Canada.
                                    </p>
                                </div>
                                <div className="group">
                                    <div className="flex items-center justify-between mb-4 relative">
                                        <div className="absolute top-0 left-0 w-full h-0.5 bg-[#111827] -mt-10 opacity-10"></div>
                                        <div className="absolute top-0 left-0 w-12 h-0.5 bg-[#ffcc00] -mt-10"></div>
                                        <h3 className="text-4xl font-extrabold text-[#111827]">350+</h3>
                                        <ArrowUpRight className="text-[#111827] opacity-60" size={20} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-[#64748b] text-[13px] leading-relaxed font-medium">
                                        Offices in 4 countries around the world - The United States of America, Germany, Poland & Canada.
                                    </p>
                                </div>
                            </div>

                            <p className="text-[#64748b] text-[15px] leading-relaxed mb-8">
                                Torado is a leading logistics company dedicated to providing comprehensive and efficient solutions for businesses of all sizes. With our extensive industry experience and commitment to excellence.
                            </p>

                            <button className="bg-[#007aff] text-white px-6 py-3 font-bold text-[13px] hover:bg-blue-700 transition-colors">
                                Request A Quote For This Service
                            </button>

                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default OurServiceDetails
