import { motion } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import React from "react"
import { useState } from "react";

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

const Section17 = () => {


    const [activeIndex, setActiveIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState("");

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };
    const filteredFaqs = faqData.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase())
    );


    return (
        <>
            <div className="bg-[F3F5F9]">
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
            </div>
        </>
    )
}
export default Section17