import React from "react";
import { motion } from "framer-motion";
import { Calendar, MoveRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const blogPosts = [
  {
    id: 1,
    title: "Demystifying Robotic Process Automation in SAP BTP",
    description:
      "Before investing in supply chain automation, you need to understand the state and future of...",
    date: "30 May 2025",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/blog1.jpg",
  },
  {
    id: 2,
    title:
      "SAP HR Software for Effective Remote Team Management: Introducing the Key SAP",
    description:
      "Before investing in supply chain automation, you need to understand the state and future of...",
    date: "28 May 2025",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/blog2.jpg",
  },
  {
    id: 3,
    title: "Supply Chain Automation: A Passing Trend o a Harsh Necessity?",
    description:
      "Before investing in supply chain automation, you need to understand the state and future of...",
    date: "27 May 2025",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/blog3.jpg",
  },
  {
    id: 4,
    title: "Supply Chain Automation: A Passing Trend o a Harsh Necessity?",
    description:
      "Before investing in supply chain automation, you need to understand the state and future of...",
    date: "27 May 2025",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blogs/blog3.jpg",
  },
];

const Section9 = () => {
  return (
    <section className="py-24 px-4 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#111827]">
            Latest Business Highlights <br />
            Of Torado
          </h2>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation]}
          navigation
          loop={true} // infinite loop
          spaceBetween={30}
          
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {blogPosts.map((post) => (
            <SwiperSlide key={post.id}>
              <div className="group bg-white overflow-hidden">

                {/* Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute bottom-4 left-4 bg-[#3b82f6] text-white flex items-center gap-2 px-4 py-2 rounded-lg text-sm">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                </div>

                {/* Content */}
                <div className="mt-4">
                  <h3 className="text-xl font-bold text-[#111827] mb-4 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-[#64748b] text-sm mb-6">
                    {post.description}
                  </p>

                  <button className="flex items-center gap-2 text-xs font-bold text-[#ff6d5a] uppercase">
                    Read More
                    <MoveRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default Section9;