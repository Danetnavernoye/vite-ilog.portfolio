import { useEffect, useRef, useState } from 'react';

interface NavigationProps {
  onNavigate: (id: string) => void;
}

export default function Navigation({ onNavigate }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Work', id: 'work' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-[rgba(255,255,255,0.05)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button
            onClick={() => onNavigate('hero')}
            className="font-serif italic text-xl text-[#F4F4F0] hover:text-[#03CD69] transition-colors duration-300"
          >
            JP
          </button>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="text-sm text-[#6F7D6D] hover:text-[#F4F4F0] transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#03CD69] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <div className="md:hidden">
            {/* Mobile menu could be added here */}
            <button
              onClick={() => onNavigate('contact')}
              className="text-sm text-[#03CD69] font-medium"
            >
              Menu
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
