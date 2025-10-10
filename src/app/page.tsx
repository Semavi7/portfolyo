'use client'
import * as motion from "motion/react-client";
import { Toaster } from '@/components/ui/sonner';
import { Navigation } from '@/components/Navigation';
import { MobileNavigation } from '@/components/MobileNavigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import LetterGlitch from "@/components/LetterGlitch";

export default function Home() {
  return (
    <motion.div
      className="min-h-screen text-foreground"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Navigation */}
      <Navigation />
      <MobileNavigation />

      {/* Theme Toggle */}
      <ThemeToggle />

      <div className="fixed inset-0 -z-20">
        <LetterGlitch
          glitchSpeed={80}
          smooth={true}
          centerVignette={false}
          outerVignette={false}
        />
      </div>


      {/* Main Content */}

      {/* Hero Section */}
      <Hero />

      
      <div className="relative bg-background">
        {/* About Section */}
        <About />
        {/* Skills Section */}
        <Skills />
        {/* Projects Section */}
        <Projects />
        {/* Experience Section */}
        <Experience />
        {/* Contact Section */}
        <Contact />


        {/* Footer */}
        <motion.footer
          className="relative py-8 px-4 border-t border-border/50 bg-muted/30"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 [Adınız]. Modern teknolojiler ile ❤️ ile geliştirildi.
            </p>
            <p className="text-muted-foreground text-xs mt-2">
              React • Next.js • TypeScript • Tailwind CSS • Framer Motion
            </p>
            {/* Admin Panel Button */}
            <div className="mt-4 space-y-2">
              <button
                onClick={() => {
                  const navigateFunc = (window as any).navigate;
                  if (navigateFunc) {
                    navigateFunc('/admin');
                  } else {
                    // Fallback - force page reload to admin
                    window.location.href = window.location.origin + '/admin';
                  }
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded-lg hover:bg-blue-500/20 transition-colors duration-200 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Admin Panel
              </button>
              {/* Debug Test Button */}
              <div>
                <button
                  onClick={() => {
                    alert('Current URL: ' + window.location.pathname + '\nNavigate function: ' + typeof (window as any).navigate);
                  }}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
                >
                  Debug Info
                </button>
              </div>
            </div>
          </div>
        </motion.footer>

      </div>
      {/* Toast Notifications */}
      <Toaster position="top-right" />
    </motion.div>
  );
}
