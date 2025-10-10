'use client';

import { motion } from 'motion/react';
import { Code, Music, BookOpen, Gamepad2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { ImageWithFallback } from '@/components/ui/ImageWithFallback';

const interests = [
  {
    icon: Code,
    title: 'Yazılım Geliştirme',
    description: 'Modern teknolojiler ve en iyi uygulamalar',
  },
  {
    icon: Music,
    title: 'Müzik',
    description: 'Farklı türlerde müzik dinleme ve keşfetme',
  },
  {
    icon: BookOpen,
    title: 'Tarih',
    description: 'Geçmişten günümüze insan hikayelerini öğrenme',
  },
  {
    icon: Gamepad2,
    title: 'Oyunlar',
    description: 'Strateji ve macera oyunları oynama',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl mb-4">Hakkımda</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Yazılım geliştirme tutkusu olan bir developer olarak, sürekli öğrenmeye ve gelişmeye odaklanıyorum.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 mx-auto rounded-2xl overflow-hidden border-4 border-blue-500/20 shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1753715613434-9c7cb58876b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXZlbG9wZXIlMjBzZXR1cHxlbnwxfHx8fDE3NTk0ODcwOTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Profile Photo"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <motion.div
                className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-blue-500 rounded-full flex items-center justify-center"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Code className="w-6 h-6 sm:w-6 sm:h-6 lg:w-8 lg:h-8 text-white" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6 order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="prose prose-base sm:prose-lg dark:prose-invert max-w-none">
              <p>
                Merhaba! Ben [Adınız], yazılım geliştirme alanında uzmanlaşmış bir Full-Stack Developer'ım. 
                Modern web teknolojileri kullanarak kullanıcı dostu ve performanslı uygulamalar geliştirmeyi seviyorum.
              </p>
              
              <p>
                Yazılım geliştirme serüvenim [X] yıl önce başladı ve o zamandan beri sürekli öğrenmeye ve 
                kendimi geliştirmeye odaklandım. React, Next.js, Node.js ve .NET Core gibi teknolojilerle 
                çalışarak birçok başarılı proje hayata geçirdim.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {interests.map((interest, index) => (
                <motion.div
                  key={interest.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-blue-500/20 hover:border-blue-500/40">
                    <CardContent className="p-3 sm:p-4">
                      <interest.icon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-500 mb-2" />
                      <h4 className="mb-1 text-sm sm:text-base">{interest.title}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground">{interest.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}