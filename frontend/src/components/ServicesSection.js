import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  Battery, Wrench, RotateCcw, Search, Settings, 
  Snowflake, Circle, Cog, Disc, CheckCircle, Wind 
} from "lucide-react";
import { mockServices } from "./mock";

const iconMap = {
  Battery, Wrench, RotateCcw, Search, Settings,
  Snowflake, Circle, Cog, Disc, CheckCircle, Wind
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-[#51DC8A] text-white mb-4 px-4 py-2">Our Services</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Comprehensive Hybrid Vehicle Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From battery repair to full MOT servicing, we provide complete automotive 
            solutions for your hybrid vehicle with expert care and attention.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockServices.map((service) => {
            const IconComponent = iconMap[service.icon];
            
            return (
              <Card key={service.id} className="group hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-0 bg-gradient-to-br from-white to-gray-50">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#51DC8A] to-[#45c77d] rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="w-7 h-7 text-white" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#51DC8A] transition-colors duration-300">
                        {service.name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#51DC8A] rounded-lg transition-all duration-300"></div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need a Service? Get in Touch Today
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our certified technicians are ready to help with all your hybrid vehicle needs. 
              Contact us for a free consultation and quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-[#51DC8A] hover:bg-[#45c77d] text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                Get Free Quote
              </button>
              <button className="border border-[#51DC8A] text-[#51DC8A] hover:bg-[#51DC8A] hover:text-white px-8 py-3 rounded-lg font-medium transition-all duration-300">
                View All Services
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;