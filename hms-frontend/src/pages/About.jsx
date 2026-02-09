import React from "react";

const About = () => {
  return (
    <div className="px-6 py-16 pt-24 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-6 text-heading">
        About Us
      </h1>

      <p className="text-center text-paragraph text-lg max-w-3xl mx-auto mb-12">
        Welcome to our Hotel Booking Platform! We make it easy for you to
        discover the best hotels and rooms at affordable prices with a smooth,
        secure, and hassle-free booking experience.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 rounded-xl shadow-md bg-white border">
          <h2 className="text-xl font-semibold mb-4 text-heading">
            What We Offer
          </h2>
          <ul className="space-y-2 text-paragraph">
            <li>✔ Verified hotels and trusted listings</li>
            <li>✔ Easy room booking with instant confirmation</li>
            <li>✔ Secure login and user authentication</li>
            <li>✔ Detailed hotel information and amenities</li>
            <li>✔ Clean and user-friendly interface</li>
          </ul>
        </div>

        <div className="p-6 rounded-xl shadow-md bg-white border">
          <h2 className="text-xl font-semibold mb-4 text-heading">
            Our Mission
          </h2>
          <p className="text-paragraph leading-relaxed">
            Our mission is to provide a fast, reliable, and convenient hotel
            booking system that helps users plan their stays without stress. We
            aim to connect guests with the best accommodations and ensure a
            smooth booking experience every time.
          </p>
        </div>
      </div>

      <div className="mt-12 p-6 rounded-xl shadow-md bg-white border text-center">
        <h2 className="text-xl font-semibold mb-3 text-heading">
          Why Choose Us?
        </h2>
        <p className="text-paragraph max-w-3xl mx-auto">
          Because we focus on comfort, transparency, and simplicity. Whether
          you're planning a short trip or a long vacation, we are here to help
          you find the perfect stay.
        </p>
      </div>
    </div>
  );
};

export default About;


