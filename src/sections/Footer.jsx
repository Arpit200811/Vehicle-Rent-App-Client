import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-white via-orange-300 to-white dark:from-gray-700 dark:via-gray-900 dark:to-gray-700 py-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-6">
        {/* Company Info */}
        <div>
          <h3 className="text-orange-400 text-xl font-semibold mb-3">GoRent</h3>
          <p className="text-sm leading-relaxed dark:text-gray-300">
            GoRent is your premium partner for vehicle rentals. Discover luxury, comfort, and convenience with just a few clicks.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-3 text-orange-600">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-orange-400">Home</Link>
            </li>
            <li>
              <Link to="/vehicles" className="hover:text-orange-400">Vehicles</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-orange-400">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-orange-400">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-lg font-semibold mb-3 text-orange-600">Support</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-orange-400">Terms of Service</Link>
            </li>
            <li>
              <Link to="/" className="hover:text-orange-400">FAQs</Link>
            </li>
            <li>
              <Link to="/" className="hover:text-orange-400">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/" className="hover:text-orange-400">Help Center</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-3 text-orange-600">Contact Us</h4>
          <p className="text-sm dark:text-gray-300">📍 Vikas Nagar, Uttar Pradesh, India</p>
          <p className="text-sm mt-2 dark:text-gray-300">📞 +91 98765 43210</p>
          <p className="text-sm mt-2 dark:text-gray-300">✉️ support@gorent.com</p>
          {/* Social links (optional) */}
          {/* <div className="flex space-x-4 mt-4">
            <Link to="#" className="hover:text-orange-400">🌐</Link>
            <Link to="#" className="hover:text-orange-400">🐦</Link>
            <Link to="#" className="hover:text-orange-400">📘</Link>
          </div> */}
        </div>
      </div>

      <div className="border-t border-gray-700 text-center pt-3 text-sm text-orange-600 dark:text-gray-400">
        © {new Date().getFullYear()} GoRent. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
