import React, { useState } from "react";

const books = [
  {
    title: "Secret In The North",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/shop-6.jpg",
  },
  {
    title: "Around The Universe",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/shop-11.jpg",
  },
  {
    title: "The Starborn Secrets",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/shop-10.jpg",
  },
  {
    title: "The Modern Astrology",
    image:
      "https://dtaugury.wpengine.com/wp-content/uploads/2020/02/Book1-1.jpg",
  },
];

const BookSection = () => {
  const [selectedBook, setSelectedBook] = useState(null);

  return (
    <section className="bg-black text-white py-16 px-6 lg:px-20">
      {/* Heading */}
      <div className="text-center mb-12">
        <p className="text-orange-400 text-sm uppercase tracking-widest">
          Lorem Ipsum
        </p>
        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Best Books From Our Author
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor Lorem ipsum dolor sit...
        </p>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {books.map((book, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center text-center group"
          >
            {/* Book Image */}
            <div className="overflow-hidden rounded-lg shadow-lg mb-6 w-full">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-[500px] object-contain md:grayscale md:group-hover:grayscale-0 transition-all duration-500"
              />
              
            </div>

            {/* Book Title */}
            <h3 className="text-lg font-semibold mb-4">{book.title}</h3>

            {/* Buttons */}
            <div className="flex gap-4 flex-wrap justify-center">
              <button className="bg-transparent border border-gray-500 px-5 py-2 rounded-full hover:bg-gray-800 transition">
                {idx === 0 ? "Read More" : "Add To Cart"}
              </button>
              <button
                onClick={() => setSelectedBook(book)}
                className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-full text-black font-semibold transition"
              >
                Quick View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      {selectedBook && (
        <div className="fixed inset-0 bg-black/80   flex items-center justify-center z-50">
          <div className="relative bg-black p-6 rounded-lg max-w-2xl w-full mx-4">
            {/* Close Button */}
            <button
              onClick={() => setSelectedBook(null)}
              className="absolute top-12 right-10 text-white text-2xl"
            >
              ✕
            </button>

            {/* Book Image */}
            <img
              src={selectedBook.image}
              alt={selectedBook.title}
              className="w-full h-[500px] object-contain rounded-lg mb-4"
            />

            {/* Book Title */}
            <h3 className="text-xl font-bold text-center">
              {selectedBook.title}
            </h3>
          </div>
        </div>
      )}
    </section>
  );
};

export default BookSection;
