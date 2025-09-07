import React from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <section className="relative w-full bg-black text-white py-20 overflow-hidden">
      {/* Chakra Background (Rotating) */}
      <motion.img
        src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/chakra.png"
        alt="Chakra"
        className="absolute top-1/2 left-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-100 pointer-events-none mix-blend-screen"
        style={{
          filter:
            "brightness() contrast(1.2) drop-shadow(0 0 25px rgba(255,255,255,0.3))",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
        <p className="text-orange-400 text-sm mb-2">Lorem Ipsum</p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Subscribe our Newsletter
        </h2>
        <p className="text-gray-400 mb-10">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor Lorem ipsum dolor sit amet, consectetur adipiscing
          elit, sed do eiusmod tempor.
        </p>

        {/* Form */}
        <form className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Enter your full name *"
            className="bg-transparent border-b border-gray-500 px-3 py-2 focus:outline-none focus:border-orange-500 transition"
          />
          <input
            type="email"
            placeholder="Enter your email address *"
            className="bg-transparent border-b border-gray-500 px-3 py-2 focus:outline-none focus:border-orange-500 transition"
          />
          <textarea
            placeholder="Type your message"
            rows="3"
            className="bg-transparent border-b border-gray-500 px-3 py-2 focus:outline-none focus:border-orange-500 transition"
          ></textarea>

          <button className="mt-6 px-10 py-2 border border-gray-400 rounded-full hover:bg-orange-500 hover:text-white transition mx-auto">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
