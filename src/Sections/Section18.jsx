import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const Section18 = () => {
    return (
        <section className="relative bg-[#ffffff] pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
            <div className=" mx-auto  px-20">
                <div className="flex items-center">
                    
                    {/* Left Content Column */}
                    <div className="relative z-10 text-left w-[60%]">
                        <motion.h1 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="text-xl md:text-2xl lg:text-[45px] font-extrabold text-[#1a2b3c] leading-[1.1] mb-8"
                        >
                            Delivering Excellence:<br />
                            Unleash The Power of<br />
                            Logistics & Supply Chain
                        </motion.h1>
                        
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                            className="text-[#64748b] text-lg md:text-xl mb-10 max-w-[850px] font-medium leading-relaxed"
                        >
                            Torado is a leading logistics company dedicated to providing comprehensive 
                            and efficient solutions for businesses of all sizes. With our extensive 
                            industry experience.
                        </motion.p>
                        
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                            className="flex flex-wrap gap-5 mb-10"
                        >
                            <button className="bg-[#ff6d5a] text-white px-8 py-3  font-bold text-lg hover:bg-[#ff5d4a] transition-all duration-300">
                                Get Started
                            </button>
                            <button className="bg-[#0070f0] text-white px-8 py-3  font-bold text-lg hover:bg-[#0060e0] transition-all duration-300">
                                Our Services
                            </button>
                        </motion.div>
                        
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                            className="flex items-center gap-3 text-[#2ecc71] font-bold uppercase tracking-[0.1em] text-[13px] cursor-pointer group mb-16"
                        >
                            <span>See How Torado Logistic Works</span>
                            <div className="w-8 h-8 rounded-full border border-[#2ecc71] flex items-center justify-center group-hover:bg-[#2ecc71] group-hover:text-white transition-all duration-300">
                                <ArrowRight size={16} />
                            </div>
                        </motion.div>

                        {/* Trust & Review Badges */}
                        <div className="flex flex-wrap gap-x-12 gap-y-8 items-center border-t border-gray-100 pt-10">
                            {/* Clutch Badge */}
                            <div className="flex items-center gap-5">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 font-bold tracking-widest uppercase mb-1.5 text-center">Reviewed On</span>
                                    <img 
                                        src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/hero-logo.png" 
                                        alt="Clutch" 
                                        className="h-7 w-auto" 
                                    />
                                </div>
                                <div className="h-10 w-[1px] bg-gray-200 mx-2 hidden sm:block"></div>
                                <div>
                                    <div className="flex text-[#ff5f1f] mb-1 gap-0.5">
                                        {[...Array(5)].map((_, i) => <Star key={i} size={15} fill="currentColor" />)}
                                    </div>
                                    <p className="text-sm font-bold text-[#1a2b3c]">121 Reviews</p>
                                </div>
                            </div>
                            
                            {/* Trustpilot Badge */}
                            <div className="flex items-center gap-3">
                                <div className="flex items-center bg-[#00b67a] text-white px-3 py-1 rounded-[2px] gap-1.5">
                                    <Star size={16} fill="white" className="mt-[-2px]" />
                                    <span className="font-extrabold text-[15px] tracking-tight">Trustpilot</span>
                                </div>
                                <div className="flex gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <div key={i} className="w-5.5 h-5.5 bg-[#00b67a] flex items-center justify-center rounded-[1px]">
                                            <Star size={12} fill="white" />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Illustration Column */}
                    <div>
                        <div className="relative w-full w-[50%]">
                            <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/responsive-hero-image.png" alt="" className=' z-20 w-[800px] h-[400px]'/>
                        </div>
                        
                        
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Section18;