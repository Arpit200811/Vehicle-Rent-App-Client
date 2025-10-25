// import { Section } from "lucide-react";

// // src/pages/Services.jsx
// function Services() {
//   return (
//     <section className="bg-gradient-to-r from-white via-orange-300 to-white dark:from-gray-700 dark:via-gray-900 dark:to-gray-700 min-h-screen mx-auto">
//       <div className=" max-w-7xl mx-auto px-10  dark:text-white">
//         <h1 className="text-3xl font-bold mb-6 text-center text-orange-600">
//           Our Services
//         </h1>
//         <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 max-w-2xl mx-auto pt-10 ">
//           {[
//             {
//               title: "Vehicle Rental",
//               desc: "Choose from a wide range of vehicles available for short- and long-term rentals.",
//             },
//             {
//               title: "Online Booking",
//               desc: "Book your vehicle easily through our streamlined booking system.",
//             },
//             {
//               title: "Profile Management",
//               desc: "Manage your profile and track your booking history effortlessly.",
//             },
//             {
//               title: "Secure Payments",
//               desc: "Pay safely with our integrated payment gateway (coming soon).",
//             },
//             {
//               title: "24/7 Support",
//               desc: "We’re always here to help you with any rental-related questions.",
//             },
//           ].map((service, i) => (
//             <div
//               key={i}
//               className="bg-white shadow rounded p-4 border-l-4 border-green-600 dark:bg-gray-700"
//             >
//               <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
//               <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Services;





function Services() {
  const services = [
    {
      title: "Vehicle Rental",
      desc: "Choose from a wide range of vehicles available for short- and long-term rentals.",
      iconColor: "from-orange-400 to-orange-600",
    },
    {
      title: "Online Booking",
      desc: "Book your vehicle easily through our streamlined booking system.",
      iconColor: "from-blue-400 to-blue-600",
    },
    {
      title: "Profile Management",
      desc: "Manage your profile and track your booking history effortlessly.",
      iconColor: "from-green-400 to-green-600",
    },
    {
      title: "Secure Payments",
      desc: "Pay safely with our integrated payment gateway (coming soon).",
      iconColor: "from-purple-400 to-purple-600",
    },
    {
      title: "24/7 Support",
      desc: "We’re always here to help you with any rental-related questions.",
      iconColor: "from-pink-400 to-pink-600",
    },
    {
      title: "Flexible Rentals",
      desc: "Rent vehicles for a few hours, a day, or a week – we adapt to your schedule.",
      iconColor: "from-teal-400 to-teal-600",
    },
  ];

  return (
    <section className="bg-gradient-to-r from-white via-orange-300 to-white dark:from-gray-700 dark:via-gray-900 dark:to-gray-700 min-h-screen mx-auto py-16">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 dark:text-white">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-orange-600">
          Our Services
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-xl mx-auto">
          Explore the range of services we offer to make your vehicle rental journey simple, safe, and enjoyable.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <div
              key={i}
              className={`relative bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 border-l-4 border-transparent hover:border-gradient-to-r hover:from-orange-400 hover:to-orange-600 transition-all duration-300 transform hover:-translate-y-1`}
            >
              <div
                className={`absolute -left-6 top-6 w-12 h-12 rounded-full bg-gradient-to-br ${service.iconColor} flex items-center justify-center shadow-md`}
              >
                <span className="text-white font-bold text-lg">
                  {i + 1}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-2 pl-6">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 pl-6">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
