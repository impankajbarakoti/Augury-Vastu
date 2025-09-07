import React from "react";

const stats = [
  { number: "99+", text: "Trusted by Million Clients" },
  { number: "45", text: "Years of Experience" },
  { number: "50", text: "Types of Horoscopes" },
  { number: "99+", text: "Qualified Astrologers" },
  { number: "86", text: "Success Horoscope" },
];

const CounterSection = () => {
  return (
    <div className="bg-black text-white py-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 px-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center group relative"
          >
            {/* Circle image with hover */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 mb-4">
              {/* Default image */}
              <div
                className="w-full h-full rounded-full bg-center bg-cover flex items-center justify-center transition-opacity duration-500"
                style={{
                  backgroundImage:
                    "url('https://dtaugury.wpengine.com/wp-content/themes/augury/images/counter-bg1.png')",
                }}
              >
                <span className="text-xl sm:text-2xl font-bold">
                  {item.number}
                </span>
              </div>

              {/* Hover overlay */}
              <div
                className="absolute inset-0 w-full h-full rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  backgroundImage:
                    "url('https://dtaugury.wpengine.com/wp-content/themes/augury/images/counter-bg2.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <span className="text-xl sm:text-2xl font-bold">
                  {item.number}
                </span>
              </div>
            </div>

            {/* Text */}
            <p className="text-sm sm:text-base leading-tight">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CounterSection;
