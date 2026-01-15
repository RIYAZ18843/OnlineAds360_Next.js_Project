import React from 'react';

const PlatformShowcase = () => {
    return (
        <section className="relative bg-white pt-10 md:pt-20 pb-0 overflow-visible z-10">
            <div className="max-w-[1400px] mx-auto px-6 relative flex justify-center">
                {/* Background Glow */}
                <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1000px] h-[600px] md:h-[1000px] bg-blue-50/30 blur-[80px] md:blur-[150px] rounded-full -z-10"></div>

                <div className="relative w-full flex flex-col lg:flex-row items-center lg:items-end justify-center lg:justify-between gap-0 z-20">
                    {/* Dashboard Mockup */}
                    <div className="w-full lg:w-[70%] relative transition-transform duration-700 hover:scale-[1.005] lg:ml-[-50px]">
                        <img
                            src="/dashboard-mockup.png"
                            alt="OnlineAds 360 Dashboard"
                            className="w-full h-auto object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.12)] rounded-2xl md:rounded-3xl"
                        />
                    </div>

                    {/* Man Illustration */}
                    <div className="w-[85%] sm:w-[65%] lg:w-[48%] relative flex justify-center lg:justify-start lg:ml-[-18%] mt-8 lg:mt-0 transition-transform duration-700 hover:translate-x-1">
                        <img
                            src="/hero-man.png"
                            alt="Professional Illustration"
                            className="w-full h-auto lg:h-[780px] object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlatformShowcase;