import React from "react";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen -mt-20 w-full bg-black text-white flex items-center justify-center px-6 md:px-16 lg:px-24 overflow-hidden">
      {/* Star background (optional) */}
      {/* <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: "2px",
              height: "2px",
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.2,
            }}
          ></div>
        ))}
      </div> */}

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24 py-16">
        {/* Left: Orbit system (Image first on mobile) */}
        <div
          className="relative flex items-center justify-center
                        w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] md:w-[550px] md:h-[550px]"
        >
          {/* Orbiting Image 2 */}
          <div
            className="
              absolute w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14
              top-1/2 left-1/2
              -translate-x-1/2 -translate-y-1/2
              [animation:spin_6s_linear_infinite]
              [transform-origin:80px_center]
              sm:[transform-origin:120px_center]
              md:[transform-origin:160px_center]
            "
          >
            <img
              src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/moon-sign-3.png"
              alt="Orbiting 1"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Orbiting Image 3 */}
          <div
            className="
              absolute w-8 h-8 sm:w-10 sm:h-10 md:w-14 md:h-14
              top-1/2 left-1/2
              -translate-x-1/2 -translate-y-1/2
              [animation:spin_8s_linear_infinite]
              [animation-delay:2s]
              [transform-origin:80px_center]
              sm:[transform-origin:120px_center]
              md:[transform-origin:160px_center]
            "
          >
            <img
              src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/moon-sign-1-1.png"
              alt="Orbiting 2"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Center Triangle */}
          <img
            src="https://dtaugury.wpengine.com/wp-content/uploads/2020/02/moon-inverse1.png"
            alt="Triangle"
            className="object-contain 
                       w-[230px] h-[230px]
                       sm:w-[250px] sm:h-[250px]
                       md:w-[350px] md:h-[350px]
                       z-10"
          />
        </div>

        {/* Right: Text */}
        <div className="text-center md:text-left max-w-3xl space-y-8 px-4 sm:px-0">
          <p className="text-orange-500 text-base sm:text-lg md:text-xl tracking-wider">
            Lorem Ipsum
          </p>
          <h1
            className="font-bold
                         text-3xl sm:text-4xl md:text-7xl
                         leading-tight
                         md:leading-snug"
          >
            What we do
          </h1>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida. Risus commodo viverra maecenas
            accumsan lacus vel facilisis. Nullam non purus in leo faucibus
            vestibulum. Praesent bibendum neque ut leo pretium, at sollicitudin
            erat dapibus.
          </p>
          <button className="mt-6 px-8 sm:px-10 py-3 sm:py-4 text-base sm:text-lg font-medium border border-white rounded-full hover:bg-white hover:text-black transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Moon phases image */}
      <img
        src="https://augury1stg.wpengine.com/wp-content/uploads/2020/01/moon-phasing1.png"
        alt="Moon Phases"
        className="absolute bottom-5 right-5
                   w-[250px] sm:w-[350px] md:w-[450px]
                   opacity-90 pointer-events-none select-none z-0"
      />
    </div>
  );
};

export default HeroSection;
