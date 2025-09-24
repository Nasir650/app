import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { mockReviews } from "./mock";

const ReviewsSection = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % mockReviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + mockReviews.length) % mockReviews.length);
  };

  return (
    <section id="reviews" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-blue-600 text-white mb-4 px-4 py-2">Customer Reviews</Badge>
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-2xl font-bold text-gray-900">4.7</span>
            </div>
            <div className="text-gray-600">
              Based on <span className="font-semibold">261 reviews</span>
            </div>
          </div>
          <p className="text-lg text-gray-600">Powered by Google Reviews</p>
        </div>

        {/* Featured Review Carousel */}
        <div className="relative max-w-4xl mx-auto mb-16">
          <Card className="bg-white border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="relative bg-gradient-to-r from-[#51DC8A] to-[#45c77d] p-8 text-white">
                <Quote className="w-12 h-12 opacity-30 absolute top-6 right-6" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold">
                        {mockReviews[currentReview].name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{mockReviews[currentReview].name}</h3>
                      <p className="opacity-90">{mockReviews[currentReview].timeAgo}</p>
                    </div>
                    <div className="ml-auto flex">
                      {[1,2,3,4,5].map((star) => (
                        <Star key={star} className="w-5 h-5 fill-white text-white" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-8">
                <p className="text-gray-700 text-lg leading-relaxed">
                  "{mockReviews[currentReview].text}"
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevReview}
              className="rounded-full border-[#51DC8A] text-[#51DC8A] hover:bg-[#51DC8A] hover:text-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <div className="flex gap-2">
              {mockReviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentReview(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentReview ? 'bg-[#51DC8A] w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextReview}
              className="rounded-full border-[#51DC8A] text-[#51DC8A] hover:bg-[#51DC8A] hover:text-white"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Review Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockReviews.slice(0, 3).map((review) => (
            <Card key={review.id} className="bg-white hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#51DC8A] to-[#45c77d] rounded-full flex items-center justify-center text-white font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.timeAgo}</p>
                  </div>
                  <div className="ml-auto flex">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {review.text.length > 120 ? `${review.text.substring(0, 120)}...` : review.text}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button className="bg-[#51DC8A] hover:bg-[#45c77d] text-white px-8 py-3 text-lg font-medium rounded-lg transition-all duration-300 transform hover:scale-105">
            Leave Your Review
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;