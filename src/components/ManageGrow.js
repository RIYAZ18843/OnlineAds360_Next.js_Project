"use client";

import React from 'react';

const ManageGrow = () => {
    return (
        <section className="bg-white py-20 md:py-28 font-sans">
            <div className="max-w-4xl mx-auto px-4 text-center">

                {/* Headline */}
                <h2 className="text-[32px] sm:text-[42px] md:text-[52px] font-bold text-[#111827] tracking-tight mb-8 leading-[1.15]">
                    Get everything you need to <br className="hidden md:block" />
                    <span className="text-[#2563eb]">manage and grow</span> your business.
                </h2>

                {/* Button */}
                <div className="flex flex-col items-center justify-center gap-4 mb-4">
                    <button className="px-10 py-3.5 bg-[#2563eb] hover:bg-blue-700 text-white text-[17px] font-bold rounded-md shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] transition-all duration-300 transform hover:-translate-y-0.5">
                        Plans & Pricing
                    </button>
                    <p className="text-gray-500 text-[13px] font-medium tracking-wide">
                        Plus, get a free trial. No credit card required.
                    </p>
                </div>

                {/* Social Proof & Ratings */}
                <div className="flex flex-col items-center justify-center gap-8 mt-10">
                    <div className="flex items-center gap-3">
                        {/* Facebook Icon */}
                        <div className="w-6 h-6 bg-[#1877F2] rounded-[3px] flex items-center justify-center">
                            <span className="text-white font-bold text-sm leading-none mt-1">f</span>
                        </div>
                        {/* Google Icon */}
                        <div className="w-6 h-6 bg-[#DB4437] rounded-[3px] flex items-center justify-center">
                            <span className="text-white font-bold text-sm leading-none">G</span>
                        </div>

                        <div className="flex items-center gap-1.5 ml-1">
                            <span className="text-[#111827] font-bold text-sm">4.6</span>
                            <div className="flex gap-[1px]">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} className="w-4 h-4 text-[#FFB900] fill-current" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-gray-500 text-xs font-medium ml-1">(1,130)</span>
                        </div>
                    </div>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mt-2 opacity-60 grayscale">
                        <span className="text-gray-400 font-bold text-lg font-sans">Capterra</span>
                        <span className="text-gray-400 font-bold text-lg font-sans">GetApp</span>
                        <span className="text-gray-400 font-bold text-lg font-sans">Software Advice</span>
                        <span className="text-gray-400 font-bold text-lg font-sans">Top Rated</span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ManageGrow;
