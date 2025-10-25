import React from "react";

function About() {
  return (
    <section className="relative bg-gradient-to-br from-orange-100 via-white to-orange-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800">
      <div className="px-6 md:px-10 py-20 mx-auto max-w-7xl text-center">
        {/* Hero Title */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold text-orange-700 drop-shadow-sm">
            About <span className="text-gray-900 dark:text-white">GoRent</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Your trusted digital companion for renting, managing, and exploring vehicles — 
            all in one seamless platform. We’re redefining mobility through innovation, 
            transparency, and trust.
          </p>
        </div>

        {/* Animated Divider */}
        <div className="w-28 h-1 mx-auto bg-orange-500 rounded-full mb-16 animate-pulse shadow-md shadow-orange-200" />

        {/* Highlights Section */}
        <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
          <div className="group bg-white/90 dark:bg-gray-800 p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-orange-200 dark:border-gray-700">
            <h3 className="font-semibold text-2xl mb-3 text-orange-700 group-hover:text-orange-800 transition">
              Dear Customers ❤️
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              Browse, compare, and book vehicles instantly. Enjoy transparent pricing, 
              verified listings, and a smooth booking journey backed by secure payments.
            </p>
          </div>

          <div className="group bg-white/90 dark:bg-gray-800 p-8 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-orange-200 dark:border-gray-700">
            <h3 className="font-semibold text-2xl mb-3 text-orange-700 group-hover:text-orange-800 transition">
              Continuous Innovation 🚀
            </h3>
            <p className="text-gray-700 dark:text-gray-300">
              We’re constantly evolving with AI-based vehicle suggestions, smart routes, 
              and powerful analytics — built to make your experience smarter and easier.
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-24 bg-gradient-to-r from-orange-100 via-white to-orange-100 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 p-10 rounded-3xl shadow-md max-w-5xl mx-auto border border-orange-200">
          <h2 className="text-3xl font-bold text-orange-700 mb-4">Our Mission</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
            To simplify urban mobility by connecting people and vehicles through technology — 
            making transportation accessible, affordable, and sustainable for everyone.
          </p>

          <h2 className="text-3xl font-bold text-orange-700 mb-4">Our Vision</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            To become the most trusted rental ecosystem, empowering communities to move freely 
            and responsibly while promoting eco-friendly practices.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "24×7 Support",
              desc: "Our dedicated support team ensures your journey never stops.",
              emoji: "🕐",
            },
            {
              title: "Secure Payments",
              desc: "Reliable, encrypted gateways for complete peace of mind.",
              emoji: "💳",
            },
            {
              title: "Verified Vehicles",
              desc: "Every listed vehicle is checked for quality and documentation.",
              emoji: "✅",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group p-8 bg-white/90 dark:bg-gray-800 rounded-3xl shadow-lg border border-orange-200 dark:border-gray-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-left"
            >
              <div className="text-4xl mb-3">{item.emoji}</div>
              <h3 className="text-xl font-semibold text-orange-700 group-hover:text-orange-800 transition">
                {item.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Closing Section */}
        <div className="mt-24 text-center max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-orange-700 mb-4">
            Moving Smarter. Together. 🌍
          </h3>
          <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
            At GoRent, we don’t just rent vehicles — we enable freedom, 
            sustainability, and convenience.  
            Join us to shape the future of connected mobility.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
