import React from 'react';

const TrustedBy = () => {
    return (
        <section className="bg-[#111827] pt-12 md:pt-16 pb-12 md:pb-16 relative z-40 mt-[-60px] md:mt-[-100px] lg:mt-[-135px]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
                <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-6 sm:gap-0">
                    {/* Avatars and Text Group */}
                    <div className="flex flex-col min-[450px]:flex-row items-center gap-4 md:gap-8 lg:gap-10">
                        {/* Avatars at the absolute starting point of the container */}
                        <div className="flex -space-x-3 md:-space-x-3.5 flex-shrink-0">
                            <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[2.5px] border-[#111827] object-cover shadow-lg" src="https://i.pravatar.cc/100?img=12" alt="Reviewer" />
                            <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[2.5px] border-[#111827] object-cover shadow-lg" src="https://i.pravatar.cc/100?img=11" alt="Reviewer" />
                            <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[2.5px] border-[#111827] object-cover shadow-lg" src="https://i.pravatar.cc/100?img=13" alt="Reviewer" />
                            <img className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[2.5px] border-[#111827] object-cover shadow-lg" src="https://i.pravatar.cc/100?img=16" alt="Reviewer" />
                        </div>

                        {/* Text: Removed whitespace-nowrap for mobile flexibility, optimized sizes for all screens */}
                        <p className="text-white text-[15px] min-[450px]:text-[16px] md:text-[19px] lg:text-[21px] font-bold text-center min-[450px]:text-left leading-tight sm:leading-none">
                            Trusted by <span className="text-[#2563eb] font-extrabold tracking-tight">15,000+ businesses</span> worldwide to manage and grow their operations
                        </p>
                    </div>

                    {/* Link at the far end of the line (visible on small mobile+ and desktop) */}
                    <a href="#" className="flex items-center text-[#2563eb] font-bold hover:text-blue-400 transition-colors text-[16px] md:text-[18px] lg:text-[19px] whitespace-nowrap group sm:ml-4">
                        Tour by industry
                        <svg className="w-5 h-5 ml-2.5 transform transition-transform group-hover:translate-x-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
