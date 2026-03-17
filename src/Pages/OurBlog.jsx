import { ChevronRight, CalendarDays, ArrowRight, ChevronLeft } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
 

const OurBlog = () => {
    const blogData = [
        {
            id: 1,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog1.jpg",
            date: "21 May 2024",
            title: "Supply Chain Automation: A Passing Trend or a Harsh Necessity?",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 2,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog2.jpg",
            date: "22 May 2024",
            title: "SAP HR Software for Effective Remote Team Management: Introducing the Key SAP",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 3,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog3.jpg",
            date: "23 May 2024",
            title: "Demystifying Robotic Process Automation in SAP BTP",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 4,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog4.jpg",
            date: "24 May 2024",
            title: "Navigating the Global Supply Chain: Key Challenges and Solutions",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 5,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog5.jpg",
            date: "25 May 2024",
            title: "The Power of Data Analytics in Optimizing Supply Chain Operations",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 6,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog6.jpg",
            date: "26 May 2024",
            title: "From Point A to Point B: Streamlining Logistics for Efficient Delivery",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 7,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog7.jpg",
            date: "27 May 2024",
            title: "Supply Chain Resilience: Strategies for Managing Disruptions",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 8,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog8.jpg",
            date: "28 May 2024",
            title: "Embracing Technology: Transforming the Future of Logistics",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        },
        {
            id: 9,
            image: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/inner-blog9.jpg",
            date: "29 May 2024",
            title: "Sustainable Supply Chain Practices: Driving Environmental Responsibility",
            desc: "Before investing in supply chain automation, you need to understand the state and future of..."
        }
    ];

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
                            Our Blog
                        </motion.h1>
                        <motion.nav
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center space-x-2 text-sm font-bold uppercase tracking-wider text-[#64748b]"
                        >
                            <Link to="/" className="hover:text-[#ff6d5a] transition-colors">HOME</Link>
                            <ChevronRight size={16} />
                            <span className="text-[#ff6d5a]">BLOG</span>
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

            {/* Blog Section */}
            <section className="py-20 bg-[#F9FAFB]">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold text-[#111827] tracking-tight">
                            Latest Business Highlights <br className="hidden md:block"/> Of Torado
                        </h2>
                    </div>

                    {/* Blog Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogData.map((blog) => (
                            <motion.div 
                                key={blog.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="group bg-white rounded-lg overflow-hidden flex flex-col h-full"
                            >
                                {/* Image Container */}
                                <div className="relative overflow-hidden mb-6">
                                    <Link to="#">
                                        <img 
                                            src={blog.image} 
                                            alt={blog.title} 
                                            className="w-full h-[240px] md:h-[260px] object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </Link>
                                    {/* Date Badge */}
                                    <div className="absolute bottom-4 left-4 bg-[#0055FF] text-white flex items-center gap-2 px-3 py-2 rounded text-sm font-medium">
                                        <CalendarDays size={18} />
                                        <span>{blog.date}</span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="pb-8 flex flex-col flex-grow">
                                    <Link to="#">
                                        <h3 className="text-xl font-bold text-[#111827] leading-tight mb-4 group-hover:text-[#ff6d5a] transition-colors duration-300">
                                            {blog.title}
                                        </h3>
                                    </Link>
                                    <p className="text-[#64748b] leading-relaxed mb-6 font-medium">
                                        {blog.desc}
                                    </p>
                                    <div className="mt-auto">
                                        <Link to="#" className="inline-flex items-center text-[#ff6d5a] font-bold text-sm tracking-widest hover:text-black transition-colors uppercase">
                                            READ MORE 
                                            <ArrowRight size={18} className="ml-2" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex items-center justify-center space-x-2 mt-16 text-[#111827] font-semibold text-base">
                        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-black transition-colors">
                            <ChevronLeft size={20} />
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center bg-[#ff6d5a] text-white rounded transition-colors">
                            1
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center bg-white hover:bg-[#ff6d5a] hover:text-white rounded transition-colors border border-gray-200">
                            2
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center bg-white hover:bg-[#ff6d5a] hover:text-white rounded transition-colors border border-gray-200">
                            3
                        </button>
                        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-black transition-colors">
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </section>
    </>
  )
}

export default OurBlog