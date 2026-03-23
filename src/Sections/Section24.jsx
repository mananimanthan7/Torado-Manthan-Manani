import React from 'react';
import { Calendar, ArrowRight, ArrowLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Section24 = () => {
  const blogPosts = [
    {
      id: 1,
      date: '28 May 2025',
      title: 'Supply Chain Automation: A Passing Trend or a Harsh Necessity?',
      description: 'Before investing in supply chain automation, you need to understand the state and future of...',
      authorName: 'Victor James',
      authorImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/blog2.png',
      bgImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blog/blog1.jpg',
      isSpecial: false,
    },
    {
      id: 2,
      date: '29 May 2025',
      title: 'SAP HR Software for Effective Remote Team Management',
      description: 'Before investing in supply chain automation, you need to understand the state and future of...',
      authorName: 'Walter White',
      authorImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/blog3.png',
      bgImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blog/blog2.jpg',
      isSpecial: true,
    },
    {
      id: 3,
      date: '30 May 2025',
      title: 'Demystifying Robotic Process Automation in SAP BTP',
      description: 'Before investing in supply chain automation, you need to understand the state and future of...',
      authorName: 'Jessy Pinkman',
      authorImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/blog1.png',
      bgImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blog/blog3.jpg',
      isSpecial: false,
    },
    {
      id: 4,
      date: '28 May 2025',
      title: 'Logistics Optimization: Reducing Costs with AI',
      description: 'Learn how AI is transforming the way logistics companies manage their routes and resources...',
      authorName: 'Victor James',
      authorImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/blog2.png',
      bgImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blog/blog1.jpg',
      isSpecial: false,
    },
    {
      id: 5,
      date: '29 May 2025',
      title: 'Global Trade Compliance in 2025',
      description: 'Staying compliant with new international trade laws is more critical than ever before...',
      authorName: 'Walter White',
      authorImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/blog3.png',
      bgImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blog/blog2.jpg',
      isSpecial: true,
    },
    {
      id: 6,
      date: '30 May 2025',
      title: 'The Future of Green Energy in Logistics',
      description: 'Electric trucks and renewable energy are the new standard for the supply chain industry...',
      authorName: 'Jessy Pinkman',
      authorImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/smalls/blog1.png',
      bgImg: 'https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/blog/blog3.jpg',
      isSpecial: false,
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden section-24-container">
      {/* Dark Header Background */}
      <div className="absolute top-0 left-0 w-full h-[450px] bg-[#0a0f19] z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16 pt-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            Latest Business Highlights <br /> Of Torado
          </h2>
          {/* Decorative Dashed Line */}
          <div className="absolute top-10 right-20 hidden lg:block">
             <svg width="150" height="150" viewBox="0 0 150 150" fill="none" className="opacity-40">
                <path d="M10 140C10 140 30 40 140 10" stroke="#ff6d5a" strokeWidth="2" strokeDasharray="5 5" />
             </svg>
          </div>
        </div>

        {/* Swiper implementation */}
        <div className="relative px-0 lg:px-32">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-16"
          >
            {blogPosts.map((post) => (
              <SwiperSlide key={post.id}>
                <div 
                  className={`group relative overflow-hidden rounded-sm transition-all duration-500 bg-white ${post.isSpecial ? 'shadow-xl' : 'shadow-xl'}`}
                  style={{ height: '350px' }}
                >
                  {/* Background Image Wrapper */}
                  <div 
                    className={`absolute inset-0 z-0 transition-transform duration-700 bg-cover bg-center ${post.isSpecial ? 'opacity-100 scale-100' : 'opacity-0 scale-110 group-hover:opacity-100 group-hover:scale-100'}`}
                    style={{ backgroundImage: `url(${post.bgImg})` }}
                  >
                    {/* Overlay for readability */}
                    <div className="absolute inset-0
                     group-hover:bg-black/10 transition-colors"></div>
                  </div>

                  {/* Content Overlay */}
                  <div className="relative z-10 p-8 h-full flex flex-col justify-between text-black">
                    <div>
                      {/* Date */}
                      <div className="flex items-center space-x-2 text-sm font-medium mb-6">
                        <Calendar size={14} className={post.isSpecial ? 'text-[#ff6d5a]' : 'text-blue-500 group-hover:text-black transition-colors'} />
                        <span className={post.isSpecial ? 'text-black' : 'text-black group-hover:text-black transition-colors'}>
                          {post.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className={`text-xl font-bold mb-6 transition-colors duration-300 ${post.isSpecial ? 'text-black' : 'text-black group-hover:text-black'}`}>
                        <a href="#">{post.title}</a>
                      </h3>

                      {/* Description */}
                      <p className={`text-sm leading-relaxed mb-6 transition-colors duration-300 ${post.isSpecial ? 'text-black' : 'text-black group-hover:text-'}`}>
                        {post.description}
                      </p>

                      {/* Read More */}
                      <a 
                        href="#" 
                        className={`inline-flex items-center space-x-2 text-sm font-bold uppercase tracking-wider transition-colors duration-300 ${post.isSpecial ? 'text-[#ff6d5a]' : 'text-[#ff6d5a]'}`}
                      >
                        <span>Read More</span>
                        <ArrowRight size={16} />
                      </a>
                    </div>

                    {/* Author Info */}
                    <div className="flex items-center space-x-4 border-t pt-6 mt-6 border-white/20">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/30">
                        <img src={post.authorImg} alt={post.authorName} className="w-full h-full object-cover" />
                      </div>
                      <span className={`text-sm font-bold transition-colors ${post.isSpecial ? 'text-black' : 'text-[#1e293b] group-hover:text-black'}`}>
                        {post.authorName}
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="hidden lg:flex swiper-button-prev-custom w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center cursor-pointer hover:bg-[#ff6d5a] hover:text-black transition-all duration-300 absolute left-[65px] top-1/2 transform -translate-y-1/2 z-20">
            <ArrowLeft size={20} />
          </div>
          <div className="hidden lg:flex swiper-button-next-custom w-12 h-12 bg-white rounded-full shadow-lg items-center justify-center cursor-pointer hover:bg-[#ff6d5a] hover:text-black transition-all duration-300 absolute right-[65px] top-1/2 transform -translate-y-1/2 z-20">
            <ArrowRight size={20} />
          </div>

          {/* Custom Pagination Container */}
          <div className="swiper-pagination-custom flex justify-center mt-10"></div>
        </div>
      </div>

    </section>
  );
};

export default Section24;
