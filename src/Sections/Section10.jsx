import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
    "Logistic", "Supply chain", "Transport", "Tax management", "Air freight",
    "Ship freight", "Long mile transport", "3PL", "Safe and secure",
    "Logistic", "Supply chain", "Transport" // Repeated for seamless marquee
];

const Section10 = () => {
    return (
        <>
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="py-4 px-4 bg-white overflow-hidden"
            >
                <div className="max-w-5xl mx-auto">
                    {/* Shipment Quotes Banner */}
                    <div className="relative lg:h-[400px] rounded-[10px] overflow-hidden min-h-[400px] shadow-2xl mb-24">
                        {/* Background Image */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{ backgroundImage: `url('https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/instant1.jpg')` }}
                        />


                        {/* Banner Content */}
                        <div className="relative h-full flex flex-col justify-center p-12 lg:p-20 z-10 max-w-2xl">
                            <motion.h2
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="text-xl md:text-2xl lg:pr-79 font-bold text-white leading-tight mb-8"
                            >
                                Instant Shipment Quotes For All Small Businesses
                            </motion.h2>

                            <motion.p
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="text-white/80 text-base leading-relaxed mb-10 lg:pr-45"
                            >
                                Get a quote, select a carrier, schedule a pickup, and pay with a credit card in minutes.
                            </motion.p>

                            <Link
                                to="/get-quote"
                                className="bg-[#ffcc00] text-[12px] text-[#1e293b] font-bold py-3 px-8 shadow-lg w-fit transition-all duration-300 hover:bg-[#ffb000] inline-block"
                            >
                                Get A Quote
                            </Link>
                        </div>

                        {/* Decorative Shapes */}
                        <div className="absolute top-10 right-20 space-y-4 hidden lg:block">
                           <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/business-shape1.png" alt="" />
                           <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/business-shape2.png" alt="" 
                           className="lg:-ml-20"/>
                           <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/business-shape3.png" alt="" />
                        </div>
                    </div>

                    
                </div>
{/* Features Marquee */}
                    <div className="relative select-none">
                        <div className="flex overflow-hidden group">
                            <div className="flex animate-marquee group-hover:pause whitespace-nowrap gap-6">
                                {features.map((feature, index) => (
                                    <div
                                        key={index}
                                        className="bg-[#f7f5f2] px-6 py-4 rounded-xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow duration-300"
                                    >
                                        <div className="w-5 h-5 bg-[#3b82f6] rounded-full flex items-center justify-center">
                                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                        </div>
                                        <span className="text-[#1e293b] font-bold text-sm tracking-wide">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            {/* Duplicated for seamless repeat */}
                            <div className="flex animate-marquee group-hover:pause whitespace-nowrap gap-6" aria-hidden="true">
                                {features.map((feature, index) => (
                                    <div
                                        key={`duplicate-${index}`}
                                        className="bg-[#f7f5f2] px-6 py-4 rounded-xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow duration-300"
                                    >
                                        <div className="w-5 h-5 bg-[#3b82f6] rounded-full flex items-center justify-center">
                                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                                        </div>
                                        <span className="text-[#1e293b] font-bold text-sm tracking-wide">{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .pause {
          animation-play-state: paused;
        }
      `}</style>
            </motion.section>
        </>
    );
};

export default Section10;
