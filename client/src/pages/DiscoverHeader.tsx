import React from "react";
import { FiSearch } from "react-icons/fi";

const DiscoverHeader: React.FC = () => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-green-800 via-green-900 to-black text-white">
      {/* Decorative radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center py-24 md:py-32 px-4 text-center animate-fadeIn">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold max-w-3xl leading-tight tracking-tight drop-shadow-md">
          Find Your Perfect Pet Companion
        </h1>

        <p className="text-base sm:text-lg md:text-xl mt-6 max-w-xl leading-relaxed text-green-100/90 drop-shadow-sm">
          Browse thousands of pets waiting for a loving home. Search by breed,
          location, or type to find your match today.
        </p>

        {/* Search Bar */}
        <div
          className="relative w-full max-w-xl mt-8 group animate-slideUp"
          role="search"
        >
          <FiSearch className="absolute top-1/2 left-4 -translate-y-1/2 text-green-800 text-xl group-focus-within:text-green-900 transition-colors" />
          <input
            type="search"
            aria-label="Search pets by breed, city, or type"
            placeholder="Search by breed, city, or type..."
            className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/80 backdrop-blur-md text-green-900 placeholder-green-700 shadow-lg focus:outline-none focus:ring-4 focus:ring-green-300/50 transition-all duration-200 hover:shadow-xl"
          />
        </div>
      </div>

      {/* Decorative Wavy Bottom */}
      <svg
        className="absolute bottom-[-1px] left-0 w-full"
        viewBox="0 0 1440 100"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          fill="#F8F8F8"
          d="M0,64 C360,120 1080,0 1440,64 L1440,100 L0,100 Z"
        />
      </svg>
    </header>
  );
};

export default DiscoverHeader;
