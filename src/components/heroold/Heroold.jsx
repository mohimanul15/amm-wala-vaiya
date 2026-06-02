import React from 'react';

const Heroold = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-5 py-12 md:py-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-lime-50">
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left side - Branding */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center lg:text-left order-2 lg:order-1"
                >
                    <div className="inline-block bg-yellow-200/60 rounded-full px-4 py-1 text-sm font-semibold text-green-800 mb-3 backdrop-blur-sm">
                        <FaLeaf className="inline text-green-600 mr-1" /> সরাসরি বাগান থেকে
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                        <span className="text-green-700">আমওয়ালা</span>
                        <span className="text-amber-600"> ভাইয়া</span>
                    </h1>
                    <p className="text-2xl md:text-3xl font-semibold text-amber-700 mt-4">প্রিমিয়াম মানের দেশি আম</p>
                    <div className="divider w-24 bg-yellow-500 h-1 mx-auto lg:mx-0 my-5 rounded-full"></div>
                    <p className="text-gray-700 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                        তাজা, রাসায়নিকমুক্ত ও সুগন্ধি আমের প্রি-অর্ডার এখনই করুন। রাজশাহী, চুয়াডাঙ্গা, নওগাঁর সেরা জাত সরাসরি您的 দোরগোড়ায়।
                    </p>
                    <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
                        <div className="badge badge-lg bg-green-100 border-2 border-green-400 p-4 text-green-800">
                            <FaCheckCircle className="mr-2 text-green-600" /> ১০০% রেকমেন্ডেড
                        </div>
                        <div className="badge badge-lg bg-yellow-100 border-2 border-yellow-500 p-4 text-amber-700">
                            <FaStar className="mr-2 text-yellow-500" /> ৬+ গ্রাহক রিভিউ
                        </div>
                    </div>
                    <div className="mt-6 flex gap-5 text-sm text-gray-600 justify-center lg:justify-start">
                        <span><FaTruck className="inline text-amber-600 mr-1" /> সারা দেশ ডেলিভারি</span>
                        <span><FaLeaf className="inline text-green-600 mr-1" /> কেমিক্যাল ফ্রি</span>
                    </div>
                </motion.div>

                {/* Right side - Booking Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="order-1 lg:order-2 w-full max-w-md mx-auto lg:mx-0"
                >
                    <BookingForm title="🍋 অর্ডার ফর্ম (প্রি-বুকিং)" btnText="প্রি-অর্ডার নিশ্চিত করুন" />
                </motion.div>
            </div>
        </section>
    );
};

export default Heroold;