'use client';

import { motion } from 'motion/react';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';

const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 90, icon: '⚛️' },
      { name: 'Next.js', level: 85, icon: '🔺' },
      { name: 'TypeScript', level: 88, icon: '🔷' },
      { name: 'JavaScript', level: 92, icon: '🟨' },
      { name: 'Tailwind CSS', level: 90, icon: '🎨' },
      { name: 'HTML/CSS', level: 95, icon: '📝' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 85, icon: '🟢' },
      { name: '.NET Core', level: 80, icon: '🔵' },
      { name: 'C#', level: 82, icon: '💜' },
      { name: 'Express.js', level: 78, icon: '🚀' },
      { name: 'MongoDB', level: 75, icon: '🍃' },
      { name: 'PostgreSQL', level: 73, icon: '🐘' },
    ],
  },
  {
    category: 'Araçlar & Diğer',
    items: [
      { name: 'Git', level: 88, icon: '📚' },
      { name: 'Docker', level: 70, icon: '🐳' },
      { name: 'AWS', level: 65, icon: '☁️' },
      { name: 'Figma', level: 80, icon: '🎯' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Postman', level: 85, icon: '📡' },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl mb-4">Yetenekler</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Modern web teknolojileri ve araçları kullanarak projeler geliştiriyorum.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              className="space-y-4 sm:space-y-6"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            >
              <div className="text-center">
                <Badge variant="secondary" className="text-sm sm:text-base px-3 sm:px-4 py-1 sm:py-2 bg-blue-500/10 text-blue-500 border-blue-500/20">
                  {category.category}
                </Badge>
              </div>

              <div className="space-y-3 sm:space-y-4">
                {category.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    className="bg-card rounded-lg p-3 sm:p-4 border border-border/50 hover:border-blue-500/30 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-base sm:text-lg">{skill.icon}</span>
                        <span className="text-sm sm:text-base">{skill.name}</span>
                      </div>
                      <span className="text-xs sm:text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                    >
                      <Progress 
                        value={skill.level} 
                        className="h-1.5 sm:h-2"
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ek Yetenekler - Badge Formatında */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3 className="text-xl mb-6">Diğer Teknolojiler</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'Redux', 'GraphQL', 'Jest', 'Cypress', 'Webpack', 'Vite',
              'Firebase', 'Supabase', 'Prisma', 'Stripe', 'WebSockets', 'REST APIs'
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Badge 
                  variant="outline" 
                  className="px-3 py-1 hover:bg-blue-500/10 hover:border-blue-500/50 transition-colors cursor-default"
                >
                  {tech}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}