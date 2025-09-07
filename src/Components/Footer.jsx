import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa"; // ✅ react-icons import

const Footer = () => {
  return (
    <footer className="relative w-full min-h-auto bg-black text-white overflow-hidden">
      {/* Moon Parallax (static for now) */}
      <div className="absolute mt-[200px] left-1/4 -translate-x-1/2 z-10 pointer-events-none">
        <img
          src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/light-moon.png"
          alt="Moon"
          className="w-[600px] max-w-full opacity-95"
        />
      </div>

      {/* Contact Form */}
      <div className="relative z-30 pt-60 pb-20 px-6 md:px-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-10">Get in Touch</h2>

        <form className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-3xl mx-auto">
          <input
            type="text"
            placeholder="Name"
            className="bg-transparent border-b border-gray-400 px-3 py-2 focus:outline-none text-white w-full md:w-auto"
          />
          <input
            type="email"
            placeholder="Your email Address"
            className="bg-transparent border-b border-gray-400 px-3 py-2 focus:outline-none text-white w-full md:w-auto"
          />
          <button className="border border-gray-500 px-6 py-2 rounded-full hover:bg-orange-500 transition">
            Get Notified
          </button>
        </form>
      </div>

      {/* Footer Shape Overlay */}
      <div className="relative z-20">
        <img
          src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/footer-bg-shape1.png"
          alt="Footer Shape"
          className="w-full"
        />
      </div>

      {/* Footer Content */}
      <div className="relative z-50 mt-[-100px] bg-black py-10 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        {/* Left */}
        <div className="mb-6 md:mb-0">
          <p className="mb-2 font-semibold">Tarot, Predictions & Horoscope</p>
          <button className="border border-gray-500 px-6 py-2 rounded-full hover:bg-orange-500 transition">
            Fix Appointment
          </button>
        </div>

        {/* Center */}
        <div className="flex flex-col items-center justify-center text-center mb-6 md:mb-0">
          <div className="flex justify-center items-center gap-2 mb-3">
            <img
              src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/logo-1.png"
              alt="Augury Logo"
              className="w-40"
            />
           
          </div>
          <p className="text-gray-400 text-sm">
            Astrology reveals the will of the gods
          </p>
          <p className="text-gray-600 text-xs mt-4">
            © 2023. All Rights Reserved. WeDesignTech
          </p>
        </div>

        {/* Right */}
        <div>
          <p className="mb-3">Follow Us On Social</p>
          <div className="flex justify-center gap-6 text-xl">
            <a href="#" className="text-white hover:text-orange-500 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="text-white hover:text-orange-500 transition">
              <FaTwitter />
            </a>
            <a href="#" className="text-white hover:text-orange-500 transition">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
