import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Smartphone, Monitor } from "lucide-react";

const projects = [
  {
    title: "ShareMyRide",
    description: "Mobile ride-sharing app connecting drivers with passengers for affordable and eco-friendly travel.",
    longDescription: "A comprehensive mobile application built to revolutionize urban commuting by connecting drivers with passengers heading in the same direction. Features include real-time matching, route optimization, and secure payment integration.",
    techStack: ["React Native", "JavaScript", "Firebase", "Maps API"],
    year: "2025",
    features: ["Real-time matching", "Route optimization", "Affordable routes", "Eco-friendly travel"],
    icon: Smartphone,
    gradient: "from-neon-cyan to-neon-purple",
    demoLink: "#",
    codeLink: "https://github.com/gimantha01",
  },
  {
    title: "Canteen Management System",
    description: "Unified online ordering system for university canteens, reducing queues and improving efficiency.",
    longDescription: "A web-based platform designed to streamline food ordering across multiple university canteens. Students can browse menus, place orders, and track their food preparation status in real-time.",
    techStack: ["React", "Vite", "JavaScript", "Node.js"],
    year: "2024",
    features: ["Multi-canteen support", "Real-time tracking", "Reduced queue times", "Order management"],
    icon: Monitor,
    gradient: "from-neon-purple to-neon-pink",
    demoLink: "#",
    codeLink: "https://github.com/gimantha01",
  },
];

export const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-20 overflow-hidden bg-card/30">
      <div className="absolute -top-32 left-1/3 w-96 h-96 bg-neon-purple/10 rounded-full blur-[128px]" />

      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Showcasing my best work and technical expertise
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50, rotateY: -10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                rotateY: 5,
                z: 50,
              }}
              style={{ perspective: 1000 }}
              className="group"
            >
              <div className="project-card h-full relative">
                {/* Header with gradient */}
                <div className={`relative h-48 bg-gradient-to-br ${project.gradient} p-6 overflow-hidden`}>
                  <div className="absolute inset-0 bg-background/10" />
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-background/10 rounded-full blur-2xl" />
                  
                  <div className="relative z-10 h-full flex flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div className="p-3 rounded-xl bg-background/20 backdrop-blur-sm">
                        <project.icon className="w-8 h-8 text-background" />
                      </div>
                      <span className="px-3 py-1 text-sm font-mono bg-background/20 backdrop-blur-sm rounded-full text-background">
                        {project.year}
                      </span>
                    </div>
                    
                    <h3 className="text-2xl font-display font-bold text-background">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs rounded-md bg-muted text-muted-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm rounded-full border border-primary/30 text-primary font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-4">
                    <motion.a
                      href={project.demoLink}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 btn-neon flex items-center justify-center space-x-2 text-sm py-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>View Demo</span>
                    </motion.a>
                    <motion.a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 btn-outline-neon flex items-center justify-center space-x-2 text-sm py-2"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </motion.a>
                  </div>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-10 blur-xl`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
