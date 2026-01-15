import React from 'react';

const EmailMarketingFeature = () => {
    return (
        <section className="relative bg-white py-12 md:py-20 overflow-hidden">
            <div className="w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Side - Content */}
                    <div className="space-y-6 px-6 md:px-12 lg:pl-20 xl:pl-32 order-2 lg:order-1">
                        {/* Label */}
                        <p className="text-[#1d4ed8] font-bold text-[13px] md:text-[14px] tracking-wider uppercase">
                            EMAIL MARKETING
                        </p>

                        {/* Headline */}
                        <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-extrabold leading-[1.1] text-[#1e293b]">
                            Send automated emails
                        </h2>

                        {/* Description */}
                        <p className="text-[17px] md:text-[18px] lg:text-[20px] text-[#64748b] leading-relaxed">
                            Create stunning email campaigns and automate your marketing. Nurture leads and drive conversions on autopilot.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row items-start gap-4 pt-4">
                            <button className="w-full sm:w-auto px-8 py-4 bg-[#1d4ed8] text-white text-[16px] font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-all hover:scale-105">
                                Learn More
                            </button>
                            <button className="w-full sm:w-auto px-8 py-4 text-[#1d4ed8] text-[16px] font-bold flex items-center justify-center hover:underline transition-all">
                                View Plans
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* Right Side - Image */}
                    <div className="relative px-6 lg:pr-10 xl:pr-20 order-1 lg:order-2">
                        <img
                            src="/email-marketing-feature.png"
                            alt="Email Marketing Automation Flow"
                            className="w-full h-auto object-contain drop-shadow-2xl max-w-2xl mx-auto lg:max-w-none"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
};

export default EmailMarketingFeature;
