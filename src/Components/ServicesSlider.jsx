

import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Face Reading",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text",
    icon: "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/moon-inverse1.png",
  },
  {
    title: "Daily Horoscope",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text",
    icon: "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/services-icon2.png",
  },
  {
    title: "Personal Consultation",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text",
    icon: "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/services-icon3.png",
  },
  {
    title: "Palm Reading",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text",
    icon: "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/services-icon4.png",
  },
  {
    title: "Numerology",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text",
    icon: "https://dtaugury.wpengine.com/wp-content/uploads/2020/01/services-icon1.png",
  },
];

export default function ServicesGrid() {
  return (
    <div className="bg-stone-950">
      <div className="relative w-full flex flex-col items-center py-12 overflow-hidden cursor-[url('https://dtaugury.wpengine.com/wp-content/themes/augury/images/move-arrow.cur'),_pointer]">
        <p className="text-orange-400 text-sm relative z-10">Lorem Ipsum</p>
        <h2 className="text-3xl font-bold mt-2 relative z-10 text-white">
          Our Services
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mt-2 relative z-10 px-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor Lorem ipsum dolor sit amet, consectetur adipiscing
          elit, sed do eiusmod tempor.
        </p>

        {/* Grid Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-10 w-full max-w-6xl relative z-10 px-4">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="relative rounded-lg p-6 overflow-hidden flex flex-col justify-between min-h-[280px] backdrop-blur-md"
            >
              {/* Clouds animation */}
              <motion.div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url('https://dtaugury.wpengine.com/wp-content/themes/augury/images/clouds.png')`,
                  backgroundSize: "cover",
                }}
                animate={{ backgroundPositionX: ["0%", "100%"] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center text-center">
                <img
                  src={service.icon}
                  alt=""
                  className="w-16 h-16 object-contain"
                />
                <h3 className="text-lg font-bold mt-3 text-orange-500">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm mt-1">{service.text}</p>
              </div>

              {/* Button */}
              <div className="relative z-10 mt-4 flex justify-center">
                <button className="px-5 py-2 rounded-full text-xs font-medium shadow bg-orange-500 text-white hover:bg-orange-600 transition">
                  View More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
