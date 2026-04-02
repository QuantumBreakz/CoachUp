import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Contact from './Contact';
import ReadyForSingIn from './Ready';
import TestimonialCarousel from './Testomonail';

const ContactPage = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="mb-20">
          <Contact />
        </div>

        <section className="mt-40 mb-40">
          <TestimonialCarousel />
        </section>

        <section className="bgImgBanner bgImage bg-repeat bg-cover bg-bottom grayscale-50 rounded-3xl overflow-hidden py-24">
          <div className="w-full h-full flex items-center justify-center">
            <ReadyForSingIn />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
