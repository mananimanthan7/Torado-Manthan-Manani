import React from "react";
import { motion } from "framer-motion";

const Section14 = () => {
  const steps = [
    {
      title: "Feasibility of Product",
      icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product1.svg",
    },
    {
      title: "Sourcing Network",
      icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product2.svg",
    },
    {
      title: "Manufacturing Monitoring",
      icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product3.svg",
    },
    {
      title: "Inspect Goods",
      icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product4.svg",
    },
    {
      title: "Shipping from China",
      icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product5.svg",
    },
    {
      title: "Improving R.O.I",
      icon: "https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/svgs/product6.svg",
    },
  ];

  return (
    <div>
      {/* 6 Steps To A More Profitable Supply Chain */}
      <div className="max-w-7xl mx-auto pt-24 relative py-15">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] leading-tight mb-8">
              6 Steps To A More Profitable Supply Chain
            </h2>
            <p className="text-[#64748b] text-lg leading-relaxed">
              Our objective is to develop a profitable and effective solution
              that helps clients expand their businesses and overcome financial
              constraints. We are committed to exceptional service.
            </p>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-3xl overflow-hidden  ">
              <img
                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/productivitys/product-image1.jpg"
                alt="Supply Chain"
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative shape */}
            <motion.div
              className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-24"
              initial={{ y: -30 }}
              animate={{ y: 30 }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
              }}>
              <img
                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/product-style2-shape1.png"
                alt=""
                className="w-full h-full object-contain"
              />
            </motion.div>
            <motion.div
              initial={{ x: -30 }}
              animate={{ x: 30 }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
              }}>
              <img
                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/shapes/product-shape2.png"
                alt=""
                className="absolute -bottom-40  z-10 -right-10
                                "
              />
            </motion.div>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="md:absolute bottom-5 z-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm  transition-all duration-300 flex flex-col items-center text-center">
              <div className="mb-6 transform transition-transform duration-300 rounded-full bg-[#f1f1f1]">
                <img src={step.icon} alt={step.title} className="w-18 h-18" />
              </div>
              <h3 className="text-[#1e293b] font-bold text-base leading-tight hover:text-orange-500 duration-500 cursor-pointer">
                {step.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Section14;
