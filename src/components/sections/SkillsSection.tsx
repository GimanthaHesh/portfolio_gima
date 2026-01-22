import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "Python", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "C", level: 80 },
      { name: "C++", level: 75 },
      { name: "Java", level: 70 },
      { name: "C#", level: 65 },
      { name: "HTML/CSS", level: 90 },
      { name: "SQL", level: 80 },
    ],
    color: "neon-cyan",
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React", level: 85 },
      { name: "React Native", level: 80 },
      { name: "Node.js", level: 75 },
      { name: ".NET", level: 60 },
    ],
    color: "neon-purple",
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "MySQL", level: 70 },
    ],
    color: "neon-amber",
  },
  {
    title: "Tools & Others",
    skills: [
      { name: "Git/GitHub", level: 85 },
      { name: "MS Office", level: 90 },
      { name: "VS Code", level: 90 },
      { name: "Figma", level: 65 },
    ],
    color: "neon-pink",
  },
];

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      <div className="absolute top-1/2 -right-32 w-96 h-96 bg-neon-amber/10 rounded-full blur-[100px]" />
      
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Technologies and tools I work with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.15 }}
              className="glass-card p-6 rounded-2xl hover:neon-border transition-all"
            >
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center space-x-2">
                <span className={`w-3 h-3 rounded-full bg-${category.color}`} />
                <span>{category.title}</span>
              </h3>

              <div className="space-y-4">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: catIndex * 0.15 + index * 0.05 }}
                    className="group"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: catIndex * 0.15 + index * 0.1 }}
                        className={`h-full rounded-full bg-gradient-to-r from-${category.color} to-${category.color}/50`}
                        style={{
                          boxShadow: `0 0 10px hsl(var(--${category.color}) / 0.5)`,
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating skill badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {["Problem Solving", "Team Leadership", "Communication", "Analytical Thinking", "Adaptability"].map(
            (skill, index) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.1, y: -5 }}
                className="px-5 py-2 glass-card rounded-full text-sm font-medium text-primary hover:neon-border cursor-default transition-all"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {skill}
              </motion.span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
};
