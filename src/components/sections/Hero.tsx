'use client';

import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import { Button } from '../ui/button';
import { TypingAnimation } from '../TypingAnimation';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 z-10 relative before:absolute before:inset-0 before:bg-black/60 before:z-[-1]">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block">Merhaba, Ben </span>
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent block py-2">
              [Mehmet Burçhan Gürses]
            </span>
          </motion.h1>

          <motion.div
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8 h-8 sm:h-12 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <TypingAnimation
              texts={[
                'Full-Stack Developer',
                'Yazılım Geliştirici',
                'React Uzmanı',
                'Modern Web Teknolojileri',
              ]}
              className="text-lg sm:text-xl md:text-2xl text-center"
            />
          </motion.div>

          <motion.p
            className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-xl sm:max-w-2xl mx-auto leading-relaxed px-4 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Modern web teknolojileri ile kullanıcı dostu ve performanslı uygulamalar geliştiriyorum.
            Yenilikçi çözümler üretmek ve teknolojinin gücünü kullanarak değer yaratmak için buradayım.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-blue-500 hover:bg-blue-600 text-white group"
            >
              İletişime Geç
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white"
            >
              <Download className="mr-2 h-4 w-4" />
              CV İndir
            </Button>
          </motion.div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block">
          <div className="w-6 h-10 border-2 border-blue-500 rounded-full flex justify-center animate-bounce">
            <div className="w-1 h-3 bg-blue-500 rounded-full mt-2" />
          </div>
        </div>
      </div>

      
    </section>
  );
}