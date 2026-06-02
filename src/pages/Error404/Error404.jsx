import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaLeaf, FaHome, FaSearch, FaArrowLeft, FaShoppingCart, 
  FaPhone, FaWhatsapp, FaEnvelope, FaMagento
} from 'react-icons/fa';
import { BsEmojiFrown, BsEmojiDizzy } from 'react-icons/bs';
import { Link, useNavigate } from 'react-router';

const Error404 = () => {
  const navigate = useNavigate();

  // Suggested pages
  const suggestedPages = [
    { name: 'হোম পেজ', path: '/', icon: '🏠', color: 'from-green-500 to-green-600' },
    { name: 'আমের জাত', path: '/mangoes', icon: '🥭', color: 'from-yellow-500 to-yellow-600' },
    { name: 'অর্ডার করুন', path: '/order', icon: '📦', color: 'from-orange-500 to-orange-600' },
    { name: 'যোগাযোগ', path: '/contact', icon: '📞', color: 'from-blue-500 to-blue-600' },
  ];

  // Fun mango facts
  const mangoFacts = [
    "আম বাংলাদেশের জাতীয় ফল!",
    "বিশ্বে ১০০০+ প্রজাতির আম আছে!",
    "আমে ভিটামিন সি প্রচুর পরিমাণে থাকে!",
    "বাংলাদেশের রাজশাহী আমের জন্য বিখ্যাত!",
    "কাঁচা আম দিয়ে চাটনি ও আচার তৈরি হয়!",
  ];

  const randomFact = mangoFacts[Math.floor(Math.random() * mangoFacts.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-green-50 flex items-center justify-center px-4 py-20 overflow-hidden relative">
      
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 opacity-10">
          <FaLeaf className="text-8xl text-green-600 transform rotate-45" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-10">
          <FaLeaf className="text-8xl text-yellow-600 transform -rotate-45" />
        </div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-5">
          <BsEmojiDizzy className="text-9xl text-gray-400" />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl w-full relative z-10">
        
        {/* Animated Mango Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
          className="text-center mb-8"
        >
          <div className="inline-block relative">
            <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-6xl">🥭</span>
            </div>
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3
              }}
              className="absolute -top-2 -right-2 w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
            >
              404
            </motion.div>
          </div>
        </motion.div>

        {/* Error Message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold bg-gradient-to-r from-green-700 via-yellow-600 to-orange-600 bg-clip-text text-transparent mb-4">
            পেজ খুঁজে পাওয়া যায়নি!
          </h1>
          <div className="flex items-center justify-center gap-2 mb-4">
            <BsEmojiFrown className="text-4xl text-yellow-600" />
            <p className="text-xl text-gray-700">দুঃখিত, আপনি যে পৃষ্ঠাটি খুঁজছেন তা বিদ্যমান নেই বা সরানো হয়েছে।</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 inline-block">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-green-700">🎯 দিদি জানেন?</span> {randomFact}
            </p>
          </div>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="আমের নাম বা পৃষ্ঠা খুঁজুন..."
              className="w-full px-6 py-4 pl-14 rounded-full border-2 border-yellow-300 bg-white/80 backdrop-blur-sm focus:outline-none focus:border-green-500 transition-all shadow-lg"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  alert('🔍 খোঁজার ফিচার শীঘ্রই আসছে!');
                }
              }}
            />
            <FaSearch className="absolute left-5 top-1/2 transform -translate-y-1/2 text-yellow-500 text-xl" />
            <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-yellow-500 to-green-500 text-white px-4 py-2 rounded-full text-sm hover:shadow-lg transition-all">
              খুঁজুন
            </button>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-semibold shadow-lg flex items-center gap-2 hover:shadow-xl transition-all"
            >
              <FaHome /> হোম পেজে ফিরুন
            </motion.button>
          </Link>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full font-semibold shadow-lg flex items-center gap-2 hover:shadow-xl transition-all"
          >
            <FaArrowLeft /> পেছনে যান
          </motion.button>
          
          <Link to="/order">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold shadow-lg flex items-center gap-2 hover:shadow-xl transition-all"
            >
              <FaShoppingCart /> এখনই অর্ডার করুন
            </motion.button>
          </Link>
        </motion.div>

        {/* Suggested Pages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-center text-green-800 mb-6">
            আপনি হয়তো খুঁজতে চাইতে পারেন:
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {suggestedPages.map((page, idx) => (
              <Link key={idx} to={page.path}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`bg-gradient-to-r ${page.color} text-white rounded-2xl p-4 shadow-lg cursor-pointer transition-all`}
                >
                  <div className="text-3xl mb-2">{page.icon}</div>
                  <h4 className="font-semibold">{page.name}</h4>
                  <p className="text-xs opacity-90">এখনই ভিজিট করুন →</p>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Contact Support */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center bg-white/50 backdrop-blur-sm rounded-2xl p-6"
        >
          <p className="text-gray-700 mb-4">
            কোনো সমস্যা হলে সরাসরি আমাদের সাথে যোগাযোগ করুন:
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:01749775030">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-full text-sm"
              >
                <FaPhone /> কল করুন
              </motion.button>
            </a>
            <a href="https://wa.me/8801749775030" target="_blank" rel="noopener noreferrer">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-full text-sm"
              >
                <FaWhatsapp /> WhatsApp
              </motion.button>
            </a>
            <a href="mailto:ammwalaaviya@gmail.com">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-600 text-white rounded-full text-sm"
              >
                <FaEnvelope /> ইমেইল
              </motion.button>
            </a>
          </div>
        </motion.div>

        {/* Animated floating mangoes */}
        <motion.div
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
          className="absolute -top-10 -left-10 opacity-30 pointer-events-none hidden lg:block"
        >
          <span className="text-8xl">🥭</span>
        </motion.div>
        
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, -10, 10, 0]
          }}
          transition={{ 
            duration: 3.5,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: 1
          }}
          className="absolute -bottom-10 -right-10 opacity-30 pointer-events-none hidden lg:block"
        >
          <span className="text-8xl">🥭</span>
        </motion.div>
      </div>
    </div>
  );
};

export default Error404;