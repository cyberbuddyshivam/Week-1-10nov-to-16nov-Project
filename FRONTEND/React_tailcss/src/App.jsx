import React, { useState } from "react";

// We can define our SVG icons as simple React components
// This keeps our JSX clean and avoids extra dependencies.

// Icon for the hamburger menu
const MenuIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 6h16M4 12h16m-7 6h7"
    />
  </svg>
);

// Icon for the "X" (close) button
const CloseIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

// Icon for the User Profile
const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-8 w-8"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

// ===== 1. Navbar Component =====
// This component is fully responsive.
const Navbar = () => {
  // State to manage the mobile menu's open/closed status
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black text-white p-4 border-t-4 border-red-600">
      <div className="container mx-auto flex justify-between items-center">
        {/* Left Side: Logo and Desktop Links */}
        <div className="flex items-center space-x-6">
          {/* Logo */}
          <div className="text-2xl font-bold">
            <a href="/">LOGO</a>
          </div>

          {/* Desktop Links (Hidden on mobile) */}
          <div className="hidden md:flex space-x-6">
            <a
              href="#events"
              className="hover:text-red-500 transition duration-300"
            >
              EVENTS
            </a>
            <a
              href="#sponsors"
              className="hover:text-red-500 transition duration-300"
            >
              SPONSORS
            </a>
            <a
              href="#committees"
              className="hover:text-red-500 transition duration-300"
            >
              COMMITTEES
            </a>
          </div>
        </div>

        {/* Right Side: Desktop Links and Mobile Menu Button */}
        <div className="flex items-center space-x-6">
          {/* Desktop "How It Works?" and User Icon (Hidden on mobile) */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href="#how"
              className="hover:text-red-500 transition duration-300"
            >
              HOW IT WORKS?
            </a>
            <a
              href="#profile"
              className="hover:text-red-500 transition duration-300"
            >
              <UserIcon />
            </a>
          </div>

          {/* Mobile Menu Button (Hamburger) (Hidden on desktop) */}
          <button
            className="md:hidden z-20" // z-20 to ensure it's on top of other content
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* --- Mobile Menu (Dropdown) --- */}
      {/* This section is shown/hidden based on the 'isOpen' state.
        It's positioned absolutely to overlay the content below.
      */}
      <div
        className={`md:hidden absolute top-0 left-0 w-full h-screen bg-black z-10 
                     transform ${
                       isOpen ? "translate-x-0" : "-translate-x-full"
                     } 
                     transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 text-2xl">
          <a
            href="#events"
            className="hover:text-red-500"
            onClick={() => setIsOpen(false)}
          >
            EVENTS
          </a>
          <a
            href="#sponsors"
            className="hover:text-red-500"
            onClick={() => setIsOpen(false)}
          >
            SPONSORS
          </a>
          <a
            href="#committees"
            className="hover:text-red-500"
            onClick={() => setIsOpen(false)}
          >
            COMMITTEES
          </a>
          <a
            href="#how"
            className="hover:text-red-500"
            onClick={() => setIsOpen(false)}
          >
            HOW IT WORKS?
          </a>
          <a
            href="#profile"
            className="hover:text-red-500"
            onClick={() => setIsOpen(false)}
          >
            PROFILE
          </a>
        </div>
      </div>
    </nav>
  );
};

// ===== 2. Hero Section Component =====
// This is the main section with the video placeholder and buttons.
const Hero = () => {
  return (
    <section className="bg-black text-white text-center py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Placeholder for the "Shaking Hands Video" */}
        <div
          className="w-full max-w-3xl mx-auto h-64 md:h-96 flex items-center justify-center 
                        border-2 border-dashed border-gray-700 rounded-lg bg-gray-900/50"
        >
          <span className="text-gray-500 text-2xl font-semibold">
            SHAKING HANDS VIDEO
          </span>
        </div>

        <p className="text-xl md:text-2xl text-gray-300 mt-6">
          EVENTS X SPONSORS
        </p>

        {/* Button Container */}
        <div
          className="mt-10 flex flex-col md:flex-row justify-center items-center 
                        space-y-4 md:space-y-0 md:space-x-6"
        >
          <a
            href="#committee"
            className="bg-red-600 text-white font-bold py-4 px-12 rounded-md text-lg
                       transition-all duration-300 ease-in-out 
                       hover:scale-105 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/50
                       w-3/4 md:w-auto"
          >
            WE ARE A COMMITTEE
          </a>
          <a
            href="#sponsor"
            className="bg-red-600 text-white font-bold py-4 px-12 rounded-md text-lg
                       transition-all duration-300 ease-in-out
                       hover:scale-105 hover:bg-red-700 hover:shadow-lg hover:shadow-red-500/50
                       w-3/4 md:w-auto"
          >
            I AM A SPONSOR
          </a>
        </div>
      </div>
    </section>
  );
};



// ===== 3. Logo Slider Component =====
// This component is reusable for both colleges and brands.
// It includes an inline <style> tag to create the seamless sliding animation.
const LogoSlider = ({ title }) => {
  // An array of 16 items to ensure the loop is seamless
  const logos = [
    "COLLEGE 1",
    "COLLEGE 2",
    "COLLEGE 3",
    "COLLEGE 4",
    "COLLEGE 5",
    "COLLEGE 6",
    "COLLEGE 7",
    "COLLEGE 8",
    "BRAND A",
    "BRAND B",
    "BRAND C",
    "BRAND D",
    "BRAND E",
    "BRAND F",
    "BRAND G",
    "BRAND H",
  ];

  return (
    <section>
      {/* This <style> tag defines the scrolling animation.
        We do this inline because we can't edit tailwind.config.js.
      */}
      <style>
        {`
          @keyframes infinite-scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-100%); }
          }
          
          .animate-infinite-scroll {
            animation: infinite-scroll 40s linear infinite;
          }
        `}
      </style>

      {/* Red Title Bar */}
      <div className="bg-red-600 py-4">
        <div className="container mx-auto flex items-center justify-center space-x-4">
          <span className="h-px w-16 bg-white opacity-50"></span>
          <h2 className="text-white text-xl md:text-2xl font-bold text-center">
            {title}
          </h2>
          <span className="h-px w-16 bg-white opacity-50"></span>
        </div>
      </div>

      {/* Black Logo Area with Scroller */}
      {/* 'overflow-hidden' clips the content, 'relative' is for positioning */}
      <div className="bg-black py-12 overflow-hidden relative">
        {/* This 'flex' container holds two copies of the logos for a seamless loop */}
        <div className="flex w-max animate-infinite-scroll">
          {/* First copy of logos */}
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-40 h-40 md:w-48 md:h-48 bg-white rounded-2xl 
                                     flex items-center justify-center mx-4"
            >
              <span className="text-black text-lg font-semibold">{logo}</span>
            </div>
          ))}

          {/* Second copy of logos (for the seamless loop) */}
          {logos.map((logo, index) => (
            <div
              key={`dup-${index}`}
              className="flex-shrink-0 w-40 h-40 md:w-48 md:h-48 bg-white rounded-2xl 
                                             flex items-center justify-center mx-4"
            >
              <span className="text-black text-lg font-semibold">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===== 4. Footer Component =====
// The final red section at the bottom.
const Footer = () => {
  return (
    <footer className="bg-red-600 text-white py-12">
      <div className="container mx-auto px-6 md:px-12">
        <h3 className="text-2xl md:text-3xl font-bold mb-6">Contact Details</h3>
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {/* Left Column */}
          <div className="space-y-3">
            <a href="#social1" className="flex items-center space-x-2 group">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="group-hover:underline">Social media 1</span>
            </a>
            <a href="#social2" className="flex items-center space-x-2 group">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="group-hover:underline">Social media 2</span>
            </a>
            <a href="#email" className="flex items-center space-x-2 group">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="group-hover:underline">
                contact@eventsponsor.com
              </span>
            </a>
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <a href="#social3" className="flex items-center space-x-2 group">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="group-hover:underline">Social media 3</span>
            </a>
            <a href="#social4" className="flex items-center space-x-2 group">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="group-hover:underline">Social media 4</span>
            </a>
            <a href="#phone" className="flex items-center space-x-2 group">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="group-hover:underline">+91 12345 67890</span>
            </a>
          </div>
        </div>
        <div className="text-center mt-12 border-t border-white/30 pt-8">
          <p>
            &copy; {new Date().getFullYear()} EventXSponsor. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// ===== Main App Component =====
// This is the main component that brings all the pieces together.
function App() {
  return (
    // We use 'min-h-screen' to ensure the black background fills the viewport
    // 'overflow-x-hidden' prevents any horizontal scrollbars from the logo slider
    <div className="bg-black min-h-screen antialiased overflow-x-hidden">
      <Navbar />
      <Hero />
      <LogoSlider title="COLLEGES ASSOCIATED WITH US" />
      <LogoSlider title="BRANDS ASSOCIATED WITH US" />
      <Footer />
    </div>
  );
}

export default App;
