import React from "react";
import { Phone, MapPin, Mail } from "lucide-react";

const Contact2 = () => {
  return (
    <section className="bg-black text-white py-20 text-center relative">
      {/* Heading */}
      <p className="text-orange-400 text-sm mb-2">Lorem Ipsum</p>
      <h2 className="text-3xl md:text-5xl font-bold mb-12">
        Get in touch with us!
      </h2>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto px-6">
        {/* Phone */}
        <div className="flex flex-col items-center gap-3">
          <Phone className="text-orange-500 w-8 h-8" />
          <h3 className="text-orange-500 font-semibold text-lg">PHONE</h3>
          <p className="text-gray-400">Phone: +63 969 658 546</p>
          <p className="text-gray-400">Phone: +63 969 658 547</p>
        </div>

        {/* Address */}
        <div className="flex flex-col items-center gap-3 border-y md:border-x md:border-y-0 border-gray-700 py-6 md:py-0">
          <MapPin className="text-orange-500 w-8 h-8" />
          <h3 className="text-orange-500 font-semibold text-lg">ADDRESS</h3>
          <p className="text-gray-400 max-w-[200px]">
            1917 Ridgeway Dr, Arnold, MO, 63010
          </p>
        </div>

        {/* Email */}
        <div className="flex flex-col items-center gap-3">
          <Mail className="text-orange-500 w-8 h-8" />
          <h3 className="text-orange-500 font-semibold text-lg">EMAIL</h3>
          <p className="text-gray-400">example@example.com</p>
          <p className="text-gray-400">example@example.com</p>
        </div>
      </div>

      {/* Bottom Message */}
      <div className="mt-16">
        <p className="text-lg md:text-2xl font-semibold mb-2">
          If you got any questions
        </p>
        <p className="text-lg md:text-2xl font-semibold">
          Please do not hesitate to send us a message
        </p>
      </div>
    </section>
  );
};

export default Contact2;
