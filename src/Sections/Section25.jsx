import React from 'react'
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Section25 = () => {

    const locations = [
        {
            country: "United Kingdom",
            info: "We have one location in the UK",
            phone: "+1-485-456-0102",
            address: "Peckham Level 5, SE15 4ST London, United Kingdom"
        },
        {
            country: "Australia",
            info: "We have two locations in Australia",
            phone: "+1-485-456-0103",
            address: "1-9 Maccabim St, Australia, Sydney"
        },
        {
            country: "Canada",
            info: "We have two locations in Canada",
            phone: "+1-485-456-5546",
            address: "71st Gilberton St 3 Canada, Ottawa"
        },
        {
            country: "Germany",
            info: "We have one location in Germany",
            phone: "+1-485-456-3343",
            address: "Charlottenburger Str, 82 Berlin, Germany"
        }
    ];
    return (
        <>
            {/* Our Locations Section */}
            <section className="py-24 px-4 md:px-8 bg-white relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-[#111827]"
                        >
                            Our Locations
                        </motion.h2>
                    </div>

                    <div className="relative rounded-[30px] overflow-hidden p-8 md:p-12">
                        {/* Map Background Placeholder */}
                        <div className="absolute inset-0 z-0 opacity-10">
                            <img
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/productivitys/product-shape2.png"
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute inset-0 z-0 bg-[#F3F5F9]/80 backdrop-blur-[2px]"></div>

                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
                            {locations.map((loc, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-white p-8 rounded-[10px] shadow-sm hover:shadow-xl transition-all duration-300 group"
                                >
                                    <h3 className="text-xl font-bold text-[#111827] mb-1">{loc.country}. {loc.info}</h3>
                                    <p className="text-[#007aff] font-bold mb-6">{loc.phone}</p>

                                    <div className="flex justify-between items-end border-t border-gray-100 pt-6">
                                        <p className="text-[#64748b] max-w-[200px] leading-relaxed font-medium">
                                            {loc.address}
                                        </p>
                                        <Link
                                         to="#" className="flex items-center gap-2 text-[#ff6d5a] font-bold text-sm tracking-wider uppercase group-hover:gap-4 transition-all duration-300">
                                            Find Location <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section25