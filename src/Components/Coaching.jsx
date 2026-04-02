import React, { useEffect, useRef } from 'react';
import { FaArrowUpRightFromSquare, FaCreditCard } from 'react-icons/fa6';
import { loadStripe } from '@stripe/stripe-js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const plans = [
  {
    id: import.meta.env.VITE_STRIPE_PRICE_BASIC || 'price_basic_placeholder',
    name: 'Basic',
    price: '$59/month',
    features: [
      'Free initial consultation',
      '1× per 2 weeks training plan update',
      'Weekly checking'
    ],
    image: './images/runner2.jpg'
  },
  {
    id: import.meta.env.VITE_STRIPE_PRICE_STANDARD || 'price_standard_placeholder',
    name: 'Standard',
    price: '$89/month',
    features: [
      'Everything in Basic',
      'Weekly training plan updates',
      'Monthly video call',
      'Race strategy planning'
    ],
    image: './images/runner.jpg'
  },
  {
    id: import.meta.env.VITE_STRIPE_PRICE_PREMIUM || 'price_premium_placeholder',
    name: 'Premium',
    price: '$129/month',
    features: [
      'Everything in Standard',
      'Unlimited adjustments',
      'Real-time performance tracking',
      'Nutrition guidance'
    ],
    image: './images/m2.jpg'
  }
];

export default function CoachingPlanSingle() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        }
      });
    });
    return () => ctx.revert();
  }, []);

  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1.02,
      duration: 0.4,
      ease: 'power2.out',
      borderColor: 'rgba(255, 255, 255, 0.4)'
    });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      scale: 1,
      duration: 0.4,
      ease: 'power2.out',
      borderColor: 'rgba(255, 255, 255, 0.1)'
    });
  };

  const handleCheckout = async (priceId) => {
    const stripe = await stripePromise;
    if (!stripe) {
      console.error("Stripe.js failed to load.");
      return;
    }

    console.log(`Redirecting to Stripe Checkout for price: ${priceId}`);
    
    // The price IDs should be real IDs from Stripe dashboard
    const { error } = await stripe.redirectToCheckout({
      lineItems: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      successUrl: window.location.origin + '/',
      cancelUrl: window.location.origin + '/coaching',
    });

    if (error) {
      console.error("Stripe checkout error:", error.message);
      alert(`Checkout Error: ${error.message}. Please ensure the Price ID is valid in your .env file.`);
    }
  };

  return (
    <section id='coaching' ref={sectionRef} className="w-full px-4 py-32 mesh-gradient text-white flex flex-col items-center">
      <h2 className="text-4xl md:text-6xl font-bold text-center mb-24 tracking-tighter">
        Coaching Plans
      </h2>

      {/* Cards */}
      <div className="flex flex-col gap-16 items-center w-full max-w-5xl">
        {plans.map((plan, index) => (
          <div
            key={index}
            ref={el => cardsRef.current[index] = el}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="glass-dark sticky top-[120px] overflow-hidden flex flex-col md:flex-row w-full border border-white/10"
          >
         
            <div className="w-full md:w-1/2 p-6 h-72 md:h-auto overflow-hidden">
              <img
                src={plan.image}
                alt={plan.name}
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div className="p-10 md:p-14 flex flex-col justify-between gap-10 w-full md:w-1/2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">{plan.price}</span>
                <h3 className="text-4xl font-bold mt-3 mb-8">{plan.name}</h3>

                <ul className="space-y-5">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 border border-white/20">
                        <span className="text-[12px] text-white">✓</span>
                      </div>
                      <span className="text-white/70 font-medium text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-5">
                <button 
                  onClick={() => handleCheckout(plan.id)}
                  className="flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full font-bold hover:bg-white/90 transition-all shadow-xl"
                >
                  <FaCreditCard />
                  Join Now
                </button>
                <button className="flex items-center gap-3 border border-white/20 text-white px-10 py-5 rounded-full font-bold hover:bg-white hover:text-black transition-all">
                  <a href='/contact'>Learn More</a>  
                  <FaArrowUpRightFromSquare className="text-sm" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
