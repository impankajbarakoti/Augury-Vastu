import React, { useEffect, useState } from "react";
import "./Testimonial.css"; // custom css for rotate bg

const testimonials = [
  {
    name: "Albi Rebin",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/author2.jpg",
    signs: ["LEO", "VIRGO", "ARIES"],
  },
  {
    name: "Cerel Jorge",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/author3.jpg",
    signs: ["LEO", "VIRGO", "ARIES"],
  },
  {
    name: "Augstie Crisp",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/author-4.jpg",
    signs: ["LEO", "VIRGO", "ARIES"],
  },
  {
    name: "David Warner",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/01/author1.jpg",
    signs: ["LEO", "VIRGO", "ARIES"],
  },
];

const TestimonialSection = () => {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="relative bg-black text-white py-16 px-6 lg:px-20 overflow-hidden"
      style={{
        cursor:
          "url('https://dtaugury.wpengine.com/wp-content/themes/augury/images/move-arrow.cur'), auto",
      }}
    >
      {/* Moon Image (Top Right Parallax) */}
      <img
        src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/dark-moon-1.png"
        alt="moon"
        className="hidden lg:block absolute -top-9/12 right-10 w-72 opacity-90 pointer-events-none"
        style={{
          transform: `translateY(${offsetY * 0.2}px)`,
          transition: "transform 0.2s linear",
        }}
        draggable={false}
      />

      {/* Heading */}
      <div className="text-center mb-12 relative z-10">
        <p className="text-orange-400 text-sm uppercase tracking-widest">
          Lorem Ipsum
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          What My Client Says
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor.
        </p>
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
        {testimonials.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center relative"
          >
            {/* rotating bg */}
            <div className="relative w-40 h-40 mb-6 flex items-center justify-center">
              <img
                src="https://dtaugury.wpengine.com/wp-content/themes/augury/images/author-bg.png"
                alt="bg"
                className="absolute inset-0 w-full h-full animate-spin-slow"
                draggable={false}
              />
              {/* testimonial image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-28 h-28 rounded-full object-cover border-4 border-black relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
                draggable={false}
              />
            </div>

            {/* text */}
            <p className="text-gray-300 text-sm mb-4 max-w-xs">“{item.text}”</p>
            <h3 className="text-lg font-semibold text-orange-400 mb-3">
              {item.name}
            </h3>

            {/* zodiac signs */}
            <div className="flex items-center gap-4 text-sm text-gray-300">
              {item.signs.map((sign, i) => (
                <span key={i} className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-white inline-block"></span>
                  {sign}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
