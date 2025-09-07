import BlogData from "./BlogData";
import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const Blogs = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const prevCard = useRef(null);

  useEffect(() => {
    prevCard.current = hoveredCard;
  }, [hoveredCard]);

  return (
    <div className="max-w-screen-xl mx-auto">
      {/* Header Section */}
      <section
        className="relative w-full h-[250px] md:h-[350px] flex items-center justify-center text-center text-white bg-black overflow-hidden"
        style={{
          backgroundImage: `url('https://augury1stg.wpengine.com/wp-content/uploads/2018/02/stars.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h2 className="text-3xl md:text-5xl font-bold relative z-10">
          About Me
        </h2>
      </section>

      {/* Blog Cards Section */}
      <div className="bg-black py-14 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BlogData.map((blog, idx) => {
            if (!showAll && idx >= 6) return null;

            return (
              <div
                key={blog.id}
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                className={`transition-all duration-500 ease-in-out transform 
                  ${hoveredCard === idx ? "scale-105" : "scale-100"} 
                  relative cursor-pointer`}
              >
                {/* Image Section */}
                <div className="relative">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="object-cover w-full h-52 rounded-lg"
                  />
                  {/* Category Badge */}
                  {blog.category && (
                    <span className="absolute bottom-3 left-3 bg-white text-black text-xs font-semibold px-3 py-1 rounded">
                      {blog.category}
                    </span>
                  )}
                </div>

                {/* Text Section */}
                <div className="mt-4 text-center">
                  <h2 className="text-lg font-semibold text-white mb-2">
                    {blog.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-3 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  <Link
                    to={`/blog/${blog.id}`}
                    state={blog}
                    className="text-yellow-400 hover:text-yellow-500 text-sm font-medium transition"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show More / Show Less Button */}
        {BlogData.length > 6 && (
          <div className="mt-10 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-yellow-500 font-semibold px-6 py-2 text-black rounded hover:bg-yellow-400 transition"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
