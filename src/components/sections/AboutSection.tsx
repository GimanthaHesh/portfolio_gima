import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Briefcase, Award, GraduationCap } from "lucide-react";

const stats = [
  { icon: GraduationCap, value: "3.57", label: "GPA / 4.0", suffix: "" },
  { icon: Briefcase, value: "2", label: "Projects Completed", suffix: "+" },
  { icon: Code, value: "10", label: "Programming Languages", suffix: "+" },
  { icon: Award, value: "5", label: "Leadership Roles", suffix: "+" },
];

const techStack = [
  "Python", "JavaScript", "React", "React Native", "Node.js", 
  "MongoDB", "C", "C++", "Java", "Git"
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-20 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute -top-32 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-[100px]" />
      
      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Passionate about transforming ideas into reality through code
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card p-8 rounded-2xl">
              <p className="text-lg text-foreground leading-relaxed">
                I'm a passionate <span className="text-primary font-semibold">IT undergraduate</span> at the University of Jaffna, 
                with a deep love for software development and problem-solving. My journey in tech began with curiosity 
                and has evolved into a dedicated pursuit of excellence.
              </p>
              <p className="text-lg text-foreground leading-relaxed mt-4">
                I specialize in building modern web and mobile applications using technologies like 
                <span className="text-secondary font-semibold"> React</span>, 
                <span className="text-secondary font-semibold"> React Native</span>, and 
                <span className="text-secondary font-semibold"> Python</span>. 
                I believe in writing clean, efficient code and creating user experiences that make a difference.
              </p>
            </div>

            {/* Tech Stack */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Tech Stack</h3>
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.4 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -3 }}
                    className="px-4 py-2 glass-card rounded-full text-sm font-medium text-primary hover:neon-border cursor-default transition-all"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 rounded-2xl text-center hover:neon-border transition-all group"
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-4 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-3xl md:text-4xl font-display font-bold gradient-text">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
