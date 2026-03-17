import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X } from 'lucide-react';

const Section8 = () => {
    const [isOpen, setIsOpen] = useState(false);

    const videoId = "3nQNiWdeH2Q";

    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="py-24 bg-white overflow-hidden"
        >
            <div className="max-w-full mx-auto">
                <div className="grid lg:grid-cols-2 gap-5 items-stretch overflow-hidden min-h-[500px]">
                    {/* Left Side: Video/Image */}
                    <div className="relative group cursor-pointer rounded-r-[20px] overflow-hidden" onClick={() => setIsOpen(true)}>
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/experts/global-expert1.jpg"
                            alt="Logistics Global Expert"
                            className="w-full h-full object-cover transition-transform duration-700 "
                        />
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-black/10 transition-colors duration-300"></div>

                        {/* Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="w-34 h-34 bg-[#ff6d5a] rounded-full flex items-center justify-center shadow-2xl relative"
                            >
                                <Play className="w-7 h-7 text-white fill-current ml-1" />
                                {/* Ripple Effect */}
                                <div className="absolute inset-0 bg-[#ff6d5a] rounded-full animate-ping opacity-25"></div>
                            </motion.div>
                        </div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="bg-[#f7f5f2] p-12 lg:p-20 flex flex-col justify-center relative overflow-hidden rounded-l-[20px]">
                        {/* Decorative Top Right Shape */}
                        <div className="absolute top-10 right-10">
                            <motion.img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/global-shape2.png" alt=""
                                animate={{ y: [0, 30, 0] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }} />
                        </div>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-xl md:text-3xl pr-15 font-bold text-[#1e293b] leading-tight mb-8"
                        >
                            Watch how our global team of experts goes above and beyond to solve any challenge.
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-[#64748b] text-base leading-relaxed mb-10 max-w-xl"
                        >
                            Solving supply chain challenges hand in hand. Avoid unexpected costs that come with the changing freight market and the complexities of a global supply chain. Our global reach, and deep industry knowledge.
                        </motion.p>

                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#3b82f6] text-white py-3 px-5 shadow-lg shadow-blue-500/30 w-fit transition-all duration-300 hover:bg-[#2563eb]"
                        >
                            Discover More
                        </motion.button>

                        {/* Decorative Bottom Left Shape */}
                        <div className="absolute bottom-10 right-10">
                            <motion.img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/global-shape1.png" alt=""
                            animate={{ x: [0, 30, 0] }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
                        onClick={() => setIsOpen(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                            <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
};

export default Section8;
