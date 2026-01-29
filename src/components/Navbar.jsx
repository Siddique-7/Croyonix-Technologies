import { Link } from "react-router-dom";

import croyonixLogo from "../assets/Croyonix-logo.jpeg";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">

      {/* Left Logo */}
      <div className="text-xl font-bold text-blue-400">
        <img 
        src={croyonixLogo}
        alt= "logo"
        className="h-14 w-auto"
        />
      </div>

      {/* Center Menu */}
      <div className="hidden md:flex space-x-8">

        <Link to="/" className="hover:text-blue-400 transition">
          Home
        </Link>

        <Link to="/about" className="hover:text-blue-400 transition">
          About
        </Link>

        <Link to="/services" className="hover:text-blue-400 transition">
          Services
        </Link>

        <Link to="/career" className="hover:text-blue-400 transition">
          Career
        </Link>

      </div>

      {/* Right Contact Button */}
      <div>
        <Link 
          to="/contact"
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
        >
          Contact us
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;
