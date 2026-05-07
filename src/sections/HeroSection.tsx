import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MagneticParticleField from './MagneticParticleField';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const nameWrapperRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        nameRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.6'
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          '-=0.2'
        );

      // Scroll-based fade out
      gsap.to(nameWrapperRef.current, {
        y: -100,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-[#0A0A0A]"
    >
      <MagneticParticleField />

      <div className="absolute inset-0 flex flex-col justify-center items-center z-10 px-6">
        <p
          ref={subtitleRef}
          className="text-xs uppercase tracking-[0.3em] text-[#6F7D6D] mb-4"
        >
          Developer
        </p>

        <div ref={nameWrapperRef}>
          <h1
            ref={nameRef}
            className="text-center"
          >
            <span className="block text-5xl md:text-7xl lg:text-8xl font-serif italic text-[#F4F4F0] leading-none">
              John Philip
            </span>
            <span className="block text-6xl md:text-8xl lg:text-9xl font-serif italic text-[#03CD69] glow-jade-text leading-none mt-2">
              Ilog
            </span>
          </h1>
        </div>

        <div
          ref={descRef}
          className="mt-8 max-w-md mx-auto text-center"
        >
          <p className="text-sm md:text-base text-[#6F7D6D] leading-relaxed">
            3rd Year IT Student crafting digital experiences from Burgos, Pangasinan.
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-[#6F7D6D]">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#03CD69] to-transparent animate-pulse" />
      </div>

      {/* Bottom gradient */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
    </section>
  );
}
