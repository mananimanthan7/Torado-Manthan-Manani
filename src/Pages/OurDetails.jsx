import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Search, Check, Facebook, Twitter, Linkedin, Instagram, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'

const OurDetails = () => {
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
                            Blog Details
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">Blog Details</span>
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
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        
                        {/* Left Sidebar (col-span-4) */}
                        <div className="lg:col-span-4 space-y-10">
                            
                            {/* Search */}
                            <div className="bg-[#F3F5F9] p-8 rounded-[10px]">
                                <h3 className="text-xl font-bold text-[#111827] mb-6">Search</h3>
                                <div className="relative">
                                    <input 
                                        type="text" 
                                        placeholder="Search here..." 
                                        className="w-full bg-white border border-gray-100 rounded-[5px] pl-5 pr-12 py-4 text-sm focus:outline-none focus:border-[#ff6d5a] transition-colors"
                                    />
                                    <button className="absolute right-0 top-0 h-full px-4 text-[#111827] hover:text-[#ff6d5a] transition-colors">
                                        <Search size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="bg-[#F3F5F9] p-8 rounded-[10px]">
                                <h3 className="text-xl font-bold text-[#111827] mb-6">Categories</h3>
                                <ul className="space-y-4">
                                    {[
                                        { name: 'Fleet Management Service', count: 3 },
                                        { name: 'Supply Chain Operation', count: 5 },
                                        { name: 'Commercial Land Transport', count: 2 },
                                        { name: 'Transport Consolidation', count: 4 },
                                        { name: 'Ocean Freight', count: 1 },
                                        { name: 'Air Freight', count: 7 },
                                        { name: 'Road Freight', count: 4 },
                                        { name: 'Contract Logistics', count: 2 },
                                    ].map((cat, i) => (
                                        <li key={i}>
                                            <Link to="#" className="flex items-center text-[#64748b] hover:text-[#ff6d5a] transition-colors text-sm font-medium">
                                                <ChevronRight size={16} className="text-[#ff6d5a] mr-2" />
                                                {cat.name} ({cat.count})
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Latest Articles */}
                            <div className="bg-[#F3F5F9] p-8 rounded-[10px]">
                                <h3 className="text-xl font-bold text-[#111827] mb-6">Latest Articles</h3>
                                <div className="space-y-6">
                                    {[
                                        { date: '24 May 2024', title: 'Navigating the Global Supply Chain: Key...', img: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog4.jpg' },
                                        { date: '28 May 2024', title: 'Embracing Technology: Transforming the F...', img: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog8.jpg' },
                                        { date: '27 May 2024', title: 'Supply Chain Resilience: Strategies for Managing...', img: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog7.jpg' },
                                    ].map((article, i) => (
                                        <div key={i} className="flex gap-4 group cursor-pointer">
                                            <div className="w-20 h-20 rounded-[5px] overflow-hidden flex-shrink-0">
                                                <img src={article.img} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            </div>
                                            <div className="flex-1">
                                                <span className="text-[#ff6d5a] text-xs font-bold mb-1 block">{article.date}</span>
                                                <h4 className="text-[#111827] font-bold text-sm leading-snug group-hover:text-[#ff6d5a] transition-colors">{article.title}</h4>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Tags */}
                            <div className="bg-[#F3F5F9] p-8 rounded-[10px]">
                                <h3 className="text-xl font-bold text-[#111827] mb-6">Tags</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['Air Freight', 'Transport', 'Logistics', 'China Freight', 'Supply Chain', 'Custom', 'Delivery', 'Drive'].map((tag, i) => (
                                        <Link key={i} to="#" className="bg-white border text-[#64748b] border-gray-100 px-4 py-2 text-sm font-medium hover:bg-[#ff6d5a] hover:text-white transition-colors">
                                            {tag}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* CTA Box */}
                            <div className="bg-gradient-to-br from-[#ff6d5a] to-[#ff4a36] rounded-[10px] p-10 text-center relative overflow-hidden">
                                <div className="absolute top-10 right-10 w-4 h-4 rounded-full bg-yellow-400"></div>
                                <div className="absolute bottom-10 left-10 w-6 h-6 rounded-full border-4 border-blue-500/30"></div>
                                <div className="absolute bottom-5 right-10 flex">
                                   <div className="w-4 h-8 bg-[#ffcc00] rounded-l-full"></div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-4 relative z-10">How Can We Help You Let Us Know?</h3>
                                <p className="text-white/90 text-sm leading-relaxed mb-6 font-medium relative z-10">For customized the requirement of approaching and monitoring physical indicate the pause of the procedures.</p>
                                <Link to="/contact" className="inline-block bg-[#111827] text-white px-8 py-4 rounded font-bold text-sm hover:bg-white hover:text-[#111827] transition-colors relative z-10 hover:shadow-lg">
                                    Contact Us
                                </Link>
                            </div>

                        </div>

                        {/* Right Content (col-span-8) */}
                        <div className="lg:col-span-8">
                            
                            <h2 className="text-3xl md:text-[38px] font-bold text-[#111827] leading-tight mb-8">
                                SAP HR Software for Effective Remote Team Management: Introducing the Key SAP
                            </h2>

                            <img 
                                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog2.jpg" 
                                alt="Blog featured" 
                                className="w-full h-auto rounded-[10px] mb-8 object-cover"
                            />

                            <div className="text-[#64748b] text-base leading-relaxed space-y-6 mb-10">
                                <p>
                                    Torado is a leading logistics company provided to simplified some incredible and efficient solutions for businesses of all sizes. We can review our energy boundaries and lower threat to products.
                                </p>
                                <p>
                                    Our objective is consistently on from exchanging elements for specified packages to custom solutions and return range solutions, to support of line wide convention and management of the exactness. Customer service play primarily part to help ahead spot, through custom size and right now.
                                </p>
                                <p>
                                    Develops teams and reality driven 19+ office spaces across the world including the US, T&T, Asia, UK, and Europe margins on what innovation then some and right respective goods what overall specific.
                                </p>
                            </div>

                            <blockquote className="border-l-[3px] border-[#ff6d5a] bg-orange-50/40 p-10 rounded-r-[10px] mb-10 relative">
                                <p className="text-xl font-extrabold text-[#111827] leading-snug italic relative z-10">
                                    "There's become a zero of know, where you need to know exactly our production, force and parts are available up."
                                </p>
                                {/* Quote Icon decoration */}
                                <div className="absolute top-6 left-6 opacity-[0.03]">
                                    <svg width="40" height="40" viewBox="0 0 26 23" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6.5 0C2.91 0 0 2.91 0 6.5V22.75H10.8333V9.75H4.33333C4.33333 7.95 5.78333 6.5 7.58333 6.5V0H6.5ZM21.6667 0C18.0767 0 15.1667 2.91 15.1667 6.5V22.75H26V9.75H19.5C19.5 7.95 20.95 6.5 22.75 6.5V0H21.6667Z" />
                                    </svg>
                                </div>
                            </blockquote>

                            <h3 className="text-[28px] font-bold text-[#111827] mb-6">Creative Approach To Every Project</h3>
                            <p className="text-[#64748b] text-base leading-relaxed mb-6">
                                To transport is effectively driven from long range logistics into being defined hardware. We, their forward thinking approach enables flow resource clients and agents on procedures and respect.
                            </p>
                            <p className="text-[#64748b] text-base leading-relaxed mb-10">
                                Our clients receive remarkabe free nothing more analysis and what changes forms management layout large scale products. Everything from safe, packaging, internal agency and tracking overall are up just perfectly secured. Experienced system high review service will fit more.
                            </p>

                            <h3 className="text-[28px] font-bold text-[#111827] mb-6">How It Works</h3>
                            <p className="text-[#64748b] text-base leading-relaxed mb-6">
                                There are a feeling applies company business to providing our customers at multiple functional air and ocean solutions. Safe, transport and mainly operations and secure networks systems.
                            </p>

                            <ul className="space-y-4 mb-8">
                                {[
                                    'Dedicated & Professional',
                                    'We use nothing but the best in material and equipment',
                                    'We value technology, work and process',
                                    'A smooth working experience'
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center text-[#111827] font-bold text-base">
                                        <Check className="text-[#4372ff] mr-3" size={20} strokeWidth={3} />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <p className="text-[#64748b] text-base leading-relaxed mb-8">
                                Portions that will delivered within the limit elements of e-commerce and cross-border distribution passing findings ways aim in personal account percent optimize. We working main keeping provision products and services within required systemic forms and protecting any issues in timeline.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/blog-details1.jpg" alt="" className="w-full rounded-[10px] h-[250px] object-cover" />
                                <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/blog-details2.jpg" alt="" className="w-full rounded-[10px] h-[250px] object-cover" />
                            </div>

                            <h3 className="text-[28px] font-bold text-[#111827] mb-6">Why Us?</h3>
                            <p className="text-[#64748b] text-base leading-relaxed mb-12">
                                Logistics matters requires a system elements you can inform to new root, and quality assure on focus primarily framework and route control belongs accurately with agents ahead overall spot and failure. We connecting clients so its clear process with ease of finding and reflect greatly ways within the heart of users network.
                            </p>

                            {/* Stats */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12 border-t border-gray-100 pt-10">
                                <div className="group">
                                    <div className="flex items-center justify-between mb-4 relative">
                                        <div className="absolute top-0 left-0 w-full h-0.5 bg-[#111827] -mt-10 opacity-10"></div>
                                        <div className="absolute top-0 left-0 w-8 h-0.5 bg-[#111827] -mt-10"></div>
                                        <h3 className="text-4xl font-black text-[#111827]">3500+</h3>
                                        <ArrowUpRight className="text-[#111827] opacity-60" size={28} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        More than 3,500 successfully implemented projects with 23 years of experience.
                                    </p>
                                </div>
                                <div className="group">
                                    <div className="flex items-center justify-between mb-4 relative">
                                        <div className="absolute top-0 left-0 w-full h-0.5 bg-[#111827] -mt-10 opacity-10"></div>
                                        <div className="absolute top-0 left-0 w-8 h-0.5 bg-[#4372ff] -mt-10"></div>
                                        <h3 className="text-4xl font-black text-[#111827]">10+</h3>
                                        <ArrowUpRight className="text-[#111827] opacity-60" size={28} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        Offices in 4 countries around the world - The United States of America, Germany, Poland & Canada.
                                    </p>
                                </div>
                                <div className="group">
                                    <div className="flex items-center justify-between mb-4 relative">
                                        <div className="absolute top-0 left-0 w-full h-0.5 bg-[#111827] -mt-10 opacity-10"></div>
                                        <div className="absolute top-0 left-0 w-8 h-0.5 bg-[#ffcc00] -mt-10"></div>
                                        <h3 className="text-4xl font-black text-[#111827]">350+</h3>
                                        <ArrowUpRight className="text-[#111827] opacity-60" size={28} strokeWidth={1.5} />
                                    </div>
                                    <p className="text-gray-500 text-sm leading-relaxed">
                                        Offices in 4 countries around the world - The United States of America, Germany, Poland & Canada.
                                    </p>
                                </div>
                            </div>

                            {/* Tags and Share */}
                            <div className="flex flex-col sm:flex-row justify-between items-center py-6 border-y border-gray-100 mb-10 gap-6">
                                <div className="flex items-center gap-3">
                                    <Link to="#" className="text-sm font-medium text-[#64748b] bg-gray-50 hover:bg-[#ff6d5a] hover:text-white px-4 py-2 transition-colors">Air Freight</Link>
                                    <Link to="#" className="text-sm font-medium text-[#64748b] bg-gray-50 hover:bg-[#ff6d5a] hover:text-white px-4 py-2 transition-colors">Custom Clearance</Link>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-bold text-[#111827]">Share:</span>
                                    <Link to="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-colors">
                                        <Facebook size={14} />
                                    </Link>
                                    <Link to="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-colors">
                                        <Twitter size={14} />
                                    </Link>
                                    <Link to="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-colors">
                                        <Instagram size={14} />
                                    </Link>
                                    <Link to="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-[#ff6d5a] hover:bg-[#ff6d5a] hover:text-white transition-colors">
                                        <Linkedin size={14} />
                                    </Link>
                                </div>
                            </div>

                            {/* Next/Prev Posts */}
                            <div className="flex flex-col sm:flex-row justify-between items-center mb-16 gap-6">
                                <Link to="#" className="flex items-center gap-4 group">
                                    <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog1.jpg" alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div>
                                        <span className="text-[#ff6d5a] text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1 group-hover:text-[#111827] transition-colors"><ArrowLeft size={14} /> PREVIOUS POST</span>
                                        <h4 className="font-bold text-[#111827] text-sm md:text-base leading-tight group-hover:text-[#ff6d5a] transition-colors line-clamp-2">Navigating the Journey<br/>where proceed...</h4>
                                    </div>
                                </Link>
                                <Link to="#" className="flex items-center gap-4 group text-right flex-row-reverse sm:flex-row">
                                    <div className="w-16 h-16 rounded overflow-hidden flex-shrink-0">
                                        <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog3.jpg" alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div>
                                        <span className="text-[#ff6d5a] text-xs font-bold uppercase tracking-wider mb-1 flex items-center justify-end gap-1 group-hover:text-[#111827] transition-colors">NEXT POST <ArrowRight size={14} /></span>
                                        <h4 className="font-bold text-[#111827] text-sm md:text-base leading-tight group-hover:text-[#ff6d5a] transition-colors line-clamp-2">Embracing Technology<br/>Transforming the future...</h4>
                                    </div>
                                </Link>
                            </div>

                            {/* Comments Count */}
                            <div className="mb-10">
                                <h3 className="text-2xl font-bold text-[#111827] mb-2">Comments</h3>
                                <p className="text-[#64748b] text-sm font-medium">0 Comments</p>
                            </div>

                            {/* Leave A Comment Form */}
                            <div>
                                <h3 className="text-2xl font-bold text-[#111827] mb-6">Leave A Comment</h3>
                                <form className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <input 
                                            type="text" 
                                            placeholder="Name" 
                                            className="w-full bg-[#F3F5F9] border-none rounded p-4 text-[#64748b] focus:outline-none focus:ring-1 focus:ring-[#ff6d5a]"
                                        />
                                        <input 
                                            type="email" 
                                            placeholder="Email" 
                                            className="w-full bg-[#F3F5F9] border-none rounded p-4 text-[#64748b] focus:outline-none focus:ring-1 focus:ring-[#ff6d5a]"
                                        />
                                    </div>
                                    <input 
                                        type="text" 
                                        placeholder="Website" 
                                        className="w-full bg-[#F3F5F9] border-none rounded p-4 text-[#64748b] focus:outline-none focus:ring-1 focus:ring-[#ff6d5a]"
                                    />
                                    <textarea 
                                        rows="6" 
                                        placeholder="Your comment..." 
                                        className="w-full bg-[#F3F5F9] border-none rounded p-4 text-[#64748b] focus:outline-none focus:ring-1 focus:ring-[#ff6d5a] resize-none"
                                    ></textarea>
                                    <div className="flex items-start gap-3">
                                        <input type="checkbox" id="save-info" className="mt-1" />
                                        <label htmlFor="save-info" className="text-[#64748b] text-sm select-none cursor-pointer">
                                            Save my name, email, and website in this browser for the next time I comment.
                                        </label>
                                    </div>
                                    <button 
                                        type="submit" 
                                        className="bg-[#ff6d5a] text-white px-8 py-4 rounded font-bold text-sm hover:bg-[#111827] transition-colors"
                                    >
                                        Post Comment
                                    </button>
                                </form>
                            </div>

                        </div>

                    </div>
                </div>
            </section>
        </>
    )
}

export default OurDetails