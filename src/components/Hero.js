import React from 'react';

const Hero = () => {
    return (
        <section className="relative pt-12 md:pt-24 pb-0 overflow-hidden hero-custom-gradient">
            <div className="flex flex-col items-center justify-center px-6 md:px-12 lg:px-20 xl:pl-[140px] xl:pr-[151px] text-center relative">
                {/* Label */}
                <p className="text-[#4f46e5] font-bold text-[10px] md:text-[11px] tracking-[0.15em] uppercase mb-8 md:mb-10">
                    #1 BUSINESS PLATFORM FOR ENTREPRENEURS
                </p>

                {/* Headline */}
                <h1 className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[72px] xl:text-[84px] font-extrabold leading-[1.1] mb-8 tracking-tight max-w-5xl">
                    <span className="text-[#334155]">Get everything you need to</span> <br className="hidden sm:block" />
                    <span className="text-[#1e293b]">manage and grow your</span> <br className="hidden sm:block" />
                    <span className="text-[#1d4ed8]">business</span>
                </h1>

                {/* Subtext */}
                <p className="text-[16px] md:text-[19px] lg:text-[22px] text-[#475569] max-w-2xl mx-auto mb-10 md:mb-14 leading-relaxed font-medium px-4 md:px-0">
                    Transform your business operations with our all-in-one platform. From
                    websites to marketing automation, we've got everything covered.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 md:mb-20 w-full sm:w-auto px-4 md:px-0">
                    <button className="w-full sm:w-auto px-8 md:px-12 py-[18px] md:py-[22px] bg-[#1d4ed8] text-white text-[16px] md:text-[18px] font-bold rounded-lg btn-shadow hover:bg-blue-700 transition-all hover:scale-105">
                        Get Started Free
                    </button>
                    <button className="w-full sm:w-auto px-8 md:px-12 py-[16px] md:py-[20px] border-2 border-slate-200 text-[#1e293b] text-[16px] md:text-[18px] font-bold rounded-lg flex items-center justify-center hover:bg-slate-50 transition-all">
                        <svg className="w-5 h-5 md:w-6 md:h-6 mr-3 text-[#1d4ed8]" fill="currentColor" viewBox="0 0 20 20">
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
