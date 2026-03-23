import React from "react";

const services = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#fff" />
        <g
          stroke="#FF6D5A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round">
          <rect x="12" y="20" width="16" height="10" rx="2" />
          <path d="M28 22h4l4 4v4h-8z" />
          <circle cx="18" cy="32" r="2" />
          <circle cx="32" cy="32" r="2" />
        </g>
      </svg>
    ),
    title: "Fleet Management Service",
    desc: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#fff" />
        <g stroke="#FF6D5A" strokeWidth="2" strokeLinecap="round">
          <rect x="20" y="20" width="8" height="8" />
          <path d="M24 12v6M24 30v6M12 24h6M30 24h6" />
          <path d="M24 12l-2 2M24 12l2 2" />
          <path d="M24 36l-2-2M24 36l2-2" />
          <path d="M12 24l2-2M12 24l2 2" />
          <path d="M36 24l-2-2M36 24l-2 2" />
        </g>
      </svg>
    ),
    title: "Supply Chain Solution",
    desc: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#fff" />
        <g stroke="#FF6D5A" strokeWidth="2" strokeLinecap="round">
          <rect x="14" y="22" width="12" height="6" />
          <path d="M26 18v10" />
          <path d="M30 18h4v14h-4" />
          <circle cx="18" cy="32" r="2" />
          <circle cx="28" cy="32" r="2" />
        </g>
      </svg>
    ),
    title: "Transportation Solution",
    desc: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#fff" />
        <g stroke="#FF6D5A" strokeWidth="2">
          <circle cx="24" cy="24" r="8" />
          <path d="M16 24h16M24 16c2 2 2 12 0 16M24 16c-2 2-2 12 0 16" />
          <path d="M18 14l-4 4M30 34l4-4" />
        </g>
      </svg>
    ),
    title: "E-commerce Fulfillment",
    desc: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#fff" />
        <g stroke="#FF6D5A" strokeWidth="2" strokeLinecap="round">
          <path d="M14 18h20" />
          <path d="M24 18v6" />
          <rect x="18" y="24" width="12" height="8" />
          <path d="M30 18l4-4" />
        </g>
      </svg>
    ),
    title: "Freight Brokerage Service",
    desc: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="24" fill="#fff" />
        <g stroke="#FF6D5A" strokeWidth="2" strokeLinecap="round">
          <path d="M14 28c2-2 6-2 8 0l4 2h8" />
          <rect x="26" y="18" width="8" height="6" />
          <path d="M30 18v-3M28 15h4" />
        </g>
      </svg>
    ),
    title: "Custom Solution Service",
    desc: "Lower your total cost of ownership with a most flexible lease and built-in maintenance.",
  },
];

const Section12 = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl md:text-4xl font-bold text-center mb-4">
          Services That We Provide
          <br />
          For Your Logistics
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-[#F8F7F3] rounded-lg shadow-sm py-12 px-8 flex flex-col items-start hover:shadow-lg transition-shadow min-h-[260px]">
              <div className="mb-6">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-[#222]">
                {service.title}
              </h3>
              <p className="text-[#64748b] mb-6 flex-1">{service.desc}</p>
              <a
                href="#"
                className="text-blue-600 font-semibold flex items-center gap-1 group text-sm">
                LEARN MORE{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section12;
