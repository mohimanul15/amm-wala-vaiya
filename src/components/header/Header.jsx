import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaLeaf, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { BsFacebook, BsInstagram, BsYoutube } from 'react-icons/bs';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Navigation items
  const navItems = [
    { name: 'হোম', href: '#home', icon: '🏠' },
    { name: 'আমের জাত', href: '#mango-catalog', icon: '🥭' },
    { name: 'পরিচয়', href: '#about', icon: '📖' },
    { name: 'মতামত', href: '#testimonials', icon: '⭐' },
    { name: 'অর্ডার করুন', href: '#booking', icon: '📦' },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/80 backdrop-blur-md shadow-lg' 
            : 'bg-gradient-to-r from-amber-50/70 via-yellow-50/70 to-green-50/70 backdrop-blur-md'
        } border-b border-amber-200/50`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* Logo Section */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <FaLeaf className="text-white text-xl" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full animate-pulse"></div>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-green-700 to-yellow-600 bg-clip-text text-transparent">
                  আমওয়ালা ভাইয়া
                </h1>
                <p className="text-xs text-amber-600 font-medium">প্রিমিয়াম মানের দেশি আম</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-3 py-2 rounded-lg text-gray-700 hover:text-green-600 font-medium transition-all duration-200 hover:bg-yellow-100/50 group relative"
                >
                  <span className="mr-1">{item.icon}</span>
                  {item.name}
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-yellow-400 to-green-500 transition-all duration-300"></span>
                </motion.a>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              {/* Contact Button */}
              <motion.a
                href="tel:01749775030"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <FaPhone className="text-xs" />
                <span>কল করুন</span>
              </motion.a>

              {/* WhatsApp Button */}
              <motion.a
                href="https://wa.me/8801749775030"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="hidden sm:flex items-center justify-center w-9 h-9 bg-green-500 text-white rounded-full shadow-md hover:bg-green-600 transition-all"
              >
                <FaWhatsapp />
              </motion.a>

              {/* Cart Icon with Badge */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="relative cursor-pointer"
              >
                <div className="w-9 h-9 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-md">
                  <FaShoppingCart className="text-white text-sm" />
                </div>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden w-9 h-9 bg-gradient-to-br from-yellow-400 to-green-400 rounded-full flex items-center justify-center shadow-md"
              >
                {isOpen ? <FaTimes className="text-white" /> : <FaBars className="text-white" />}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Social Media Floating Icons (Desktop) */}
        <div className="hidden lg:flex fixed left-4 top-1/2 transform -translate-y-1/2 flex-col gap-3 z-40">
          {[
            { icon: <BsFacebook />, color: 'bg-blue-600', link: 'https://facebook.com' },
            { icon: <BsInstagram />, color: 'bg-pink-600', link: 'https://instagram.com' },
            { icon: <BsYoutube />, color: 'bg-red-600', link: 'https://youtube.com' },
            { icon: <FaWhatsapp />, color: 'bg-green-500', link: 'https://wa.me/8801749775030' },
          ].map((social, idx) => (
            <motion.a
              key={idx}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.2, x: 5 }}
              className={`${social.color} w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all`}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={{ opacity: 0, x: '-100%' }}
        animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : '-100%' }}
        transition={{ duration: 0.3 }}
        className={`fixed top-16 left-0 right-0 bottom-0 z-40 md:hidden ${
          isOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="bg-white/95 backdrop-blur-lg h-full shadow-2xl">
          <div className="flex flex-col p-6 space-y-4">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isOpen ? 1 : 0, x: isOpen ? 0 : -20 }}
                transition={{ delay: index * 0.05 }}
                className="px-4 py-3 rounded-lg text-gray-700 hover:text-green-600 font-medium text-lg hover:bg-yellow-50 transition-all flex items-center gap-3"
              >
                <span className="text-2xl">{item.icon}</span>
                {item.name}
              </motion.a>
            ))}
            
            <div className="border-t border-gray-200 my-4 pt-4">
              <div className="flex justify-around">
                {[
                  { icon: <BsFacebook />, link: 'https://facebook.com', color: 'text-blue-600' },
                  { icon: <BsInstagram />, link: 'https://instagram.com', color: 'text-pink-600' },
                  { icon: <BsYoutube />, link: 'https://youtube.com', color: 'text-red-600' },
                  { icon: <FaWhatsapp />, link: 'https://wa.me/8801749775030', color: 'text-green-500' },
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2 }}
                    className={`text-2xl ${social.color} hover:opacity-80 transition-all`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Spacer to prevent content from hiding behind fixed header */}
      <div className="h-16 md:h-20"></div>
    </>
  );
};

export default Header;