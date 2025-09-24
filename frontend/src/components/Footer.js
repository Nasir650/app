import React from "react";
import { Phone, Mail, MapPin, Facebook, ExternalLink } from "lucide-react";
import { mockContactInfo } from "./mock";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    "Hybrid Battery Repair",
    "Battery Replacement", 
    "MOT & Servicing",
    "Diagnostics",
    "Engine Repair",
    "Brakes & Suspension"
  ];

  const quickLinks = [
    "About Us",
    "Services", 
    "Contact Us",
    "Terms & Conditions",
    "Privacy Policy",
    "Blogs"
  ];

  const tyreServices = [
    "Car Tyres",
    "Van Tyres", 
    "Caravan Tyres",
    "Motorhome Tyres"
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center mb-4">
                <div className="bg-[#51DC8A] p-3 rounded-lg mr-3">
                  <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                    <span className="text-[#51DC8A] font-bold text-lg">UK</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">UK HYBRID AUTOMOTIVE</h3>
                  <p className="text-gray-400 text-sm">Expert Hybrid Services</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Professional hybrid vehicle services in London. Specializing in battery repair, 
                reconditioning, and comprehensive automotive maintenance.
              </p>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-gray-800 hover:bg-[#51DC8A] rounded-lg flex items-center justify-center transition-colors duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Useful Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-[#51DC8A] transition-colors duration-300 flex items-center"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="text-gray-400 hover:text-[#51DC8A] transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <h5 className="font-semibold mb-3 text-[#51DC8A]">Tyre Services</h5>
              <ul className="space-y-2">
                {tyreServices.map((tyre, index) => (
                  <li key={index}>
                    <a 
                      href="#" 
                      className="text-gray-400 hover:text-[#51DC8A] transition-colors duration-300 text-sm"
                    >
                      {tyre}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#51DC8A] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {mockContactInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#51DC8A]" />
                <div>
                  <p className="text-gray-400">{mockContactInfo.phone}</p>
                  <p className="text-gray-400 text-sm">{mockContactInfo.mobile1}</p>
                  <p className="text-gray-400 text-sm">{mockContactInfo.mobile2}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#51DC8A]" />
                <p className="text-gray-400">{mockContactInfo.email}</p>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="mt-6 p-4 bg-gray-800 rounded-lg">
              <h5 className="font-semibold text-[#51DC8A] mb-2">Emergency Service</h5>
              <p className="text-gray-400 text-sm mb-2">24/7 Breakdown Assistance</p>
              <p className="text-white font-semibold">{mockContactInfo.phone}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm">
              ©{currentYear} - UK HYBRID AUTOMOTIVE. All Rights Reserved
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>Design & Developed by</span>
              <span className="text-[#51DC8A] font-medium">Nodlays</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;