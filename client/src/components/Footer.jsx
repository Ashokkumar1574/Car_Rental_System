import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaEnvelope, FaCarSide } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-blue-50 mt-16 border-t border-blue-100">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm text-gray-700">
        {/* Brand Section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaCarSide className="text-primary text-3xl" />
            <span className="text-primary text-2xl font-bold">CarRental</span>
          </div>
          <p className="mb-4 text-gray-600">
            Premium car rental service offering luxury and affordable vehicles for every journey.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 text-gray-500">
            <FaFacebookF className="hover:text-primary cursor-pointer transition-colors duration-200" />
            <FaInstagram className="hover:text-primary cursor-pointer transition-colors duration-200" />
            <FaTwitter className="hover:text-primary cursor-pointer transition-colors duration-200" />
            <FaEnvelope className="hover:text-primary cursor-pointer transition-colors duration-200" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">QUICK LINKS</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-primary">Home</a></li>
            <li><a href="/cars" className="hover:text-primary">Browse Cars</a></li>
            <li><a href="/list-car" className="hover:text-primary">List Your Car</a></li>
            <li><a href="/about" className="hover:text-primary">About Us</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">RESOURCES</h3>
          <ul className="space-y-2">
            <li><a href="/help" className="hover:text-primary">Help Center</a></li>
            <li><a href="/terms" className="hover:text-primary">Terms of Service</a></li>
            <li><a href="/privacy" className="hover:text-primary">Privacy Policy</a></li>
            <li><a href="/insurance" className="hover:text-primary">Insurance</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-gray-800 mb-4">CONTACT</h3>
          <ul className="space-y-2 text-gray-600">
            <li>1234 Luxury Drive</li>
            <li>San Francisco, CA 94107</li>
            <li>+1 234 567 890</li>
            <li>info@carrental.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-blue-100 py-6 px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>© 2025 CarRental. All rights reserved.</p>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="/privacy" className="hover:text-primary">Privacy</a>
          <a href="/terms" className="hover:text-primary">Terms</a>
          <a href="/cookies" className="hover:text-primary">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
