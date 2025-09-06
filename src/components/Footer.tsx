import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/images/youth-tech-logo.png" 
                alt="Youth Tech Logo" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-4">
              Empowering Tanzanian youth through technology education and digital innovation.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#2F868F] rounded-full flex items-center justify-center hover:bg-[#f97316] transition-colors duration-200"
              >
                <span className="text-sm font-bold">W</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#2F868F] rounded-full flex items-center justify-center hover:bg-[#f97316] transition-colors duration-200"
              >
                <span className="text-sm">f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-[#2F868F] rounded-full flex items-center justify-center hover:bg-[#f97316] transition-colors duration-200"
              >
                <span className="text-sm">t</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200">
                  Programs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Programs</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://meta.wikimedia.org/wiki/Wikimedia_Community_Kilimanjaro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200 flex items-center"
                >
                  Wikipedia Project
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>
              </li>
              <li>
                <Link to="/programs" className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200">
                  Coding Bootcamp
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200">
                  Digital Literacy
                </Link>
              </li>
              <li>
                <Link to="/programs" className="text-gray-300 hover:text-[#2F868F] transition-colors duration-200">
                  Tech Mentorship
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <MapPin className="h-5 w-5 mr-2 text-[#2F868F]" />
                <span>Kilimanjaro, Tanzania</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Mail className="h-5 w-5 mr-2 text-[#2F868F]" />
                <span>info@youthtech.or.tz</span>
              </div>
              <div className="flex items-center text-gray-300">
                <Phone className="h-5 w-5 mr-2 text-[#2F868F]" />
                <span>+255 0764454097</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2025 Youth Tech. All rights reserved. | 
            <a href="#" className="text-[#2F868F] hover:underline ml-1">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;