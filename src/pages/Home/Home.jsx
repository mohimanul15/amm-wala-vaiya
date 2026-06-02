import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { BsTelephone, BsCartCheck } from 'react-icons/bs';
import { FaWhatsapp, FaStar, FaLeaf, FaTruck, FaCheckCircle } from 'react-icons/fa';
import { IoPinOutline, IoCalendarOutline } from 'react-icons/io5';
import { MdDeliveryDining } from 'react-icons/md';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Hero from '../../components/hero/Hero';

// Mango varieties data (11 types with Bengali names, prices, images, regional dates)
const mangoVarieties = [
    { id: 1, name_bn: "গুটি/স্থানীয়", price: "৳ ১২০/কেজি", image: "https://images.pexels.com/photos/1092754/mango-fruit-ripe-sweet-1092754.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ১৩ মে, নওগাঁ: ২২ মে, রাজশাহী: ১৫ মে" },
    { id: 2, name_bn: "গোপালভোগ", price: "৳ ১৮০/কেজি", image: "https://images.pexels.com/photos/1047065/mango-fruit-sweet-1047065.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ১৩ মে, নওগাঁ: ৩০ মে, রাজশাহী: ২২ মে" },
    { id: 3, name_bn: "ক্ষীরসাপাতি / হিমসাগর", price: "৳ ২২০/কেজি", image: "https://images.pexels.com/photos/1132047/mango-fruit-ripe-yellow-1132047.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ১৩ মে(ক্ষীর) ২২ মে(হিম), নওগাঁ: ২ জুন, রাজশাহী: ৩০ মে" },
    { id: 4, name_bn: "ল্যাংড়া", price: "৳ ১৬০/কেজি", image: "https://images.pexels.com/photos/4503700/mangoes-in-a-basket-4503700.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ২৮ মে, নওগাঁ: ১০ জুন, রাজশাহী: ১০ জুন" },
    { id: 5, name_bn: "আম্রপালি", price: "৳ ১৯০/কেজি", image: "https://images.pexels.com/photos/1225715/mangoes-ripe-fruit-sweet-1225715.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ৫ জুন, নওগাঁ: ১৫ জুন, রাজশাহী: ১৫ জুন" },
    { id: 6, name_bn: "ফজলি", price: "৳ ২৫০/কেজি", image: "https://images.pexels.com/photos/150032/mango-fruit-juicy-sweet-150032.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ১৫ জুন, নওগাঁ: ২৫ জুন, রাজশাহী: ১৫ জুন" },
    { id: 7, name_bn: "হাঁড়িভাঙ্গা", price: "৳ ১৪০/কেজি", image: "https://images.pexels.com/photos/1092754/mango-fruit-ripe-sweet-1092754.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ২০ জুন, নওগাঁ: ১০ জুন, রাজশাহী: —" },
    { id: 8, name_bn: "বানানা ম্যাঙ্গো", price: "৳ ১৩০/কেজি", image: "https://images.pexels.com/photos/1132047/mango-fruit-ripe-yellow-1132047.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ২২ জুন, নওগাঁ: ২৫ জুন, রাজশাহী: ১০ জুন" },
    { id: 9, name_bn: "আশিনা/বারি-৪", price: "৳ ১৭০/কেজি", image: "https://images.pexels.com/photos/572575/mango-fruit-food-tropical-572575.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ৩০ জুন, নওগাঁ: ৫ জুলাই, রাজশাহী: ১০ জুলাই (আশিনা)" },
    { id: 10, name_bn: "গৌরমতি", price: "৳ ১৫০/কেজি", image: "https://images.pexels.com/photos/1144219/mangoes-fruit-market-ripe-1144219.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ৩১ জুলাই, নওগাঁ: ৫ জুলাই, রাজশাহী: ১৫ জুলাই" },
    { id: 11, name_bn: "কাটিমন", price: "৳ ১৮৫/কেজি", image: "https://images.pexels.com/photos/1092754/mango-fruit-ripe-sweet-1092754.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop", regionDates: "চুয়াডাঙ্গা: ৫ জুলাই, নওগাঁ: ৫ জুলাই, রাজশাহী: সারা বছর" }
];

// Testimonials data
const testimonials = [
    { id: 1, name: "মিজানুর রহমান", comment: "আমওয়ালা ভাইয়ার আমের গুণগত মান অসাধারণ। হিমসাগর আমের স্বাদ সত্যিই অতুলনীয়। ডেলিভারি সময়মত পেয়েছি।", rating: 5, location: "ঢাকা" },
    { id: 2, name: "নুসরাত জাহান", comment: "প্রি-অর্ডার করেছিলাম ল্যাংড়া আম। ফ্রেশ এবং কেমিক্যাল ফ্রি। সবার কাছে সুপারিশ করব।", rating: 5, location: "চট্টগ্রাম" },
    { id: 3, name: "রফিকুল ইসলাম", comment: "আম্রপালি ও ফজলি দুটোই চমৎকার। প্যাকেজিং খুব ভালো ছিল। ধন্যবাদ আমওয়ালা ভাইয়াকে।", rating: 4, location: "রাজশাহী" }
];

