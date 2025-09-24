import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Battery, Cog, CheckCircle, Circle, ArrowRight } from "lucide-react";
import { mockOffers } from "./mock";

const iconMap = {
  Battery, Cog, CheckCircle, Circle
};

const OffersSection = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-orange-500 text-white mb-4 px-4 py-2">What We Offer</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Specialized Automotive Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide comprehensive automotive services with specialized expertise 
            in hybrid vehicle technology and maintenance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {mockOffers.map((offer) => {
            const IconComponent = iconMap[offer.icon];
            
            return (
              <Card key={offer.id} className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 border-0 bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="bg-gradient-to-br from-[#51DC8A] to-[#45c77d] p-8 text-white relative">
                    <div className="absolute top-4 right-4 opacity-20">
                      <IconComponent className="w-16 h-16" />
                    </div>
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-4">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {offer.subtitle}
                    </p>
                    
                    <button className="flex items-center text-[#51DC8A] font-medium group-hover:text-[#45c77d] transition-colors duration-300">
                      Learn More 
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-gray-900 to-gray-800 text-white border-0 overflow-hidden relative">
            <CardContent className="p-12 relative z-10">
              <div className="absolute inset-0 bg-gradient-to-r from-[#51DC8A] to-[#45c77d] opacity-10"></div>
              <h3 className="text-3xl font-bold mb-4">
                Ready to Get Started?
              </h3>
              <p className="text-gray-300 mb-8 max-w-2xl mx-auto text-lg">
                Contact us today for professional hybrid vehicle services. 
                We're here to keep your car running smoothly and efficiently.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-[#51DC8A] hover:bg-[#45c77d] text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 transform hover:scale-105">
                  Schedule Service
                </button>
                <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300">
                  Call Now: 020-8488-8653
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default OffersSection;