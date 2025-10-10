'use client';

import { motion } from 'motion/react';
import { Calendar, MapPin, Building, GraduationCap } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

const experiences = [
  {
    id: 1,
    type: 'work',
    title: 'Senior Full-Stack Developer',
    company: '[Şirket Adı]',
    location: 'İstanbul, Türkiye',
    period: '2022 - Şu an',
    description: 'Modern web uygulamaları geliştirme, takım liderliği ve mentorluk görevleri. React, Next.js ve .NET Core teknolojileri ile büyük ölçekli projelerde çalıştım.',
    technologies: ['React', 'Next.js', '.NET Core', 'Azure', 'TypeScript'],
    current: true,
  },
  {
    id: 2,
    type: 'work',
    title: 'Frontend Developer',
    company: '[Şirket Adı]',
    location: 'İstanbul, Türkiye',
    period: '2020 - 2022',
    description: 'Kullanıcı arayüzü geliştirme ve optimizasyon çalışmaları. Responsive tasarım ve performans optimizasyonu konularında uzmanlaştım.',
    technologies: ['React', 'JavaScript', 'CSS3', 'Webpack'],
    current: false,
  },
  {
    id: 3,
    type: 'education',
    title: 'Bilgisayar Mühendisliği',
    company: '[Üniversite Adı]',
    location: 'İstanbul, Türkiye',
    period: '2016 - 2020',
    description: 'Yazılım geliştirme, algoritma tasarımı ve veri yapıları konularında kapsamlı eğitim aldım. Mezuniyet projesi: E-ticaret platformu.',
    technologies: ['Java', 'C++', 'Python', 'SQL'],
    current: false,
  },
  {
    id: 4,
    type: 'education',
    title: 'Modern JavaScript Bootcamp',
    company: '[Eğitim Kurumu]',
    location: 'Online',
    period: '2019',
    description: 'React, Node.js ve modern JavaScript ekosistemi üzerine yoğun eğitim programı. Birçok pratik proje geliştirdim.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    current: false,
  },
  {
    id: 5,
    type: 'work',
    title: 'Junior Developer',
    company: '[Şirket Adı]',
    location: 'Ankara, Türkiye',
    period: '2019 - 2020',
    description: 'Yazılım geliştirme kariyerime başladığım ilk pozisyon. Temel web teknolojileri ve takım çalışması deneyimi kazandım.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP'],
    current: false,
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl mb-4">Deneyim & Eğitim</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Yazılım geliştirme yolculuğum ve aldığım eğitimler.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-blue-500 opacity-20" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                className="relative"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-6 w-4 h-4 rounded-full border-4 border-background bg-blue-500 z-10">
                  {exp.current && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-blue-500"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    />
                  )}
                </div>

                {/* Experience Card */}
                <div className="ml-16">
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-blue-500/20 hover:border-blue-500/40">
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 mb-2">
                            {exp.type === 'work' ? (
                              <Building className="w-4 h-4 text-blue-500" />
                            ) : (
                              <GraduationCap className="w-4 h-4 text-green-500" />
                            )}
                            <Badge variant={exp.type === 'work' ? 'default' : 'secondary'}>
                              {exp.type === 'work' ? 'İş Deneyimi' : 'Eğitim'}
                            </Badge>
                            {exp.current && (
                              <Badge className="bg-green-500 text-white">Devam Ediyor</Badge>
                            )}
                          </div>
                          
                          <h3 className="text-lg">{exp.title}</h3>
                          <p className="text-blue-500">{exp.company}</p>
                        </div>
                        
                        <div className="space-y-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* İstatistikler */}
        <motion.div
          className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {[
            { label: 'Yıl Deneyim', value: '4+' },
            { label: 'Tamamlanan Proje', value: '25+' },
            { label: 'Kullanılan Teknoloji', value: '15+' },
            { label: 'Mutlu Müşteri', value: '10+' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 rounded-lg bg-card border border-border/50"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
            >
              <div className="text-xl sm:text-2xl text-blue-500 mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}