// Booking Form Component (reusable)
const BookingForm = ({ title, btnText = "প্রি-অর্ডার করুন", onSuccess }) => {
    const [formData, setFormData] = useState({ name: '', address: '', phone: '', mangoType: '', quantity: '', receiveDate: '' });

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.phone || !formData.mangoType || !formData.quantity) {
            Swal.fire({ icon: 'error', title: 'ত্রুটি!', text: 'দয়া করে নাম, ফোন, আমের ধরণ এবং পরিমাণ পূরণ করুন', confirmButtonColor: '#eab308' });
            return;
        }
        // Save to localStorage
        const preOrders = JSON.parse(localStorage.getItem('mangoPreOrders') || '[]');
        const newOrder = { ...formData, id: Date.now(), createdAt: new Date().toISOString() };
        preOrders.push(newOrder);
        localStorage.setItem('mangoPreOrders', JSON.stringify(preOrders));
        Swal.fire({ icon: 'success', title: 'সফল!', text: `ধন্যবাদ ${formData.name}! আপনার প্রি-অর্ডার গৃহীত হয়েছে।`, confirmButtonColor: '#84cc16' });
        setFormData({ name: '', address: '', phone: '', mangoType: '', quantity: '', receiveDate: '' });
        if (onSuccess) onSuccess();
    };

    return (
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-amber-200" style={{ boxShadow: '0 20px 35px -12px rgba(234, 179, 8, 0.3)' }}>
            <h3 className="text-2xl font-bold text-green-800 text-center border-b-4 border-yellow-400 inline-block w-full pb-2 mb-5">{title}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="আপনার নাম *" className="input input-bordered w-full bg-yellow-50/80 border-amber-300 focus:border-green-500" />
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="মোবাইল নম্বর *" className="input input-bordered w-full bg-yellow-50/80" />
                <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="ঠিকানা (জেলা/থানা)" className="input input-bordered w-full bg-yellow-50/80" />
                <select name="mangoType" value={formData.mangoType} onChange={handleChange} className="select select-bordered w-full bg-yellow-50/80">
                    <option value="">আমের ধরণ বাছুন *</option>
                    {mangoVarieties.map(m => <option key={m.id} value={m.name_bn}>{m.name_bn} - {m.price}</option>)}
                </select>
                <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} placeholder="কেজি পরিমাণ *" className="input input-bordered w-full bg-yellow-50/80" />
                <input type="date" name="receiveDate" value={formData.receiveDate} onChange={handleChange} className="input input-bordered w-full bg-yellow-50/80" />
                <button type="submit" className="btn w-full text-white font-bold text-lg border-0 rounded-full py-3 shadow-md transition-all" style={{ background: 'linear-gradient(95deg, #fbbf24, #84cc16)' }}>
                    <BsCartCheck className="inline mr-2" /> {btnText}
                </button>
            </form>
        </div>
    );
};

