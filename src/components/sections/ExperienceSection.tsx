import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar, Building } from "lucide-react";

const experiences = [
  {
    title: "Quality Auditor",
    company: "Texlan Center",
    period: "Nov 2021 - Oct 2022",
    description: "Conducted thorough quality audits ensuring product standards and compliance. Developed systematic approaches to identify and resolve quality issues.",
    skills: ["Quality Control", "Documentation", "Analysis"],
  },
  {
    title: "Quality Assurance Analyst",
    company: "R-Pac Lanka Pvt",
    period: "Jan 2021 - Oct 2021",
    description: "Analyzed product quality metrics and implemented improvement strategies. Collaborated with teams to maintain high-quality standards across production.",
    skills: ["QA Analysis", "Team Collaboration", "Process Improvement"],
  },
];

export const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-20 overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[100px]" />

      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Professional journey and industry exposure
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-primary transform -translate-x-1/2 mt-8">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" />
                  </div>

                  {/* Content */}
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"} pl-8 md:pl-0`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="glass-card p-6 rounded-2xl hover:neon-border transition-all"
                    >
                      <div className="flex items-start justify-between flex-wrap gap-2 mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-xl bg-primary/10">
                            <Briefcase className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                              <Building className="w-4 h-4" />
                              <span>{exp.company}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-primary font-mono">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 text-xs rounded-full bg-secondary/10 text-secondary font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
