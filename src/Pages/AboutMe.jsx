import React, { useEffect, useState } from "react";

const AboutMe = () => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffset(window.scrollY * 0.3); // Parallax
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative  w-full bg-black text-white py-20 overflow-hidden">
      {/* Parallax Jupiter */}
      <img
        src="https://dtaugury.wpengine.com/wp-content/uploads/2020/02/moon-sign-4.png"
        alt="Jupiter"
        className="hidden sm:block absolute top-10 right-10 w-48 md:w-64 z-0 pointer-events-none"
        style={{ transform: `translateY(${offset}px)` }}
      />

      <div className="container mx-auto px-6 md:px-20 flex flex-col md:flex-row items-center gap-12 relative z-10">
        {/* Left: Black & White Image */}
        <div className="w-full md:w-1/2">
          <img
            src="https://dtaugury.wpengine.com/wp-content/uploads/2020/02/about-me-image.jpg"
            alt="Astrologer"
            className="  w-full max-w-sm md:max-w-md lg:max-w-lg grayscale rounded-lg shadow-lg relative z-10"
          />
        </div>

        {/* Right: Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <p className="text-orange-500 text-sm mb-2">Surpassing</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Electional Astrologer
          </h2>
          <p className="text-gray-400 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis suspendisse.
          </p>

          {/* Signature + Name */}
          <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
            <img
              src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/signature.png"
              alt="Signature"
              className="w-36 text-white"
            />
            <span className="text-orange-500 font-semibold text-lg">
              LOUIS RIVERA
            </span>
          </div>

          {/* Button */}
          <button className="px-6 py-2 border border-white rounded-full hover:bg-orange-500 transition">
            Fix Appointment
          </button>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
