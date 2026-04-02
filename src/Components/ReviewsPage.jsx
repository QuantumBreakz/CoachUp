import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import TestimonialCarousel from './Testomonail';
import FAQ from './FAQ';

const ReviewsPage = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Client Success Stories</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Real results from athletes who committed to the process. Your journey to peak performance starts with inspiration from those who have already crossed the finish line.
          </p>
        </div>

        <section className="mb-40">
          <TestimonialCarousel />
        </section>

        <section className="mb-40 bg-zinc-900 rounded-3xl p-12 md:p-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Frequently Asked Questions</h2>
          <FAQ />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ReviewsPage;
