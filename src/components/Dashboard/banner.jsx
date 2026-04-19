import React, { useState } from 'react';

const SparkleIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2 L22.5 17.5 L38 20 L22.5 22.5 L20 38 L17.5 22.5 L2 20 L17.5 17.5 Z" fill="rgba(255,255,255,0.25)" />
  </svg>
);
const banner = () => {
    const [visible, setVisible] = useState(true);

  if (!visible) return null;
    return (
        <div className="relative overflow-hidden rounded-2xl flex items-center px-7 my-3 mx-5 py-5 bg-gradient-to-br from-[#2B3FDE] via-[#3B4FEE] to-[#4B5FFF] min-h-[90px]">
      {/* Decorative sparkles */}
      <SparkleIcon className="absolute right-28 top-2 w-12 h-12 animate-pulse pointer-events-none opacity-40" />
      <SparkleIcon className="absolute right-12 top-4 w-20 h-20 animate-pulse pointer-events-none opacity-50 delay-150" />
      <SparkleIcon className="absolute right-6 bottom-1 w-10 h-10 animate-pulse pointer-events-none opacity-30 delay-300" />

      {/* Content */}
      <div className="flex flex-col gap-3 z-10 flex-1 pr-10">
        <p className="text-xs font-normal tracking-[0.18em] uppercase text-blue-200">
          Welcome, Niloy
        </p>
        <h2 className="text-white font-medium text-xl leading-snug">
          Sharpen Your Skills With<br />Professional Online Courses
        </h2>
        <button className="group flex items-center gap-2 w-fit rounded-full px-2 py-1 text-[12px] font-semibold bg-white text-[#2B3FDE] hover:bg-opacity-90 transition-all duration-200">
          Join Now
          <span className="flex items-center justify-center rounded-full w-5 h-5 bg-[#2B3FDE] group-hover:bg-[#1a2ecc] transition-colors duration-200">
            <svg className="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6.5 3l3 3-3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </button>
      </div>

      {/* Close button */}
      <button
        onClick={() => setVisible(false)}
        className="absolute top-3 right-4 text-white opacity-80 hover:opacity-100 transition-opacity z-20"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M1 1l12 12M13 1L1 13" stroke="white" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
    );
};

export default banner;