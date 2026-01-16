"use client";

import React from 'react';

const IndustryShowcase = () => {
    return (
        <section className="bg-white py-16 md:py-24 border-t border-b border-[#e2e8f0]">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                {/* Heading */}
                <div className="text-center w-full max-w-full mx-auto mb-16">
                    <h2 className="text-[32px] sm:text-[40px] md:text-[44px] font-bold text-[#111827] tracking-tight">
                        See how OnlineAds 360® works for your business.
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 max-w-6xl mx-auto mb-16">

                    {/* Card 1: Hairdresser/Salon */}
                    <div className="relative w-full md:w-1/3 group">
                        {/* Main Image - Shadow and Badges removed */}
                        <div className="relative rounded-[28px] overflow-hidden aspect-[4/3]">
                            <img
                                src="/industry-hairdresser.png"
                                alt="Beauty and Salon Business"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Card 2: Retail/Shop - Offset downwards further */}
                    <div className="relative w-full md:w-1/3 group md:translate-y-16">
                        {/* Main Image - Shadow and Badges removed */}
                        <div className="relative rounded-[28px] overflow-hidden aspect-[4/3]">
                            <img
                                src="/industry-man-shop.png"
                                alt="Retail and Shop Business"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Card 3: Construction/Trades */}
                    <div className="relative w-full md:w-1/3 group">
                        {/* Main Image - Shadow and Badges removed */}
                        <div className="relative rounded-[28px] overflow-hidden aspect-[4/3]">
                            <img
                                src="/industry-construction.png"
                                alt="Construction and Trade Business"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                </div>

                {/* Bottom CTA Button */}
                <div className="text-center mt-12 md:mt-24">
                    <button className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-[#2563eb] text-[#2563eb] font-extrabold rounded-lg text-sm hover:bg-blue-50 transition-colors duration-300">
                        Find your industry
                    </button>
                </div>
            </div>
        </section>
    );
};

export default IndustryShowcase;
