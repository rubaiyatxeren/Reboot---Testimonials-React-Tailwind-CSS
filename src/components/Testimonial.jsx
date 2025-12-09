import { React, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from "react-icons/fa";

function Testimonial({ reviews }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  const nextReview = () => {
    setIndex((prevIndex) => {
      if (prevIndex === reviews.length - 1) return 0;
      return prevIndex + 1;
    });
  };

  const prevReview = () => {
    setIndex((prevIndex) => {
      if (prevIndex === 0) return reviews.length - 1;
      return prevIndex - 1;
    });
  };

  const randomReview = () => {
    let randomIndex = Math.floor(Math.random() * reviews.length);
    while (randomIndex === index && reviews.length > 1) {
      randomIndex = Math.floor(Math.random() * reviews.length);
    }
    setIndex(randomIndex);
  };

  return (
    <div className="text-center">
      {/* Profile Image Container */}
      <div className="relative mb-6">
        <div className="w-40 h-40 mx-auto relative">
          {/* Image with border */}
          <img
            src={review.image}
            alt={review.alt}
            className="w-full h-full rounded-full object-cover border-4 border-gray-300 shadow-md"
          />

          {/* Quote Icon - EXACT POSITION as in design */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white p-3 rounded-full shadow-lg">
            <FaQuoteRight className="text-2xl text-blue-500" />
          </div>
        </div>
      </div>

      {/* Name */}
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{review.name}</h2>

      <div>
        {/* Job Title - EXACT STYLE as in design */}
        <p className="text-sm text-blue-500 font-semibold mb-6 uppercase tracking-wider">
          {review.job}
        </p>
      </div>

      {/* Testimonial Text - EXACT LAYOUT as in design */}
      <div className="text-gray-700 mb-8">
        <p className="text-md leading-relaxed mb-4">{review.text}</p>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center space-x-8 mb-6">
        <button
          onClick={prevReview}
          className="p-4 text-blue-500 bg-gray-100 rounded-full hover:text-blue-700 transition-colors"
          aria-label="Previous"
        >
          <FaChevronLeft className="text-xl" />
        </button>

        <button
          onClick={nextReview}
          className="p-4 text-blue-500 bg-gray-100 rounded-full hover:text-blue-700 transition-colors"
          aria-label="Next"
        >
          <FaChevronRight className="text-xl" />
        </button>
      </div>

      {/* Surprise Me Button - EXACT STYLE as in design */}
      <div>
        <button
          onClick={randomReview}
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-md transition-colors shadow hover:shadow-md"
        >
          Surprise Me
        </button>
      </div>
    </div>
  );
}

export default Testimonial;
