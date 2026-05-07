import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current,
          { opacity: 0, x: -40 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      if (rightRef.current) {
        const children = Array.from(rightRef.current.children);
        gsap.fromTo(
          children,
          { opacity: 0, x: 40 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.12,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const contactCards = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: 'Phone',
      value: '0991-936-7540',
      href: 'tel:09919367540',
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: 'johnphilipilog0@gmail.com',
      href: 'mailto:johnphilipilog0@gmail.com',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: 'Burgos, Pangasinan',
      href: '#',
    },
  ];

  const socialLinks = [
    {
      icon: <Github className="w-5 h-5" />,
      label: 'GitHub',
      href: '#',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      href: '#',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full py-24 md:py-32"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left - CTA Text */}
          <div ref={leftRef}>
            <p className="text-xs uppercase tracking-widest text-[#6F7D6D] mb-4">
              Get in touch
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[#F4F4F0] leading-tight">
              Let&apos;s build something{' '}
              <span className="text-[#03CD69]">extraordinary.</span>
            </h2>
            <p className="mt-6 text-[#6F7D6D] text-lg leading-relaxed max-w-md">
              I&apos;m always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>

            {/* Social Links */}
            <div className="mt-10 flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="liquid-glass p-3 rounded-xl text-[#F4F4F0] hover:text-[#03CD69] hover:border-[#03CD69]/30 transition-all duration-300 group"
                  aria-label={link.label}
                >
                  <span className="transition-transform duration-300 group-hover:scale-110 inline-block">
                    {link.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right - Contact Cards */}
          <div ref={rightRef} className="flex flex-col gap-4">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                className="liquid-glass rounded-xl p-5 flex items-center gap-4 group hover:border-[#03CD69]/30 transition-all duration-300 cursor-pointer"
              >
                <div className="w-10 h-10 rounded-lg bg-[rgba(3,205,105,0.1)] flex items-center justify-center text-[#03CD69] group-hover:bg-[rgba(3,205,105,0.2)] transition-colors duration-300 shrink-0">
                  {card.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] uppercase tracking-widest text-[#6F7D6D] mb-1">
                    {card.label}
                  </p>
                  <p className="text-[#F4F4F0] font-medium group-hover:text-[#03CD69] transition-colors duration-300 truncate">
                    {card.value}
                  </p>
                </div>
                <ExternalLink className="w-4 h-4 text-[#6F7D6D] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>
            ))}

            {/* HotelEase Quick Link Card */}
            <a
              href="https://hotel-reservation.infinityfree.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-glass rounded-xl p-5 flex items-center gap-4 group hover:border-[#03CD69]/30 transition-all duration-300 cursor-pointer mt-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[rgba(3,205,105,0.1)] flex items-center justify-center text-[#03CD69] overflow-hidden shrink-0">
                <img
                  src="/assets/hotelsease-reveal.jpg"
                  alt="HotelEase"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-[#6F7D6D] mb-1">
                  Featured Project
                </p>
                <p className="text-[#F4F4F0] font-medium group-hover:text-[#03CD69] transition-colors duration-300 truncate">
                  HotelEase — Hotel Reservation System
                </p>
              </div>
              <ExternalLink className="w-4 h-4 text-[#6F7D6D] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
            </a>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-[rgba(255,255,255,0.05)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[#6F7D6D]">
              <span className="font-serif italic text-[#F4F4F0]">JP</span> — John Philip Ilog
            </p>
            <p className="text-xs text-[#6F7D6D]">
              3rd Year IT Student — Burgos, Pangasinan
            </p>
            <p className="text-xs text-[#6F7D6D]">
              Built with passion & code
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
