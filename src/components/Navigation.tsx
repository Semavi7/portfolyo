'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const navItems = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Hakkımda', href: '#about' },
  { name: 'Yetenekler', href: '#skills' },
  { name: 'Projeler', href: '#projects' },
  { name: 'Deneyim', href: '#experience' },
  { name: 'İletişim', href: '#contact' },
];

export function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.substring(1));
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.getElementById(href.substring(1));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40 backdrop-blur-xs border border-b border-white/20 rounded-full px-3 sm:px-6 py-2 sm:py-3 hidden md:block"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <ul className="flex space-x-2 sm:space-x-6">
        {navItems.map((item) => (
          <li key={item.name}>
            <button
              onClick={() => scrollToSection(item.href)}
              className={`relative px-2 sm:px-3 py-1 text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 ${
                activeSection === item.href.substring(1)
                  ? 'text-blue-500'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.name}
              {activeSection === item.href.substring(1) && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full"
                  layoutId="activeSection"
                />
              )}
            </button>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}