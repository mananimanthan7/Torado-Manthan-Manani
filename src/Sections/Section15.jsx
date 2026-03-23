import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { FaStar, FaQuoteRight, FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Jane Ronan",
    role: "Owner of",
    company: "Wisdom Corporate",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image4.png",
    quote:
      "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
  },
  {
    name: "Victor James",
    role: "Owner of",
    company: "Banco Investment",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image2.png",
    quote:
      "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
  },
  {
    name: "Mandela Watson",
    role: "Owner of",
    company: "Tekno",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image8.png",
    quote:
      "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
  },
  {
    name: "Jane Ronan",
    role: "Owner of",
    company: "Wisdom Corporate",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image4.png",
    quote:
      "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
  },
  {
    name: "Jane Ronan",
    role: "Owner of",
    company: "Wisdom Corporate",
    image:
      "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/image4.png",
    quote:
      "Our objective is to develop a profitable and effective solution that helps clients expand their businesses and overcome financial constraints. We are committed to exceptional service.",
  },
];

const Section15 = () => {
  return (
    <section className="bg-[#F6F1F0] py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-[#1e293b] text-center mb-12"
        >
          What Our Clients Say
        </motion.h2>

        {/* Review Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          {/* Clutch Badge */}
          <div className="bg-white rounded-xl p-5 flex items-center justify-center gap-4 shadow-sm">
            <div className="flex flex-col">
              <span className="text-[9px] text-gray-400 font-bold tracking-[0.15em] uppercase">
                Reviewed on
              </span>
             <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/client-review1.png" alt="" />
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="flex text-[#ff5e5e] text-sm gap-0.5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <span className="text-[#64748b] text-xs font-medium">
                121 Reviews
              </span>
            </div>
          </div>

          {/* CrunchBase Badge */}
          <div className="bg-white rounded-xl p-5 flex items-center justify-center gap-4 shadow-sm">
            <div className="">
              <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/client-review2.png" alt="" />
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="flex text-[#0A4063] text-sm gap-0.5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <span className="text-[#64748b] text-xs font-medium">
                Top Rated{" "}
                <span className="font-bold text-[#1e293b]">CrunchBase</span>
              </span>
            </div>
          </div>

          {/* G2 Badge */}
          <div className="bg-white rounded-xl p-5 flex items-center justify-center gap-4 shadow-sm">
            <div className="relative">
              <img src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/logos/client-review3.png" alt="" />
            </div>
            <div className="flex flex-col items-start gap-1 ml-2">
              <div className="flex text-[#ff5e5e] text-sm gap-0.5">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <span className="text-[#64748b] text-xs font-medium">
                Top Rated{" "}
                <span className="font-bold text-[#1e293b]">
                  Company in 2025
                </span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{
              clickable: true,
              el: ".testimonial-pagination",
              bulletClass: "testimonial-bullet",
              bulletActiveClass: "testimonial-bullet-active",
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop={true}
            spaceBetween={30}
            className="w-full"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
                  <div className="flex flex-col md:flex-row items-start gap-8 md:gap-12">
                    {/* Left: Avatar & Info */}
                    <div className="flex flex-col items-center md:items-start shrink-0">
                      <div className="relative mb-4">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full object-cover"
                        />
                        <div className="absolute -right-2 -bottom-1 w-9 h-9 bg-[#ff5e5e] rounded-full flex items-center justify-center shadow-md">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="white"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                          </svg>
                        </div>
                      </div>
                      {/* Decorative line */}
                      <div className="hidden md:block w-10 h-0.5 bg-[#ff5e5e] mb-4"></div>
                      <h4 className="text-[#1e293b] font-bold text-base">
                        {testimonial.name}
                      </h4>
                      <p className="text-[#94a3b8] text-sm">
                        {testimonial.role}{" "}
                        <span className="text-[#ff5e5e] cursor-pointer hover:underline">
                          {testimonial.company}
                        </span>
                      </p>
                    </div>

                    {/* Right: Quote */}
                    <div className="flex-1">
                      <FaQuoteRight className="text-[#fbbf24] text-4xl mb-5" />
                      <p className="text-[#64748b] text-base md:text-lg leading-relaxed mb-8">
                        {testimonial.quote}
                      </p>

                      {/* Clutch Rating */}
                      <div className="flex items-center gap-3">
                        <span className="text-[#1e293b] font-extrabold text-lg tracking-tight">
                          Clutch
                        </span>
                        <span className="text-[#1e293b] font-bold text-sm">
                          5.0
                        </span>
                        <div className="flex text-[#ff5e5e] text-sm gap-0.5">
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                          <FaStar />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Pagination */}
          <div className="testimonial-pagination flex items-center justify-center gap-2 mt-8"></div>
        </motion.div>
      </div>

      {/* Custom Pagination Styles */}
      <style>{`
        .testimonial-bullet {
          width: 10px;
          height: 10px;
          background: #cbd5e1;
          border-radius: 50%;
          display: inline-block;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .testimonial-bullet:hover {
          background: #ff8a8a;
        }
        .testimonial-bullet-active {
          background: #ff5e5e !important;
          transform: scale(1.2);
        }
      `}</style>

      {/* Our Successful Projects */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-bold text-[#1e293b]"
          >
            Our Successful Projects
          </motion.h2>
          <a
            href="#"
            className="hidden sm:inline-flex items-center gap-2 text-[#0b66fe] hover:text-[#ff5e5e] font-bold text-xs tracking-[0.15em] uppercase transition-colors duration-300"
          >
            View All <FaArrowRight className="text-sm" />
          </a>
        </div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Left Column — Large Image + Text */}
          <div className="flex flex-col gap-6 bg-white rounded-2xl">
            <div className="rounded-t-2xl overflow-hidden group cursor-pointer">
              <img
                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project1.jpg"
                alt="SAP Yard Logistics"
                className="w-full h-[320px] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="px-6">
              <h3 className="text-lg md:text-xl font-bold text-[#1e293b] mb-4 leading-snug ">
                SAP Yard Logistics Implementation for a Large Port in Europe
              </h3>
              <p className="text-[#64748b] text-sm leading-relaxed mb-4 ">
                Lower your total cost of ownership with a most flexible lease and built-in maintenance.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-[#0b66fe] hover:text-[#ff5e5e] font-bold text-xs tracking-[0.15em] uppercase transition-colors duration-300 "
              >
                Learn More <FaArrowRight className="text-sm" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Top Row — Two Small Cards */}
            <div className="grid grid-cols-2 gap-6">
              {/* Supply Chain Project */}
              <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-[250px]">
                <img
                  src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project2.jpg"
                  alt="Supply Chain Project"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h4 className="text-white font-bold text-base leading-tight italic">
                    Supply Chain<br />Project
                  </h4>
                </div>
              </div>
              {/* Sea Freight Project */}
              <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-[250px]">
                <img
                  src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project3.jpg"
                  alt="Sea Freight Project"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h4 className="text-white font-bold text-base leading-tight italic">
                    Sea Freight<br />Project
                  </h4>
                </div>
              </div>
            </div>

            {/* Bottom Row — Image + Text */}
            <div className="flex ">
              <div className="rounded-l-2xl overflow-hidden group cursor-pointer w-1/2">
                <img
                  src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/projects/project4.jpg"
                  alt="Transport Solutions"
                  className="w-full h-[250px] object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center w-1/2 bg-white rounded-r-2xl px-6">
                <h3 className="text-lg font-bold text-[#1e293b] mb-3 leading-snug">
                  SAP TM And Third-Party Solutions Integration for a Transport Company
                </h3>
                <p className="text-[#64748b] text-sm leading-relaxed mb-4">
                  Lower your total cost of ownership with a most flexible lease and built-in maintenance.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[#0b66fe] hover:text-[#ff5e5e] font-bold text-xs tracking-[0.15em] uppercase transition-colors duration-300 "
                >
                  Learn More <FaArrowRight className="text-sm" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Section15;