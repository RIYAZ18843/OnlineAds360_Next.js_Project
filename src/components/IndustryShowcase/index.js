import React from 'react';

const IndustryShowcase = () => {
    return (
        <section className="bg-white py-16 md:py-28 overflow-visible">
            <div className="container mx-auto px-4">
                {/* Heading */}
                <div className="text-center mb-16 md:mb-24">
                    <h2 className="text-[32px] sm:text-[36px] md:text-[46px] font-[900] text-[#111827] tracking-tight leading-tight px-4">
                        See how Marketing 360<sup>&reg;</sup> works for your business.
                    </h2>
                </div>

                {/* Industry Cards Grid */}
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-14 max-w-[1300px] mx-auto mb-16 md:mb-20 px-6">
                    {/* Left Card: Hairdresser (Composite) */}
                    <div className="flex-shrink-0 w-full lg:w-auto flex justify-center">
                        <img
                            src="/industry-hairdresser.png"
                            alt="Hairdresser"
                            className="w-full h-auto max-w-[340px] md:max-w-[400px] shadow-lg lg:shadow-none rounded-[32px] lg:rounded-none"
                        />
                    </div>

                    {/* Middle Card: Coded to match side composites */}
                    <div className="relative flex-shrink-0 w-full lg:w-auto flex justify-center">
                        <div className="max-w-[260px] md:max-w-[300px] relative">
                            {/* Card Image Wrapper */}
                            <div className="rounded-[32px] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
                                <img
                                    src="/industry-man-shop.png"
                                    alt="Retail Shop"
                                    className="w-full h-auto object-cover scale-105"
                                />
                            </div>
                            {/* Blue Storefront Icon Box */}
                            <div className="absolute bottom-[-15px] right-[-15px] bg-white p-4.5 md:p-5 rounded-[20px] shadow-[0_10px_35px_rgba(0,0,0,0.15)] z-10">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                    <polyline points="9 22 9 12 15 12 15 22" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Right Card: Construction (Composite) */}
                    <div className="flex-shrink-0 w-full lg:w-auto flex justify-center">
                        <img
                            src="/industry-construction.png"
                            alt="Construction"
                            className="w-full h-auto max-w-[340px] md:max-w-[400px] shadow-lg lg:shadow-none rounded-[32px] lg:rounded-none"
                        />
                    </div>
                </div>

                {/* Bottom CTA */}
                <div className="flex justify-center mt-8 md:mt-12 px-6">
                    <button className="w-full sm:w-auto px-12 py-3.5 border-2 border-[#2563eb] text-[#2563eb] font-bold text-[16px] rounded-[10px] hover:bg-[#2563eb] hover:text-white transition-all duration-300">
                        Find your industry
                    </button>
                </div>
            </div>
        </section>
    );
};

export default IndustryShowcase;
