import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, Facebook, Twitter, Instagram, Linkedin, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqData = [
    {
        question: "Is Torado Logistics the right fit for you?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
    },
    {
        question: "What's the membership duration?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
    },
    {
        question: "Do I have to be onsite to receive my incoming or outgoing shipments?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
    },
    {
        question: "What kind of storage units are available at Torado?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
    },
    {
        question: "What does the minimum fee at Torado consist of?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
    },
    {
        question: "How do I track my shipment in real-time?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
    },
    {
        question: "Do you provide international shipping services?",
        answer: "Torado is the place for Businesses and entrepreneurs that operate and sell physical goods, typically through online channels with logistics providers."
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

const FAQs = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const filteredFaqs = faqData.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="bg-[#fff] relative">
            {/* Page Header / Hero Section */}
            <section className="relative bg-[#F0EFEA] py-20 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center justify-between">
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-3xl md:text-5xl font-bold text-[#111827] mb-4 md:mb-0"
                        >
                            Frequently Asked Question
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">FAQs</span>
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

            {/* Search Bar Section */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-20 mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-6 rounded-[10px] shadow-black/5 flex items-center gap-6 -mt-10 border border-gray-200"
                >
                    <div className="bg-[#f3f5f9] p-4 rounded-full text-[#ff6d5a]">
                        <Search size={22} />
                    </div>
                    <input
                        type="text"
                        placeholder="Find your question here"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full text-xl text-[#111827] outline-none placeholder-[#64748b]/40 font-medium"
                    />
                </motion.div>
            </div>

            {/* FAQ Accordion Section */}
            <section className="py-24 px-4 md:px-8 bg-white relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold text-[#111827] leading-tight"
                        >
                            Have Question? We Have <br /> Answers.
                        </motion.h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {filteredFaqs.map((faq, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="h-fit"
                            >
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className={`w-full text-left p-4 md:p-6 rounded-[6px] flex items-center justify-between transition-all duration-300 ${activeIndex === index ? 'bg-[#F3F5F9] shadow-sm' : 'bg-[#F3F5F9] hover:bg-[#ebedf3]'}`}
                                >
                                    <span className={`text-base md:text-lg font-bold transition-colors duration-300 ${activeIndex === index ? 'text-[#ff6d5a]' : 'text-[#111827]'}`}>
                                        {faq.question}
                                    </span>
                                    <div className={`p-2 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-[#ff6d5a] text-white rotate-180' : 'bg-white text-[#64748b]'}`}>
                                        <ChevronDown size={20} />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {activeIndex === index && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-6 md:p-8 text-[#64748b] text-base leading-relaxed font-medium bg-white border-x border-b border-[#f3f5f9] rounded-b-[12px] -mt-2">
                                                {faq.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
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

export default FAQs;
