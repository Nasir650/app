import React from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, CheckCircle, Phone, Calendar } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="bg-gradient-to-br from-gray-50 to-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <Badge className="bg-[#51DC8A] text-white mb-4 px-4 py-2 text-sm font-medium">
                ⚡ Fast & Reliable Hybrid Services
              </Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Expert Hybrid Battery
                <span className="text-[#51DC8A] block">Repair & Servicing</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Get your hybrid vehicle back on the road with our professional battery repair, 
                reconditioning, and comprehensive automotive services in London.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#51DC8A]" />
                <span className="text-gray-700">Certified Technicians</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#51DC8A]" />
                <span className="text-gray-700">Same Day Service</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#51DC8A]" />
                <span className="text-gray-700">Warranty Included</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-[#51DC8A]" />
                <span className="text-gray-700">Competitive Pricing</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-[#51DC8A] hover:bg-[#45c77d] text-white px-8 py-3 text-lg font-medium transition-all duration-300 transform hover:scale-105">
                <Calendar className="w-5 h-5 mr-2" />
                Book Service Online
              </Button>
              <Button variant="outline" className="border-[#51DC8A] text-[#51DC8A] hover:bg-[#51DC8A] hover:text-white px-8 py-3 text-lg font-medium transition-all duration-300">
                <Phone className="w-5 h-5 mr-2" />
                Call 020-8488-8653
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-600">4.7/5</span>
              </div>
              <div className="text-gray-600">
                <span className="font-semibold">261+ Reviews</span> on Google
              </div>
            </div>
          </div>

          {/* Right Content - Service Card */}
          <div className="relative">
            <Card className="bg-white p-8 shadow-2xl border-0 rounded-2xl">
              <div className="text-center space-y-6">
                <div className="bg-[#51DC8A] w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Book with UK Hybrid Automotive Online
                  </h3>
                  <p className="text-gray-600">
                    Get an instant price for your MOT or service and book for free.
                  </p>
                </div>

                <div className="space-y-4">
                  <Button className="w-full bg-gradient-to-r from-[#51DC8A] to-[#45c77d] text-white py-4 text-lg font-medium rounded-lg transition-all duration-300 transform hover:scale-105">
                    Check Vehicle Now
                  </Button>
                  <p className="text-sm text-gray-500">Powered By Rapid Car Check</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Quick Services:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#51DC8A] rounded-full"></div>
                      <span>Battery Repair</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#51DC8A] rounded-full"></div>
                      <span>MOT Testing</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#51DC8A] rounded-full"></div>
                      <span>Diagnostics</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#51DC8A] rounded-full"></div>
                      <span>Full Service</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Floating Elements */}
            <div className="absolute -top-6 -left-6 bg-blue-100 w-12 h-12 rounded-full opacity-20"></div>
            <div className="absolute -bottom-6 -right-6 bg-orange-100 w-16 h-16 rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;