// Mango Card Component
const MangoCard = ({ mango, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="card card-compact bg-white/90 shadow-xl rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-yellow-200"
        >
            <figure className="h-48 overflow-hidden">
                <img src={mango.image} alt={mango.name_bn} className="w-full h-full object-cover transition duration-500 hover:scale-110" />
            </figure>
            <div className="card-body bg-gradient-to-br from-amber-50 to-green-50">
                <h2 className="card-title text-2xl text-green-800">{mango.name_bn}</h2>
                <p className="text-yellow-700 font-bold text-xl">{mango.price}</p>
                <p className="text-sm text-gray-600 mt-1 flex items-start gap-1"><IoCalendarOutline className="mt-0.5 flex-shrink-0" /> {mango.regionDates.substring(0, 70)}...</p>
                <div className="card-actions justify-end mt-2">
                    <button className="btn btn-sm bg-green-600 text-white hover:bg-green-700 rounded-full"
                        onClick={() => {
                            document.getElementById('second-booking')?.scrollIntoView({ behavior: 'smooth' });
                            Swal.fire({ icon: 'info', title: 'আম বাছাই', text: `"${mango.name_bn}" বাছাই করা হয়েছে। নিচের ফর্মটি পূরণ করুন।`, confirmButtonColor: '#eab308' });
                        }}>
                        প্রি-অর্ডার করুন
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const Home = () => {
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return (
        <div className="">
            {/* ========== HERO SECTION with booking form ========== */}

            <Hero></Hero>

            {/* ========== MANGO TYPES SECTION with price cards ========== */}
            <section className="py-20 px-5 bg-gradient-to-t from-yellow-50 via-white to-amber-50" id="mango-catalog">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-14" data-aos="fade-up">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-green-800 inline-block border-b-8 border-yellow-400 pb-2 px-2">
                            🥭 আমের জাত ও মূল্য
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-5 text-lg">
                            রাজশাহী, চুয়াডাঙ্গা, নওগাঁর মৌসুমি সেরা আম। নিচের কার্ড থেকে বেছে নিন আপনার পছন্দের জাত।
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {mangoVarieties.map((mango, idx) => (
                            <MangoCard key={mango.id} mango={mango} index={idx} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== SHORT INTRO about Aam Wala Vaiya ========== */}
            <section className="py-20 px-6 bg-gradient-to-r from-amber-100 to-lime-100">
                <div className="max-w-5xl mx-auto text-center" data-aos="fade-up">
                    <div className="avatar mb-6">
                        <div className="w-28 rounded-full ring ring-yellow-500 ring-offset-4">
                            <img src="https://scontent.fdac13-1.fna.fbcdn.net/v/t39.30808-6/557495779_4298264623827549_5311026028732487064_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=isLK9i3ztj0Q7kNvwEFRFKd&_nc_oc=Adok8Af3tkzm59FK1dek7i3EPgBgWGaBD-op42cNzaHxDc6NpTtDn3DmvX69OOK4CTA&_nc_zt=23&_nc_ht=scontent.fdac13-1.fna&_nc_gid=wSio5KAaQdz4FzhQFrhk9w&_nc_ss=7b2a8&oh=00_Af9yGxGEpVuxVllfmgJvCWu-0DGDRIW8Cl-zYprjOfQbcw&oe=6A252E2A" alt="Aam Wala Vaiya" />
                        </div>
                    </div>
                    <h3 className="text-3xl font-bold text-green-800">আমওয়ালা ভাইয়ার গল্প</h3>
                    <div className="divider w-24 mx-auto my-4 border-t-4 border-yellow-500"></div>
                    <p className="text-lg text-gray-700 leading-relaxed mt-3 max-w-3xl mx-auto">
                        প্রতিষ্ঠাতা মোহাম্মদ সাব্বির এর হাত ধরে যাত্রা শুরু “আমওয়ালা ভাইয়া” — রাজশাহী অঞ্চলের প্রিমিয়াম মানের আম উৎপাদন ও বিতরণে বিশ্বস্ত নাম।
                        আমরা কৃষকদের সাথে সরাসরি কাজ করি, নিশ্চিত করি কেমিক্যাল-মুক্ত এবং পাকুতে দেওয়া প্রাকৃতিক আম। আমাদের লক্ষ্য বিদেশি আমের সাথে দেশি আমের জয়গান করা।
                        প্রতিটি অর্ডারে থাকে তাজা গন্ধ ও সতেজতা।
                    </p>
                    <div className="stats shadow mt-10 bg-white/60">
                        <div className="stat">
                            <div className="stat-title text-green-700">মোট প্রি-অর্ডার</div>
                            <div className="stat-value text-yellow-600">৫০০+</div>
                            <div className="stat-desc">গত সিজন</div>
                        </div>
                        <div className="stat">
                            <div className="stat-title text-green-700">আমের জাত</div>
                            <div className="stat-value text-green-600">১১+</div>
                            <div className="stat-desc">সরাসরি বাগান থেকে</div>
                        </div>
                        <div className="stat">
                            <div className="stat-title text-green-700">গ্রাহক সন্তুষ্টি</div>
                            <div className="stat-value text-yellow-600">৯৮%</div>
                            <div className="stat-desc">⭐ রিভিউ এর ভিত্তিতে</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ========== TESTIMONIALS SECTION ========== */}
            <section className="py-16 px-4 bg-white/40">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-green-800 mb-12" data-aos="fade-up">
                        🍃 গ্রাহকদের মতামত
                    </h2>
                    <div className="flex flex-wrap justify-center gap-8">
                        {testimonials.map((t, idx) => (
                            <motion.div
                                key={t.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="card w-80 bg-yellow-50 shadow-xl border-l-8 border-green-400 transition-all hover:scale-105 duration-300"
                            >
                                <div className="card-body">
                                    <div className="flex items-center gap-2">
                                        <div className="avatar"><div className="w-10 rounded-full bg-green-300 text-center pt-2">😊</div></div>
                                        <div><h3 className="font-bold">{t.name}</h3><p className="text-xs">{t.location}</p></div>
                                    </div>
                                    <p className="py-2 italic">"{t.comment}"</p>
                                    <div className="rating">
                                        {[...Array(5)].map((_, i) => (
                                            <input key={i} type="radio" name={`rating-${t.id}`} className="mask mask-star-2 bg-yellow-500" checked={i < t.rating} disabled readOnly />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ========== SECOND BOOKING FORM (same as hero) ========== */}
            <section id="second-booking" className="py-16 px-6 bg-gradient-to-b from-yellow-100 to-green-100">
                <div className="max-w-4xl mx-auto" data-aos="fade-up">
                    <BookingForm title="📋 পুনরায় অর্ডার ফর্ম - আপনার পছন্দের আম এখনই প্রি-বুক করুন" btnText="সংরক্ষণ করুন & অর্ডার জমা দিন" />
                    <p className="text-center text-sm text-gray-500 mt-6">
                        প্রি-অর্ডার করার পর আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব। ডেলিভারি চার্জ অর্ডারের উপর নির্ভরশীল।
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Home;