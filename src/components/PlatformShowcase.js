import React from 'react';

const PlatformShowcase = () => {
    return (
        <section className="relative bg-[#ffffff] pt-12 md:pt-24 pb-0 overflow-visible">
            <div className="max-w-[1440px] mx-auto px-6 relative flex justify-center">
                {/* Subtle Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-blue-50/40 blur-[100px] rounded-full -z-10"></div>

                <div className="relative w-full flex flex-col lg:flex-row items-center lg:items-end justify-center gap-0 mt-8 md:mt-16">
                    {/* Dashboard Mockup Area */}
                    <div className="relative w-full lg:w-[70%] z-10 lg:-mr-[10%] mb-12 lg:mb-0">
                        <div className="relative">
                            <img
                                src="/img.png"
                                alt="OnlineAds Dashboard"
                                className="w-full h-auto rounded-xl md:rounded-[40px] shadow-2xl"
                            />

                            {/* Rating badge is baked into img.png - No HTML overlay to avoid duplication */}
                        </div>
                    </div>

                    {/* Man Illustration Area - Raised significantly to match reference */}
                    <div className="w-[95%] sm:w-[60%] lg:w-[48%] relative z-30 flex justify-center lg:justify-start lg:ml-[-5%] mt-[-40px] lg:mt-0 xl:mr-[-100px]">
                        <div className="relative w-full">
                            <img
                                src="/hero-man.png"
                                alt="Professional Expert"
                                className="w-full h-auto max-h-[850px] lg:max-h-[1000px] object-contain drop-shadow-2xl scale-110 md:scale-120 lg:scale-[1.12] -translate-y-6 md:-translate-y-12 lg:-translate-y-16"
                            />

                            {/* Floating HTML badges removed as per user request to eliminate "AI-related" overlays */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlatformShowcase;
