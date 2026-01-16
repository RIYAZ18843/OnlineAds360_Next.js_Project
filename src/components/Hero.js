import React from 'react';

const Hero = () => {
    return (
        <section
            className="relative pt-16 md:pt-24 pb-24 overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #EFF6FF 0%, #FAF5FF 35.36%, #F0FDF4 70.71%)'
            }}
        >

            <div className="flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 xl:pl-[140px] xl:pr-[151px] text-center relative z-10">
                {/* Label */}
                <p className="text-[#2563eb] font-bold text-[11px] md:text-[12px] tracking-[0.1em] uppercase mb-6 md:mb-8 font-sans">
                    #1 BUSINESS PLATFORM FOR ENTREPRENEURS
                </p>

                {/* Headline */}
                <h1 className="text-[40px] sm:text-[54px] md:text-[72px] lg:text-[80px] xl:text-[88px] font-[900] leading-[1.1] mb-8 tracking-tight max-w-[1200px] text-[#2d3a52]">
                    Get everything you need to <br className="hidden md:block" />
                    <span className="text-[#2563eb]">manage and grow your <br className="hidden md:block" /> business</span>
                </h1>

                {/* Subtext */}
                <p className="text-[17px] md:text-[20px] lg:text-[21px] text-[#475569] max-w-3xl mx-auto mb-10 md:mb-12 leading-relaxed font-medium px-4 md:px-0">
                    Transform your business operations with our all-in-one platform. From
                    websites to marketing automation, we've got everything covered.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 w-full sm:w-auto px-4 md:px-0">
                    <button className="w-full sm:w-auto px-10 md:px-12 py-[16px] md:py-[18px] bg-[#2563eb] text-white text-[16px] md:text-[18px] font-bold rounded-[8px] shadow-lg hover:bg-blue-700 transition-all hover:-translate-y-0.5">
                        Get Started Free
                    </button>
                    <button className="w-full sm:w-auto px-10 md:px-12 py-[16px] md:py-[18px] border-2 border-[#e2e8f0] text-[#1e293b] text-[16px] md:text-[18px] font-bold rounded-[8px] flex items-center justify-center hover:bg-white hover:border-[#cbd5e1] hover:shadow-sm transition-all bg-white">
                        <svg className="w-5 h-5 md:w-6 md:h-6 mr-3 text-[#1e293b]" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Watch Demo
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
