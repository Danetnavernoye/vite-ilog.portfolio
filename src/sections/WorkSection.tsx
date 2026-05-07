import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: 'Inventory Pro',
    description: 'Stock management system with real-time tracking.',
    tags: ['PHP', 'MySQL'],
    image: '/assets/hero-hotelsease.jpg',
  },
  {
    name: 'HotelEase',
    description: 'Hotel Reservation Management System with booking, room management, and admin dashboard.',
    tags: ['HTML', 'CSS', 'PHP', 'MySQL'],
    featured: true,
    link: 'https://hotel-reservation.infinityfree.me/',
    image: '/assets/hotelsease-reveal.jpg',
  },
  {
    name: 'TaskFlow',
    description: 'Collaborative project management dashboard.',
    tags: ['HTML', 'CSS', 'JS'],
    image: '/assets/hero-hotelsease.jpg',
  },
  {
    name: 'CodeCraft',
    description: 'Online code editor with syntax highlighting.',
    tags: ['JavaScript', 'CSS'],
    image: '/assets/hero-hotelsease.jpg',
  },
  {
    name: 'TechStack Explorer',
    description: 'Interactive technology learning platform.',
    tags: ['React', 'Node.js'],
    image: '/assets/hotelsease-reveal.jpg',
  },
  {
    name: 'ServerMonitor',
    description: 'Real-time server health monitoring tool.',
    tags: ['PHP', 'MySQL'],
    image: '/assets/hero-hotelsease.jpg',
  },
  {
    name: 'MobileFirst',
    description: 'Responsive mobile-first web application.',
    tags: ['HTML', 'CSS'],
    image: '/assets/hotelsease-reveal.jpg',
  },
  {
    name: 'DesignHub',
    description: 'UI component library for rapid prototyping.',
    tags: ['CSS', 'JavaScript'],
    image: '/assets/hero-hotelsease.jpg',
  },
  {
    name: 'DataViz',
    description: 'Interactive data visualization dashboard.',
    tags: ['PHP', 'MySQL', 'JS'],
    image: '/assets/hotelsease-reveal.jpg',
  },
];

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Cards 3D perspective animation
      const validCards = cardsRef.current.filter(Boolean);
      if (validCards.length > 0) {
        gsap.fromTo(
          validCards,
          {
            opacity: 0,
            y: 60,
            rotateY: 15,
            rotateX: -10,
          },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            rotateX: 0,
            stagger: 0.1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const setCardRef = (index: number) => (el: HTMLDivElement | null) => {
    cardsRef.current[index] = el;
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="w-full py-24 md:py-32 bg-[#0A0A0A]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div ref={headingRef} className="mb-16">
          <p className="text-xs uppercase tracking-widest text-[#6F7D6D] mb-4">
            Featured
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif italic text-[#F4F4F0]">
            Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
          {projects.map((project, index) => (
            <div
              key={project.name}
              ref={setCardRef(index)}
              className="group relative preserve-3d"
            >
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block liquid-glass rounded-xl overflow-hidden hover:border-[#03CD69]/30 transition-all duration-500"
                >
                  <ProjectCardContent project={project} />
                </a>
              ) : (
                <div className="liquid-glass rounded-xl overflow-hidden hover:border-[#03CD69]/30 transition-all duration-500">
                  <ProjectCardContent project={project} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCardContent({ project }: { project: typeof projects[0] }) {
  return (
    <>
      <div className="relative aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        {project.featured && (
          <div className="absolute top-4 left-4 px-2 py-1 rounded bg-[#03CD69]/20 border border-[#03CD69]/30">
            <span className="text-[10px] uppercase tracking-wider text-[#03CD69] font-medium">
              Featured
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-medium text-[#F4F4F0] group-hover:text-[#03CD69] transition-colors duration-300">
            {project.name}
          </h3>
          {project.link && (
            <ExternalLink className="w-4 h-4 text-[#6F7D6D] opacity-0 group-hover:opacity-100 transition-all duration-300" />
          )}
        </div>
        <p className="text-sm text-[#6F7D6D] mb-4 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded-md text-[10px] uppercase tracking-wider bg-[rgba(255,255,255,0.05)] text-[#6F7D6D] border border-[rgba(255,255,255,0.08)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
