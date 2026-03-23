import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Phone, Mail, Truck, ChevronDown, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const TopBar = () => {
  return (
    <div className="bg-[#007aff] text-white py-2 px-4 md:px-12 lg:px-18 flex justify-between items-center text-sm font-medium">
      <div className="flex items-center space-x-6">
        {/* Social Icons - Hidden on small mobile */}
        <div className="hidden sm:flex items-center space-x-4 border-r border-white/20 pr-6 mr-6 h-4">
          <a href="#" className="hover:text-blue-200 transition-colors"><Facebook size={16} fill="currentColor" /></a>
          <a href="#" className="hover:text-blue-200 transition-colors"><Twitter size={16} fill="currentColor" /></a>
          <a href="#" className="hover:text-blue-200 transition-colors"><Instagram size={16} /></a>
        </div>

        {/* Contact info - Only email on small mobile */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center space-x-2">
            <Phone size={14} className="rotate-90 fill-white" />
            <span>(+44) 02039632662</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail size={14} className="fill-white" />
            <span className="hidden xs:inline">hello@torado.com</span>
            <span className="xs:hidden">Email Us</span>
          </div>
        </div>
      </div>

      <div className="flex items-center">
        <a href="#" className="flex items-center space-x-2 hover:underline mr-4 sm:mr-8 text-xs sm:text-sm">
          <Truck size={16} className="fill-white" />
          <span>Track Order</span>
        </a>

        {/* Language Switcher */}
        <div className="bg-[#ffbe00] text-black px-3 sm:px-4 py-2 flex items-center space-x-2 font-bold cursor-pointer h-10 -my-2 ml-2 sm:ml-4">
          <span>ENG</span>
          <ChevronDown size={14} />
        </div>
      </div>
    </div>
  );
};

const MobileNavLink = ({ link, toggleMenu }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubOpen, setIsSubOpen] = useState(false);

  return (
    <div className="border-b border-gray-100 pb-4">
      <div
        className={`flex justify-between items-center cursor-pointer font-semibold ${link.active ? 'text-[#ff6d5a]' : 'text-[#475569]'}`}
        onClick={() => link.hasDropdown ? setIsOpen(!isOpen) : toggleMenu()}
      >
        {link.hasDropdown ? (
          <span>{link.name}</span>
        ) : (
          <Link to={link.path || '#'} className="w-full">{link.name}</Link>
        )}
        {link.hasDropdown && (
          <ChevronDown
            size={14}
            className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </div>

      {link.hasDropdown && isOpen && (
        <div className="mt-4 ml-4 space-y-4 border-l-2 border-gray-50 pl-4">
          {link.subLinks.map((subLink) => (
            <div key={subLink.name}>
              <div
                className={`flex justify-between items-center text-sm font-medium cursor-pointer hover:text-[#ff6d5a] transition-colors mb-4 ${subLink.active ? 'text-[#ff6d5a]' : 'text-[#475569]'}`}
                onClick={() => subLink.hasSubDropdown ? setIsSubOpen(!isSubOpen) : toggleMenu()}
              >
                {subLink.hasSubDropdown ? (
                  <span>{subLink.name}</span>
                ) : (
                  <Link to={subLink.path || '#'} className="w-full" onClick={toggleMenu}>
                    {subLink.name}
                  </Link>
                )}
                {subLink.hasSubDropdown && (
                  <ChevronDown
                    size={12}
                    className={`transition-transform duration-300 ${isSubOpen ? 'rotate-180' : ''}`}
                  />
                )}
              </div>

              {subLink.hasSubDropdown && isSubOpen && subLink.nestedLinks && (
                <div className="ml-4 space-y-3 mb-4 border-l-2 border-gray-50 pl-4">
                  {subLink.nestedLinks.map((nested) => (
                    <Link
                      key={nested.name}
                      to={nested.path || '#'}
                      onClick={toggleMenu}
                      className="block text-xs font-medium text-[#64748b] hover:text-[#ff6d5a] transition-colors"
                    >
                      {nested.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    {
      name: 'Home',
      hasDropdown: true,
      active: true,
      subLinks: [
        { name: 'Home Demo - 1', path: '/' },
        { name: 'Home Demo - 2', path: '/home2' },
        { name: 'Home Demo - 3', path: '/home3' },
      ]
    },
    { name: 'About Us', hasDropdown: false, path: '/about' },
    {
      name: 'Services',
      hasDropdown: true,
      subLinks: [
        { name: 'Our Services', path: '/our-service' },
        { name: 'Service Details', path: '/our-service-details' },
      ]
    },
    {
      name: 'Pages',
      hasDropdown: true,
      subLinks: [
        {
          name: 'Projects',
          hasSubDropdown: true,
          path: '#',
          nestedLinks: [
            { name: 'Our Projects', path: '/our-projects' },
            { name: 'Project Details', path: '/project-details' }
          ]
        },
        { name: 'FAQ', path: '/faqs' },
        { name: 'Testimonials', path: '/testinomial' },
        { name: 'Get A Quote', path: '/get-quote' },
        { name: 'Tracking Shipment', path: '/tracking-shipment' },
        { name: 'Terms & Conditions', path: '/terms-conditions' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
        { name: '404 Error Page', path: '/404' },
      ]
    },
    {
      name: 'Blog',
      hasDropdown: true,
      subLinks: [
        { name: 'Blog Grid', path: '/our-blog' },
        { name: 'Blog Details', path: '/our-details' },
      ]
    },
    { name: 'Contact Us', hasDropdown: false, path: '/contact' },
  ];

  return (
    <>
      <TopBar />
      <div className="bg-white lg:px-18 md:px-12 px-4 py-4 flex justify-between items-center shadow-sm sticky top-0 z-40">
        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <Link to="/">
            <img
              src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/black-logo.svg"
              alt="Torado Logo"
              className="h-8 md:h-10 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-10 text-[15px] font-semibold text-[#475569]">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group flex items-center space-x-1 cursor-pointer py-4"
            >
              <div className={`flex items-center space-x-1 group-hover:text-[#ff6d5a] transition-colors ${link.active ? 'text-[#ff6d5a]' : ''}`}>
                {link.hasDropdown ? (
                  <>
                    <span>{link.name}</span>
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                  </>
                ) : (
                  <Link to={link.path || '#'} className="inherit">{link.name}</Link>
                )}
              </div>

              {/* Dropdown Menu */}
              {link.hasDropdown && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 transform translate-y-2 group-hover:translate-y-0 rounded-sm border-t-2 border-[#ff6d5a]">
                  <div className="flex flex-col relative">
                    {link.subLinks.map((subLink) => (
                      <div key={subLink.name} className="relative group/sub">
                        <Link
                          to={subLink.path || '#'}
                          className={`w-full text-left px-6 py-4 text-[14px] font-semibold transition-all duration-300 border-b border-gray-100 last:border-0 cursor-pointer flex justify-between items-center group/item first:rounded-t-sm last:rounded-b-sm
                            ${subLink.active ? 'bg-black text-[#ff6d5a]' : 'text-[#1e293b] hover:bg-black hover:text-[#ff6d5a] group-hover/sub:bg-black group-hover/sub:text-[#ff6d5a]'}
                          `}
                        >
                          <span>{subLink.name}</span>
                          {subLink.hasSubDropdown && (
                            <ChevronDown
                              size={14}
                              className="rotate-90 group-hover/sub:-rotate-0 transition-transform duration-300"
                            />
                          )}
                        </Link>

                        {/* Sub Dropdown Menu - New "Floating" Style */}
                        {subLink.hasSubDropdown && subLink.nestedLinks && (
                          <div className="absolute top-0 right-[100%] mr-1 w-60 bg-white shadow-2xl opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-500 z-50 transform translate-x-2 group-hover/sub:translate-x-0 rounded-md overflow-hidden border-t-2 border-[#ff6d5a]">
                            <div className="flex flex-col py-2">
                              {subLink.nestedLinks.map((nested) => (
                                <Link
                                  key={nested.name}
                                  to={nested.path || '#'}
                                  className="px-6 py-3 text-[13px] font-medium transition-all duration-300 text-[#475569] hover:text-[#ff6d5a] hover:pl-8 relative group/nested block"
                                >
                                  {nested.name}
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Button & Menu Icon */}
        <div className="flex items-center">
          <Link to="/get-quote" className="hidden sm:block bg-[#ff6d5a] text-white px-4 md:px-8 py-2 md:py-4 rounded-sm font-bold shadow-xl shadow-[#ff6d5a]/40 hover:bg-[#3CB879] hover:shadow-[#3CB879]/40 transition-all text-sm md:text-base duration-300">
            Request A Quote
          </Link>

          {/* Mobile menu icon */}
          <div
            className="lg:hidden p-2 text-[#1e293b] cursor-pointer hover:bg-gray-100 rounded-lg transition-colors"
            onClick={toggleMenu}
          >
            <Menu size={28} />
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 z-50 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={toggleMenu}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl overflow-y-auto ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-10">
            <img
              src="https://torado.envytheme.com/logistics-supply-chain-management/default/assets/img/black-logo.svg"
              alt="Torado Logo"
              className="h-8 w-auto"
            />
            <X
              className="text-[#1e293b] cursor-pointer hover:rotate-90 transition-transform duration-300"
              size={24}
              onClick={toggleMenu}
            />
          </div>

          <div className="space-y-6">
            {navLinks.map((link) => (
              <MobileNavLink key={link.name} link={link} />
            ))}

            <div className="pt-4 sm:hidden">
              <Link to="/get-quote" onClick={toggleMenu} className="block w-full bg-[#ff6d5a] text-white px-6 py-4 rounded-sm font-bold shadow-lg shadow-[#ff6d5a]/20 text-center">
                Request A Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
