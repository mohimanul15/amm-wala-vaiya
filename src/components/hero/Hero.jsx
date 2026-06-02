import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight, FaLeaf, FaTruck, FaStar, FaCheckCircle } from 'react-icons/fa';
import One from '../../assets/Images/one.avif';
import Two from '../../assets/Images/two.avif';
import Three from '../../assets/Images/three.avif';
import Four from '../../assets/Images/four.avif';
import Swal2 from 'sweetalert2';


// Hero background images for slider
const heroImages = [
  {
    url: One,
    title: "তাজা ও রসালো আম",
    subtitle: "সরাসরি বাগান থেকে"
  },
  {
    url: Two,
    title: "প্রিমিয়াম কোয়ালিটি",
    subtitle: "কেমিক্যাল মুক্ত"
  },
  {
    url: Three,
    title: "সারা দেশ ডেলিভারি",
    subtitle: "দ্রুত ও নিরাপদ"
  },
  {
    url: Four,
    title: "১১+ জাতের আম",
    subtitle: "বাছাই করুন আপনার পছন্দ"
  }
];

const Hero = ({ onBookingSubmit }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    mangoType: '',
    quantity: '',
    receiveDate: ''
  });

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.mangoType || !formData.quantity) {
      Swal2.fire({
        icon: 'error',
        title: 'ত্রুটি!',
        text: 'দয়া করে নাম, ফোন, আমের ধরণ এবং পরিমাণ পূরণ করুন',
        confirmButtonColor: '#eab308'
      });
      return;
    }
    
    // Save to localStorage
    const preOrders = JSON.parse(localStorage.getItem('mangoPreOrders') || '[]');
    const newOrder = { ...formData, id: Date.now(), createdAt: new Date().toISOString() };
    preOrders.push(newOrder);
    localStorage.setItem('mangoPreOrders', JSON.stringify(preOrders));
    
    Swal2.fire({
      icon: 'success',
      title: 'সফল!',
      text: `ধন্যবাদ ${formData.name}! আপনার প্রি-অর্ডার গৃহীত হয়েছে।`,
      confirmButtonColor: '#84cc16'
    });
    
    setFormData({
      name: '',
      phone: '',
      address: '',
      mangoType: '',
      quantity: '',
      receiveDate: ''
    });
    
    if (onBookingSubmit) onBookingSubmit();
  };

  // Mango varieties for dropdown
  const mangoVarieties = [
    { id: 1, name_bn: "গুটি/স্থানীয়", price: "৳ ১২০/কেজি" },
    { id: 2, name_bn: "গোপালভোগ", price: "৳ ১৮০/কেজি" },
    { id: 3, name_bn: "ক্ষীরসাপাতি / হিমসাগর", price: "৳ ২২০/কেজি" },
    { id: 4, name_bn: "ল্যাংড়া", price: "৳ ১৬০/কেজি" },
    { id: 5, name_bn: "আম্রপালি", price: "৳ ১৯০/কেজি" },
    { id: 6, name_bn: "ফজলি", price: "৳ ২৫০/কেজি" },
    { id: 7, name_bn: "হাঁড়িভাঙ্গা", price: "৳ ১৪০/কেজি" },
    { id: 8, name_bn: "বানানা ম্যাঙ্গো", price: "৳ ১৩০/কেজি" },
    { id: 9, name_bn: "আশিনা/বারি-৪", price: "৳ ১৭০/কেজি" },
    { id: 10, name_bn: "গৌরমতি", price: "৳ ১৫০/কেজি" },
    { id: 11, name_bn: "কাটিমন", price: "৳ ১৮৫/কেজি" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Image Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${heroImages[currentSlide].url})` }}
          >
            {/* Overlay gradient for better text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/40"></div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Slide Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-md text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <FaChevronLeft className="text-xl" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-md text-white p-3 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <FaChevronRight className="text-xl" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === index 
                ? 'w-8 h-2 bg-yellow-500' 
                : 'w-2 h-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center px-5 py-20">
        
        {/* Left Side - Branding with animated text */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left text-white"
        >
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4"
          >
            <div className="inline-block bg-yellow-500/80 backdrop-blur-sm rounded-full px-4 py-1 text-sm font-semibold text-green-900 mb-3">
              <FaLeaf className="inline text-green-700 mr-1" /> {heroImages[currentSlide].subtitle}
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold">
              <span className="text-yellow-400">আমওয়ালা</span>
              <span className="text-white"> ভাইয়া</span>
            </h1>
            <p className="text-2xl md:text-3xl font-semibold text-yellow-300 mt-4">
              {heroImages[currentSlide].title}
            </p>
          </motion.div>
          
          <div className="divider w-24 bg-yellow-500 h-1 mx-auto lg:mx-0 my-5 rounded-full"></div>
          
          <p className="text-gray-200 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            তাজা, রাসায়নিকমুক্ত ও সুগন্ধি আমের প্রি-অর্ডার এখনই করুন। 
            রাজশাহী, চুয়াডাঙ্গা, নওগাঁর সেরা জাত সরাসরি আপনার দোরগোড়ায়।
          </p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
            <div className="badge badge-lg bg-green-600/90 backdrop-blur-sm border-2 border-green-400 p-4 text-white">
              <FaCheckCircle className="mr-2 text-yellow-400" /> ১০০% রেকমেন্ডেড
            </div>
            <div className="badge badge-lg bg-yellow-500/90 backdrop-blur-sm border-2 border-yellow-400 p-4 text-green-900">
              <FaStar className="mr-2 text-green-700" /> ৬+ গ্রাহক রিভিউ
            </div>
          </div>
          
          <div className="mt-6 flex gap-5 text-sm text-gray-200 justify-center lg:justify-start">
            <span><FaTruck className="inline text-yellow-400 mr-1" /> সারা দেশ ডেলিভারি</span>
            <span><FaLeaf className="inline text-green-400 mr-1" /> কেমিক্যাল ফ্রি</span>
          </div>
        </motion.div>

        {/* Right Side - Booking Form with Glass Effect */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full max-w-md mx-auto lg:mx-0"
        >
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 border border-amber-200" 
               style={{ boxShadow: '0 20px 35px -12px rgba(0, 0, 0, 0.3)' }}>
            <h3 className="text-2xl font-bold text-green-800 text-center border-b-4 border-yellow-400 inline-block w-full pb-2 mb-5">
              🍋 অর্ডার ফর্ম (প্রি-বুকিং)
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="আপনার নাম *"
                className="input input-bordered w-full bg-yellow-50/80 border-amber-300 focus:border-green-500"
                required
              />
              
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="মোবাইল নম্বর *"
                className="input input-bordered w-full bg-yellow-50/80"
                required
              />
              
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="ঠিকানা (জেলা/থানা)"
                className="input input-bordered w-full bg-yellow-50/80"
              />
              
              <select
                name="mangoType"
                value={formData.mangoType}
                onChange={handleChange}
                className="select select-bordered w-full bg-yellow-50/80"
                required
              >
                <option value="">আমের ধরণ বাছুন *</option>
                {mangoVarieties.map(m => (
                  <option key={m.id} value={m.name_bn}>{m.name_bn} - {m.price}</option>
                ))}
              </select>
              
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="কেজি পরিমাণ *"
                className="input input-bordered w-full bg-yellow-50/80"
                required
              />
              
              <input
                type="date"
                name="receiveDate"
                value={formData.receiveDate}
                onChange={handleChange}
                className="input input-bordered w-full bg-yellow-50/80"
              />
              
              <button
                type="submit"
                className="btn w-full text-white font-bold text-lg border-0 rounded-full py-3 shadow-md transition-all"
                style={{ background: 'linear-gradient(95deg, #fbbf24, #84cc16)' }}
              >
                প্রি-অর্ডার নিশ্চিত করুন
              </button>
            </form>
            
            <p className="text-xs text-center text-gray-500 mt-4">
              * অর্ডার নিশ্চিত করতে সঠিক তথ্য দিন
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;