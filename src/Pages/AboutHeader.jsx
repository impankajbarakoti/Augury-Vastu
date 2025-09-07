    import React from "react";

    const AboutHeader = () => {
    return (
        <section
        className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center text-center text-white bg-black overflow-hidden"
        style={{
            backgroundImage: `url('https://augury1stg.wpengine.com/wp-content/uploads/2018/02/stars.png')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
        }}
        >
        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-bold relative z-10">About Me</h2>

        {/* Bottom Overlay Image */}
        <img
            src="https://augury1stg.wpengine.com/wp-content/uploads/2018/02/stars.png"
            alt="Stars Overlay"
            className="absolute bottom-0 left-0 w-full pointer-events-none"
        />
        </section>
    );
    };

    export default AboutHeader;
