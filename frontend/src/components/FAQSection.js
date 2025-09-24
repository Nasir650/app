import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { mockFAQs } from "./mock";

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState(0);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? -1 : index);
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-indigo-600 text-white mb-4 px-4 py-2">FAQ's</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Get answers to common questions about our hybrid vehicle services.
          </p>
        </div>

        <div className="space-y-4">
          {mockFAQs.map((faq, index) => (
            <Card 
              key={faq.id} 
              className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
                openFAQ === index ? 'ring-2 ring-[#51DC8A]' : ''
              }`}
            >
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      openFAQ === index ? 'bg-[#51DC8A] text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <HelpCircle className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`transition-transform duration-300 ${
                    openFAQ === index ? 'rotate-180' : ''
                  }`}>
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  </div>
                </button>
                
                <div className={`overflow-hidden transition-all duration-300 ${
                  openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="px-6 pb-6">
                    <div className="pl-12">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Still Have Questions?
              </h3>
              <p className="text-gray-600 mb-6">
                Our expert team is ready to help with any specific questions about your hybrid vehicle.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-[#51DC8A] hover:bg-[#45c77d] text-white px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                  Contact Our Experts
                </button>
                <button className="border border-[#51DC8A] text-[#51DC8A] hover:bg-[#51DC8A] hover:text-white px-8 py-3 rounded-lg font-medium transition-all duration-300">
                  Call 020-8488-8653
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;