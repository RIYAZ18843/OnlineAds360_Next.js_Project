import React from 'react';

const ManageGrow = () => {
    return (
        <section className="bg-[#f8fafc] py-16 md:py-24 border-t border-gray-100">
            <div className="container mx-auto px-6 text-center">

                {/* Headline */}
                <div className="max-w-4xl mx-auto mb-10">
                    <h2 className="text-[32px] sm:text-[40px] md:text-[54px] font-[900] text-[#111827] leading-[1.1] tracking-tight">
                        Get everything you need to <br className="hidden md:block" />
                        <span className="text-[#2563eb]">manage and grow</span> your business.
                    </h2>
                </div>

                {/* CTA Button */}
                <div className="flex justify-center mb-6">
                    <button className="w-full sm:w-auto bg-[#2563eb] text-white text-[17px] font-bold px-12 py-5 rounded-[8px] shadow-lg hover:bg-blue-700 transition-all hover:scale-105">
                        Plans & Pricing
                    </button>
                </div>

                {/* Subtext */}
                <p className="text-[#64748b] text-[14px] md:text-[15px] font-semibold mb-12">
                    Plus, get a free trial. No credit card required.
                </p>

                {/* Social Proof & Ratings */}
                <div className="flex flex-col items-center">
                    {/* Rating Row */}
                    <div className="flex items-center space-x-2 mb-10">
                        {/* Facebook Icon */}
                        <div className="w-5 h-5 bg-[#1877F2] rounded-sm flex items-center justify-center text-white font-bold text-[10px]">
                            f
                        </div>
                        {/* Google Icon */}
                        <div className="w-5 h-5 bg-white border border-gray-200 rounded-sm flex items-center justify-center shadow-sm">
                            <span className="text-[10px] font-bold text-[#4285F4]">G</span>
                        </div>

                        {/* Rating Text */}
                        <span className="text-[#111827] font-bold text-[15px] md:text-[16px] ml-1">4.6</span>

                        {/* Stars */}
                        <div className="flex text-[#fbbf24] ml-1">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            ))}
                        </div>

                        <span className="text-[#64748b] text-[13px] md:text-[14px] ml-1">(1,130)</span>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default ManageGrow;
