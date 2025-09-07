import React from "react";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      {/* Background Image (Stars) */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://augury1stg.wpengine.com/wp-content/uploads/2018/02/stars.png')",
        }}
      ></div>

      {/* Twinkling Stars */}
      <div
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center  opacity-0 animate-pulse"
        style={{
          backgroundImage:
            "url('https://augury1stg.wpengine.com/wp-content/uploads/2018/02/twinkling2.png')",
        }}
      ></div>

      {/* Face Image (Only visible on medium and larger screens) */}
      <div
        className="absolute top-0  right-1 w-1/2 h-full bg-cover lg:block"
        style={{
          backgroundImage:
            "url('http://augury1stg.wpengine.com/wp-content/uploads/2018/02/mystic-image5.png')",
        }}
      ></div>

      {/* Bottom Image (Slider) */}
      <div
        className="absolute bottom-0 left-0 w-full bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://dtaugury.wpengine.com/wp-content/themes/augury/images/bottom-slider.png')",
          backgroundPosition: "bottom center", // Ensure it stays at the bottom of the container
        }}
      ></div>

      {/* Overlay for Text Content */}
      <div className="absolute top-0 left-0 w-full h-full  flex justify-center items-center text-center">
        <div className="text-white space-y-6 px-4 sm:px-8 lg:px-16">
          <h1 className="text-3xl mb-0 sm:text-4xl md:text-lg font-bold leading-snug">
            Predict Future
          </h1>
          <p className="text-xl sm:text-2xl md:text-6xl leading-tight">
            Your path is illuminated by  a <br />  road-map of stars.
          </p>
          <a
            href="#discover-more"
            className="inline-block bg-transparent border-1 border-white text-white text-lg py-3 px-8 rounded-full hover:bg-orange-500 hover:text-black transition duration-300"
          >
            Discover More
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
