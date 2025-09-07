import React from "react";

const zodiacData = [
  {
    name: "Aries",
    date: "Apr 05-May 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon1.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg1.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg1-1.png",
  },
  {
    name: "Taurus",
    date: "Jan 12-Feb 17",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon2.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg2.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg2-1.png",
  },
  {
    name: "Gemini",
    date: "Mar 20-May 23",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon3.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg3.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg3-1.png",
  },
  {
    name: "Cancer",
    date: "Aug 22-Oct 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon4.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg4.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg4-1.png",
  },
  {
    name: "Leo",
    date: "Jun 22-Jul 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon5.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg5.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg5-1.png",
  },
  {
    name: "Virgo",
    date: "Aug 22-Sep 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon6.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg6.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg6-1.png",
  },
  {
    name: "Libra",
    date: "Oct 27-Nov 10",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon7.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg7.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg7-1.png",
  },
  {
    name: "Scorpio",
    date: "Dec 12-Jan 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon8.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg8.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg8-1.png",
  },
  {
    name: "Sagittarius",
    date: "Feb 22-Mar 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon9.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg9.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg9-1.png",
  },
  {
    name: "Capricorn",
    date: "Apr 18-May 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon10.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg10.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg10-1.png",
  },
  {
    name: "Aquarius",
    date: "Jun 22-Jul 16",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon11.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg11.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg11-1.png",
  },
  {
    name: "Pisces",
    date: "Aug 22-Sep 20",
    icon: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-icon12.png",
    bg: "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg12.png",
    hoverBg:
      "https://augury1stg.wpenginepowered.com/wp-content/uploads/2020/02/zodiac-bg12-1.png",
  },
];

const ZodiacGrid = () => {
  return (
    <section className="bg-black text-white px-4 sm:px-6 lg:px-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 md:mb-6 text-center md:text-left">
          Choose Your Zodiac Sign
        </h2>
        <p className="text-gray-300 mb-10 md:mb-14 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-center md:text-left mx-auto md:mx-0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-10">
          {zodiacData.map(({ name, date, icon, bg, hoverBg }) => (
            <div
              key={name}
              className="relative cursor-pointer group flex flex-col items-center justify-center w-full"
              style={{
                backgroundImage: `url(${bg})`,
                backgroundSize: "contain",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                aspectRatio: "1/1",
                transition: "background-image 0.3s ease-in-out",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundImage = `url(${hoverBg})`)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundImage = `url(${bg})`)
              }
            >
              <img
                src={icon}
                alt={name}
                className="w-16 sm:w-14 md:w-16 lg:w-20 mb-3 md:mb-4 mt-8 md:mt-10"
                draggable={false}
              />
              <h3 className="text-base sm:text-lg md:text-xl font-semibold">
                {name}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">{date}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ZodiacGrid;
