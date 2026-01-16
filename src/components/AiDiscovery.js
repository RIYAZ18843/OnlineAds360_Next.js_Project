"use client";

import React from 'react';

const AiDiscovery = () => {
    return (
        <section className="bg-gradient-to-b from-[#f8fafc] to-white py-20 md:py-32 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-4 md:px-8">
                {/* Main Heading */}
                <div className="text-center w-full mx-auto mb-16 md:mb-24 relative z-10">
                    <h2 className="text-[36px] sm:text-[48px] md:text-[64px] font-[900] text-[#0f172a] leading-[1.1] tracking-tight">
                        Get discovered on the top AI platforms <br className="block" />
                        like <span className="text-[#2563eb] relative inline-block mx-2">
                            Chatgpt
                            <svg className="absolute w-full h-[6px] -bottom-1 left-0 text-[#2563eb]" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                            </svg>
                        </span>
                    </h2>
                </div>

                {/* Cards Container with Connecting Lines */}
                <div className="relative max-w-7xl mx-auto mb-20 md:mb-28">
                    {/* Connecting Dotted Line Background */}
                    <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 hidden lg:block -z-0">
                        <svg className="w-full h-20" preserveAspectRatio="none">
                            <path
                                d="M0,40 C200,10 400,70 600,40 S800,10 1200,40"
                                fill="none"
                                stroke="#cbd5e1"
                                strokeWidth="2"
                                strokeDasharray="6 6"
                                className="opacity-60"
                            />
                        </svg>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center relative z-10 px-4 md:px-0">
                        {/* Left Card: AI Text Generator */}
                        <div className="transform hover:-translate-y-1 transition-transform duration-300">
                            <img
                                src="/div (9).png"
                                alt="AI Text Generator"
                                className="w-full h-auto rounded-2xl"
                            />
                        </div>

                        {/* Center Card: Website Preview */}
                        <div className="transform scale-105 z-20 hover:-translate-y-1 transition-transform duration-300">
                            <img
                                src="/div (10).png"
                                alt="Professional Landscaping Website"
                                className="w-full h-auto rounded-2xl object-contain"
                            />
                        </div>

                        {/* Right Card: AI Search Result */}
                        <div className="transform hover:-translate-y-1 transition-transform duration-300">
                            <img
                                src="/div (11).png"
                                alt="AI Search Result"
                                className="w-full h-auto rounded-2xl"
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <p className="text-lg md:text-xl text-gray-600 font-medium leading-relaxed mb-4">
                        Optimize for the future of AI-driven search. <span className="text-gray-900 font-bold">OnlineAds360</span> automatically helps your business get found in AI-generated responses by:
                    </p>
                </div>

                {/* Feature Boxes */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
                    {[
                        "Keeping your business information consistent and up to date across the web",
                        "Adding schema markup to your website for better search and AI visibility",
                        "Claiming and optimizing your business listings across top directories"
                    ].map((feature, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-center hover:shadow-md transition-shadow">
                            <p className="text-gray-600 font-medium leading-relaxed">
                                {feature}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="text-center">
                    <button className="bg-[#2563eb] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 ring-4 ring-blue-50 transition-all hover:-translate-y-1">
                        Plans & Pricing
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AiDiscovery;
