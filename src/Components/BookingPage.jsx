import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const BookingPage = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const calendlyUrl = import.meta.env.VITE_CALENDLY_LINK || 'https://calendly.com/your-profile';

  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8">Elevate Your Training</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-16 underline-offset-4 decoration-white/20 underline">
          Book a 1-on-1 discovery call to identify your performance gaps and map out a path to elite-level success.
        </p>

        <section 
          className="calendly-inline-widget min-h-[700px] w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm overflow-hidden" 
          data-url={calendlyUrl}
        />
        
        <p className="mt-8 text-gray-500 italic">
          *If you have specific questions before booking, please visit our Contact page.
        </p>
      </main>

      <Footer />
    </div>
  );
};

export default BookingPage;
