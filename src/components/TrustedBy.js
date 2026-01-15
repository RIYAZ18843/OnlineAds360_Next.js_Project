import React from 'react';

const TrustedBy = () => {
    return (
        <section className="bg-[#111827] py-8 border-t border-gray-800 relative z-30">
            <div className="container mx-auto px-6 md:px-12 lg:px-20 xl:px-[140px]">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Avatars and Text Group */}
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            <img className="w-10 h-10 rounded-full border-2 border-[#111827]" src="https://i.pravatar.cc/100?img=1" alt="User" />
                            <img className="w-10 h-10 rounded-full border-2 border-[#111827]" src="https://i.pravatar.cc/100?img=2" alt="User" />
                            <img className="w-10 h-10 rounded-full border-2 border-[#111827]" src="https://i.pravatar.cc/100?img=3" alt="User" />
                            <img className="w-10 h-10 rounded-full border-2 border-[#111827]" src="https://i.pravatar.cc/100?img=4" alt="User" />
                        </div>
                        <p className="text-gray-300 text-[15px] font-medium">
                            Trusted by <span className="text-blue-500 font-bold">15,000+ businesses</span> worldwide to manage and grow their operations
                        </p>
                    </div>

                    {/* Link */}
                    <a href="#" className="flex items-center text-blue-500 font-semibold hover:text-blue-400 transition-colors text-[15px]">
                        Tour by Industry
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
