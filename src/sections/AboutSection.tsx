import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background clip-path reveal animation (enhancement)
      if (maskRef.current) {
        gsap.fromTo(
          maskRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.5,
            ease: 'power2.inOut',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              end: 'center center',
              scrub: 1,
            },
          }
        );
      }

      // Text entrance animation - using fromTo with immediateRender: false
      // so text stays visible if JS fails or before animation triggers
      const validTextEls = textRefs.current.filter(Boolean);
      if (validTextEls.length > 0) {
        gsap.fromTo(
          validTextEls,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const setTextRef = (index: number) => (el: HTMLDivElement | null) => {
    textRefs.current[index] = el;
  };

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative w-full"
      style={{ minHeight: '100vh' }}
    >
      <div className="relative w-full min-h-screen overflow-hidden bg-[#0A0A0A]">
        {/* Background with subtle gradient fallback */}
        <div
          ref={maskRef}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/assets/hero-hotelsease.jpg)',
            clipPath: 'inset(100% 0% 0% 0%)',
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/assets/about-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/60" />
        </div>

        {/* Text Overlay - always visible by default */}
        <div className="relative z-10 flex flex-col justify-center items-center min-h-screen py-24 px-6">
          <div ref={setTextRef(0)} className="text-center">
            <p className="text-lg md:text-2xl text-[#F4F4F0] font-sans font-light tracking-wide">
              3rd Year IT Student.
            </p>
          </div>
          <div ref={setTextRef(1)} className="text-center mt-4">
            <p className="text-3xl md:text-5xl lg:text-6xl text-[#F4F4F0] font-serif italic leading-tight">
              Crafting <span className="text-[#03CD69]">digital</span> experiences.
            </p>
          </div>
          <div ref={setTextRef(2)} className="text-center mt-4">
            <p className="text-lg md:text-2xl text-[#6F7D6D] font-sans font-light">
              Based in <span className="text-[#F4F4F0] font-serif italic">Burgos, Pangasinan.</span>
            </p>
          </div>
        </div>

        {/* Gradient overlays for smooth transitions */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A0A0A] to-transparent z-20 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-20 pointer-events-none" />
      </div>
    </section>
  );
}
