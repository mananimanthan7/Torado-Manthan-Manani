import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const ErrorPage = () => {
    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-white px-4 py-20">
            <div className="max-w-xl w-full text-center">
                <div className="relative mb-8 flex justify-center items-center">
                    {/* Large 404 Background Text */}
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-[150px] md:text-[200px] font-bold text-[#f1f5f9] leading-none select-none"
                    >
                        404
                    </motion.h1>

                    {/* Robot Image */}
                    <div
                        
                        className="absolute inset-0 flex items-center justify-center pointer-events-none"
                    >
                        <img
                            src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/error.png"
                            alt="404 Robot"
                            className="w-auto h-48 md:h-84 object-contain filter "
                        />
                    </div>
                </div>

                

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-[#64748b] text-base md:text-lg mb-10 mt-20 max-w-md mx-auto"
                >
                    The page you were looking for could not be found.
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <Link
                        to="/"
                        className="inline-block bg-[#ff5e57] text-white font-bold py-4 px-8 rounded-md shadow-lg shadow-[#ff5e57]/20 transition-all duration-300 hover:bg-[#e04d47] hover:-translate-y-1"
                    >
                        Return To Home Page
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default ErrorPage;
