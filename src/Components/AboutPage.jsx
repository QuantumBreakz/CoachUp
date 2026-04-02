import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Target, Users, Zap } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      
      <main className="pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto">
        <section className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Elevating Your Potential</h1>
          <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
            We are dedicated to providing elite-level coaching for athletes and professionals who are serious about their growth. Our mission is to bridge the gap between where you are and where you want to be through personalized, data-driven strategies.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div className="p-8 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-white transition-colors">
            <Target className="w-12 h-12 mb-6 text-white" />
            <h3 className="text-2xl font-semibold mb-4">Precision Coaching</h3>
            <p className="text-gray-400">Tailored programs designed specifically for your unique goals and physiology.</p>
          </div>
          <div className="p-8 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-white transition-colors">
            <Users className="w-12 h-12 mb-6 text-white" />
            <h3 className="text-2xl font-semibold mb-4">Community Focused</h3>
            <p className="text-gray-400">Join a network of high-performers pushing each other to reach new heights.</p>
          </div>
          <div className="p-8 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-white transition-colors">
            <Zap className="w-12 h-12 mb-6 text-white" />
            <h3 className="text-2xl font-semibold mb-4">Results Driven</h3>
            <p className="text-gray-400">We don't just coach; we deliver measurable improvements in performance.</p>
          </div>
        </section>

        <section className="bg-zinc-900 rounded-3xl p-12 md:p-20 relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Philosophy</h2>
            <p className="text-lg text-gray-300 max-w-2xl mb-12">
              We believe that excellence is not an accident. It's the result of high intention, sincere effort, and intelligent execution. Our approach combines traditional discipline with modern performance science.
            </p>
            <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
              Join Our Journey
            </button>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
