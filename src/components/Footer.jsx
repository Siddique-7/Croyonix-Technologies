import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-4">

        {/* Brand Section */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">
            TechServices
          </h2>
          <p className="text-sm">
            Providing professional Web Development, DevOps Automation
            and Database Solutions to help businesses scale.
          </p>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Web Development</li>
            <li>DevOps Solutions</li>
            <li>Cloud Deployment</li>
            <li>Database Management</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold mb-3">
            Contact
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Email: info@techservices.com</li>
            <li>Phone: +91 98765 43210</li>
            <li>Location: Noida, India</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-4 text-center text-sm">
        © 2026 TechServices. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;
