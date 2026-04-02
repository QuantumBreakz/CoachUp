import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import CoachingPlanSingle from './Coaching';
import ReadyForSignIn from './Ready';

const CoachingPage = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      
      <main className="pt-20">
        <CoachingPlanSingle />
        
        <section className="bg-zinc-900 py-24">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Invest in Your Excellence</h2>
            <p className="text-gray-400 text-lg mb-10">
              Each plan is designed to push your boundaries while ensuring sustainable progress. No plateaus, only peak performance.
            </p>
          </div>
        </section>

        <section className="bgImgBanner bgImage bg-repeat bg-cover bg-bottom grayscale-50 py-24">
          <ReadyForSignIn />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CoachingPage;
