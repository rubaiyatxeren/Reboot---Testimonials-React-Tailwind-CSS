import React from "react";
import Testimonial from "./components/Testimonial";
import { reviews } from "./data";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Header - EXACT MATCH */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800">Our Testimonials</h1>
        </div>

        {/* Testimonial Card */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <Testimonial reviews={reviews} />
        </div>
      </div>
    </div>
  );
}

export default App;
