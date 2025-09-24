import React, { useState } from "react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Phone, Mail, MapPin } from "lucide-react";
import { mockContactInfo } from "./mock";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Hybrid Battery", href: "#battery" },
    { name: "About Us", href: "#about" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact Us", href: "#contact" }
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-gray-900 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#51DC8A]" />
              <span>{mockContactInfo.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#51DC8A]" />
              <span>{mockContactInfo.email}</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#51DC8A]" />
            <span>{mockContactInfo.address}</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-[#51DC8A] p-3 rounded-lg mr-3">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-[#51DC8A] font-bold text-lg">UK</span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">UK HYBRID AUTOMOTIVE</h1>
                <p className="text-sm text-gray-600">Expert Hybrid Vehicle Services</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-[#51DC8A] transition-colors duration-300 font-medium"
                >
                  {item.name}
                </a>
              ))}
            </nav>

            {/* CTA Button and Mobile Menu */}
            <div className="flex items-center gap-4">
              <Button className="hidden md:flex bg-[#51DC8A] hover:bg-[#45c77d] text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                Book Service Now
              </Button>

              {/* Mobile Menu */}
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="w-6 h-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <nav className="flex flex-col space-y-4 mt-8">
                    {navigationItems.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="text-gray-700 hover:text-[#51DC8A] transition-colors duration-300 font-medium py-2"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    ))}
                    <Button className="bg-[#51DC8A] hover:bg-[#45c77d] text-white mt-4">
                      Book Service Now
                    </Button>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;