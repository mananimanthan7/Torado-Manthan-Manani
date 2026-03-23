import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, MoveRight, ChevronUp, MapPin, Mail, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
      { name: "Air Freight", path: "/our-service-details" },
      { name: "Ocean Freight", path: "/our-service-details" },
      { name: "Custom Clearance", path: "/our-service-details" },
      { name: "Road Freight", path: "/our-service-details" },
      { name: "Project Cargo Services", path: "/our-service-details" },
      { name: "Event Logistics", path: "/our-service-details" }
    ],
    important: [
      { name: "About Us", path: "/about" },
      { name: "FAQ", path: "/faqs" },
      { name: "Projects", path: "/our-projects" },
      { name: "Get A Quote", path: "/get-quote" },
      { name: "Blog", path: "#" },
      { name: "Locations", path: "/contact" }
    ],
    support: [
      { name: "Customer Portal", path: "/privacy-policy" },
      { name: "Support Portal", path: "/terms-conditions" },
      { name: "Terms & Conditions", path: "/terms-conditions" },
      { name: "Live Chat", path: "/contact" },
      { name: "Privacy Policy", path: "/privacy-policy" }
    ]
  };

  return (
    <footer className="w-full px-3 overflow-hidden">
      {/* Main Footer Section */}
      <div className="bg-[#F6F1F0] rounded-t-2xl pt-24 pb-16 px-6 md:px-12 lg:px-44">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
 
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-1.5 pr-4">
            <Link to="/">
              <img
                src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/black-logo.svg"
                alt="Torado Logo"
                className="h-10 mb-8"
              />
            </Link>
            <p className="text-[#64748b] leading-relaxed mb-10 text-[15px]">
              Powerful platform recommended by WordPress.org and trusted by the owners of over 2,800,000 domains.
            </p>
            <div>
              <h4 className="text-[#111827] font-bold mb-4 text-sm uppercase tracking-wider">Follow Us On:</h4>
              <div className="flex gap-4">
                {[
                  { icon: Facebook, href: "https://www.facebook.com" },
                  { icon: Twitter, href: "https://www.twitter.com" },
                  { icon: Instagram, href: "https://www.instagram.com" },
                  { icon: Linkedin, href: "https://www.linkedin.com" }
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    whileHover={{ scale: 1.1, color: '#ff6d5a' }}
                    className="text-[#64748b] transition-colors"
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-[#111827] font-bold mb-8 text-[17px]">Logistic Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="text-[#64748b] hover:text-[#ff6d5a] transition-colors text-[15px] font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Important Links */}
          <div>
            <h4 className="text-[#111827] font-bold mb-8 text-[17px]">Important Links</h4>
            <ul className="space-y-4">
              {footerLinks.important.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="text-[#64748b] hover:text-[#ff6d5a] transition-colors text-[15px] font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Support */}
          <div>
            <h4 className="text-[#111827] font-bold mb-8 text-[17px]">Support</h4>
            <ul className="space-y-4">
              {footerLinks.support.map((item, idx) => (
                <li key={idx}>
                  <Link to={item.path} className="text-[#64748b] hover:text-[#ff6d5a] transition-colors text-[15px] font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Info */}
          <div className="lg:min-w-[250px]">
            <h4 className="text-[#111827] font-bold mb-8 text-[17px]">Contact Us</h4>
            <div className="space-y-6">
              <div className="flex gap-3">
                <MapPin className="text-[#ff6d5a] mt-1 shrink-0" size={18} />
                <p className="text-[#64748b] text-[15px] leading-relaxed">
                  <span className="font-bold text-[#111827]">Address:</span><br />
                  2750 Quadra Street Victoria, Canada.
                </p>
              </div>
              <div className="flex gap-3">
                <Mail className="text-[#ff6d5a] mt-1 shrink-0" size={18} />
                <p className="text-[#64748b] text-[15px]">
                  <span className="font-bold text-[#111827]">Email:</span><br />
                  hello@torado.com
                </p>
              </div>
              <div className="flex gap-3">
                <Phone className="text-[#ff6d5a] mt-1 shrink-0" size={18} />
                <p className="text-[#64748b] text-[15px]">
                  <span className="font-bold text-[#111827]">Phone:</span><br />
                  +1-485-456-0102<br />
                  +1-485-456-0104
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar Section */}
      <div className="bg-[#EDE1DF] py-6 px-6 border-t border-black/5 relative">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-[#64748b] text-sm font-medium">
            © <span className="text-[#111827] font-bold">Torado</span> is Proudly Owned by <a href="#" className="text-[#ff6d5a] hover:underline">EnvyTheme</a>
          </p>

          {/* Scroll to Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, backgroundColor: '#111827' }}
            className="w-10 h-10 bg-[#ff6d5a] text-white rounded-full flex items-center justify-center shadow-lg transition-colors duration-300"
          >
            <ChevronUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer
