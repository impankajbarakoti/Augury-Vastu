import React from "react";

export default function Contact3() {
  return (
    <div className="relative bg-black text-white py-16 px-6 md:px-12 text-center">
      {/* Section Heading */}
      <p className="text-orange-400 text-sm mb-2">Lorem Ipsum</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-4">About me</h2>
      <p className="text-gray-400 max-w-2xl mx-auto mb-8">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Quis ipsum
        suspendisse ultrices gravida.
      </p>

      {/* Signature + Name + Designation */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
        <img
          src="https://dtaugury.wpengine.com/wp-content/uploads/2020/01/signature.png"
          alt="Signature"
          className="w-40 md:w-48"
        />
        <div className="flex flex-col items-center md:items-start">
          <span className="text-orange-500 font-semibold text-lg">
            LOUIS RIVERA
          </span>
          <span className="text-gray-400 text-sm">Best Astrologer, UK</span>
        </div>
      </div>

      {/* Appointment Button */}
      <button className="px-6 py-2 border border-white rounded-full text-white hover:bg-orange-500 hover:border-orange-500 transition mb-10">
        Fix Appointment
      </button>

      {/* Google Map Embed */}
      <div className="w-full max-w-4xl mx-auto h-72 md:h-96 rounded-lg overflow-hidden shadow-lg">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19801.22543648307!2d-0.1246!3d51.5033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900a8eeb5%3A0x29e1ed10f4cde8e6!2sLondon%20Eye!5e0!3m2!1sen!2suk!4v1694176500000!5m2!1sen!2suk"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}
