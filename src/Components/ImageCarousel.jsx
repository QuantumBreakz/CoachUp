import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const images = [
  'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1594882645126-14020914d58d?q=80&w=2085&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
];

const ImageCarousel = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const totalWidth = scrollContainer.scrollWidth;
    const viewportWidth = scrollContainer.offsetWidth;

    // Duplicate content for seamless loop
    const clone = scrollContainer.innerHTML;
    scrollContainer.innerHTML += clone;

    const ctx = gsap.context(() => {
      gsap.to(scrollContainer, {
        x: -totalWidth,
        duration: 30,
        ease: 'none',
        repeat: -1,
        onReverseComplete: () => {
          gsap.set(scrollContainer, { x: 0 });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full overflow-hidden py-12 bg-black/50 backdrop-blur-sm relative">
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-black to-transparent z-10" />
      
      <div 
        ref={scrollRef} 
        className="flex whitespace-nowrap gap-6"
        style={{ width: 'max-content' }}
      >
        {images.map((src, idx) => (
          <div 
            key={idx} 
            className="w-[400px] h-[250px] rounded-2xl overflow-hidden glass border-white/10 flex-shrink-0"
          >
            <img 
              src={src} 
              alt={`Athlete ${idx}`} 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110" 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
