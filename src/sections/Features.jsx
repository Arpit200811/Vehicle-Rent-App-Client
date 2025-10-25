
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import { ArrowBigRight } from "lucide-react";

import browseVehicles from "../assets/browseVehicle.png";
import myBookings from "../assets/myBookings.png";
import editProfile from "../assets/editProfile.png";
import manageVehicle from "../assets/manageVehicle.png";
import viewAllBookings from "../assets/viewAllBookings.png";

const features = [
  {
    title: "Browse Vehicles",
    img: browseVehicles,
    bg: "bg-gradient-to-tr from-blue-100 via-blue-200 to-blue-300",
    to: "/vehicles",
  },
  {
    title: "Edit Profile",
    img: editProfile,
    bg: "bg-gradient-to-tr from-gray-100 via-gray-200 to-gray-300",
    to: "/profile",
  },
  {
    title: "All Bookings",
    img: viewAllBookings,
    bg: "bg-gradient-to-tr from-purple-100 via-purple-200 to-purple-300",
    to: "/admin/bookings",
    adminOnly: true,
  },
];

const Features = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  const filteredFeatures = features.filter((item) => {
    if (item.adminOnly && !user?.isAdmin) return false;
    return true;
  });

  return (
    <section
      id="features"
      className="relative bg-gradient-to-br from-white via-orange-50 to-white dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 py-20 overflow-hidden"
    >
      {/* Soft background orbs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-orange-200/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-300/30 blur-3xl rounded-full"></div>

      {/* Header */}
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600 mb-3 drop-shadow-sm">
          Explore Features
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg max-w-2xl mx-auto">
          Manage everything about your vehicle rentals with a simple and modern experience.
        </p>
      </div>

      {/* Features Grid */}
      <div className="flex flex-wrap md:flex-nowrap justify-center gap-8 px-4 max-w-7xl mx-auto relative z-10">
        {filteredFeatures.map((item, index) => (
          <Link
            to={item.to}
            key={index}
            className={`${item.bg} flex-shrink-0 w-full sm:w-[45%] md:w-[30%] lg:w-[25%]
              rounded-3xl p-8 shadow-[0_5px_20px_rgba(0,0,0,0.08)]
              hover:shadow-[0_10px_25px_rgba(0,0,0,0.12)]
              backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:scale-[1.03]`}
          >
            <div className="flex flex-col items-center text-center space-y-5">
              <img
                src={item.img}
                alt={item.title}
                className="w-24 h-24 object-contain transition-transform duration-300 hover:scale-110"
              />
              <h3 className="text-2xl font-semibold text-gray-700 dark:text-white tracking-wide">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}

        {/* Login / Logout Card */}
        {!user ? (
          <Link
            to="/login"
            className="flex-shrink-0 w-full sm:w-[45%] md:w-[30%] lg:w-[25%]
              bg-gradient-to-tr from-green-100 via-green-200 to-green-300
              flex flex-col items-center justify-center p-8 rounded-3xl
              shadow-[0_5px_20px_rgba(0,0,0,0.08)]
              hover:shadow-[0_10px_25px_rgba(0,0,0,0.12)]
              transition-all hover:-translate-y-2 hover:scale-[1.03] duration-500"
          >
            <img src={myBookings} alt="Login" className="w-24 h-24 object-contain mb-3" />
            <p className="text-2xl font-semibold text-gray-700">Login</p>
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="flex-shrink-0 w-full sm:w-[45%] md:w-[30%] lg:w-[25%]
              bg-gradient-to-tr from-red-100 via-red-200 to-red-300
              flex flex-col items-center justify-center p-8 rounded-3xl
              shadow-[0_5px_20px_rgba(0,0,0,0.08)]
              hover:shadow-[0_10px_25px_rgba(0,0,0,0.12)]
              transition-all hover:-translate-y-2 hover:scale-[1.03] duration-500"
          >
            <img src={manageVehicle} alt="Logout" className="w-24 h-24 object-contain mb-3" />
            <p className="text-2xl font-semibold text-gray-700">Logout</p>
          </button>
        )}
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-20 relative z-10">
        <Link to={"/dashboard"}>
          <button className="flex items-center gap-3 bg-orange-100 text-orange-600 border border-orange-300/50
            hover:bg-orange-500 hover:text-white px-8 py-3 rounded-full shadow-md hover:shadow-xl transition-all duration-300">
            <span className="text-lg font-semibold">More Features</span>
            <ArrowBigRight className="animate-pulse" size={22} />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default Features;
