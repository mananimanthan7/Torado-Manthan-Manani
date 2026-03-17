import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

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

const partners = [
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo1.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo2.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo3.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo4.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo5.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo6.png",
    "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/partner-logo7.png",
];

const Contact = () => {
    return (
        <div className="bg-[#fff]">
            {/* Page Header / Hero Section */}
            <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl md:text-5xl font-extrabold text-[#111827] mb-4 md:mb-0"
                        >
                            Contact
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">CONTACT</span>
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
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape5.png" alt="" className='absolute right-160 -top-25'/>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape6.png" alt="" className='absolute right-110'/>
                    <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/hero-shape3.png" alt="" className='absolute right-50 -bottom-20'/>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-24 px-4 md:px-8 bg-white relative">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Call Us */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-[#F3F5F9] p-10 rounded-[10px] border-l-4 border-[#007aff]"
                        >
                            <h3 className="text-2xl font-bold text-[#111827] mb-4">Call Us</h3>
                            <div className="space-y-2 text-[#64748b] font-medium">
                                <p>+1-485-456-0102 , +1-485-456-0103</p>
                            </div>
                        </motion.div>

                        {/* Mail Us */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-[#F3F5F9] p-10 rounded-[10px] border-l-4 border-[#ff6d5a]"
                        >
                            <h3 className="text-2xl font-bold text-[#111827] mb-4">Mail Us</h3>
                            <div className="text-[#64748b] font-medium">
                                <p>hello@torado.com</p>
                            </div>
                        </motion.div>

                        {/* Follow Us */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="bg-[#F3F5F9] p-10 rounded-[10px] border-l-4 border-[#3CB879]"
                        >
                            <h3 className="text-2xl font-bold text-[#111827] mb-4">Follow Us</h3>
                            <div className="flex gap-4">
                                <a href="#" className="p-2 bg-white rounded-full text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-all duration-300 shadow-sm">
                                    <Facebook size={18} />
                                </a>
                                <a href="#" className="p-2 bg-white rounded-full text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-all duration-300 shadow-sm">
                                    <Twitter size={18} />
                                </a>
                                <a href="#" className="p-2 bg-white rounded-full text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-all duration-300 shadow-sm">
                                    <Instagram size={18} />
                                </a>
                                <a href="#" className="p-2 bg-white rounded-full text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-all duration-300 shadow-sm">
                                    <Linkedin size={18} />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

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
                                        <Link to="#" className="flex items-center gap-2 text-[#ff6d5a] font-bold text-sm tracking-wider uppercase group-hover:gap-4 transition-all duration-300">
                                            Find Location <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-24 bg-white">
                <div className=" mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                        {/* Left: Image */}
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-r-[20px] overflow-hidden h-[500px] md:h-[700px]"
                        >
                            <img 
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/heros/location1.jpg" 
                                alt="Contact Us" 
                                className="w-full h-full object-cover"
                            />
                        </motion.div>

                        {/* Right: Form */}
                        <div className="bg-[#F3F5F9] p-8 md:p-12 rounded-l-[20px]">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-8 leading-tight">
                                Haven’t Got Your Answer? <br />
                                Ask Here...
                            </h2>
                            <form className="space-y-4">
                                <div className="grid md:grid-cols-1 gap-4">
                                    <input 
                                        type="text" 
                                        placeholder="Name" 
                                        className="w-full bg-white border-none rounded-[5px] p-4 text-[#111827] placeholder-[#64748b]/60 outline-none focus:ring-2 focus:ring-[#ff6d5a]/20 transition-all font-medium"
                                    />
                                    <input 
                                        type="email" 
                                        placeholder="Email" 
                                        className="w-full bg-white border-none rounded-[5px] p-4 text-[#111827] placeholder-[#64748b]/60 outline-none focus:ring-2 focus:ring-[#ff6d5a]/20 transition-all font-medium"
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Phone No" 
                                        className="w-full bg-white border-none rounded-[5px] p-4 text-[#111827] placeholder-[#64748b]/60 outline-none focus:ring-2 focus:ring-[#ff6d5a]/20 transition-all font-medium"
                                    />
                                </div>
                                <textarea 
                                    placeholder="Your Message" 
                                    rows="4" 
                                    className="w-full bg-white border-none rounded-[5px] p-4 text-[#111827] placeholder-[#64748b]/60 outline-none focus:ring-2 focus:ring-[#ff6d5a]/20 transition-all font-medium resize-none"
                                ></textarea>

                                <div className="flex items-center gap-3 py-2">
                                    <input type="checkbox" id="terms" className="w-5 h-5 accent-[#ff6d5a] rounded" />
                                    <label htmlFor="terms" className="text-sm font-bold text-[#111827]">
                                        I agree to all Terms & Conditions
                                    </label>
                                </div>

                                <button className="bg-[#ff6d5a] text-white font-extrabold py-5 px-10 rounded-[5px] hover:bg-[#ff5a45] transform hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-[#ff6d5a]/30">
                                    Send Your Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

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
    );
};

export default Contact;
