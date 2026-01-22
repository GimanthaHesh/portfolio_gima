import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { GraduationCap, Award, ChevronDown, ChevronUp } from "lucide-react";

const education = [
  {
    degree: "BSc (Hons) in Information Technology",
    institution: "University of Jaffna",
    period: "Oct 2022 - Present",
    gpa: "GPA: 3.57/4.0",
    icon: GraduationCap,
    color: "primary",
  },
  {
    degree: "G.C.E. Advanced Level",
    institution: "Bandaranayake College, Gampaha",
    period: "2019",
    details: "Technology Stream",
    icon: GraduationCap,
    color: "secondary",
  },
  {
    degree: "G.C.E. Ordinary Level",
    institution: "Bandaranayake College, Gampaha",
    period: "2016",
    details: "Successfully completed",
    icon: GraduationCap,
    color: "accent",
  },
];

const certifications = [
  { name: "MongoDB Certificate", year: "2024", color: "neon-cyan" },
  { name: "C Language Certificate", year: "2024", color: "neon-purple" },
  { name: "Diploma in English", year: "2024", color: "neon-amber" },
  { name: "Graphic Design Certificate", year: "2017", color: "neon-cyan" },
  { name: "Computer Science Diploma", year: "2017", color: "neon-purple" },
];

export const EducationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showCerts, setShowCerts] = useState(false);

  return (
    <section id="education" className="relative py-20 overflow-hidden bg-card/30">
      <div className="absolute -bottom-32 left-0 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[100px]" />

      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Academic journey and professional certifications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent" />

            <div className="space-y-8">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                  className="relative pl-20"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-6 w-5 h-5 rounded-full bg-${item.color} border-4 border-background shadow-lg`}>
                    <div className={`absolute inset-0 rounded-full bg-${item.color} animate-ping opacity-30`} />
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 10 }}
                    className="glass-card p-6 rounded-2xl hover:neon-border transition-all"
                  >
                    <div className="flex items-start justify-between flex-wrap gap-2">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{item.degree}</h3>
                        <p className="text-primary font-medium mt-1">{item.institution}</p>
                      </div>
                      <span className="px-3 py-1 text-sm font-mono text-muted-foreground bg-muted rounded-full">
                        {item.period}
                      </span>
                    </div>
                    {item.gpa && (
                      <p className="mt-3 text-lg font-semibold gradient-text">{item.gpa}</p>
                    )}
                    {item.details && (
                      <p className="mt-2 text-muted-foreground">{item.details}</p>
                    )}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-card p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-xl bg-accent/10">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Certifications</h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowCerts(!showCerts)}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  {showCerts ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </motion.button>
              </div>

              <motion.div
                initial={false}
                animate={{ height: showCerts ? "auto" : "0" }}
                className="overflow-hidden"
              >
                <div className="space-y-3 pb-2">
                  {certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={showCerts ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 5 }}
                      className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full bg-${cert.color}`} />
                        <span className="font-medium text-foreground">{cert.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground font-mono">{cert.year}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {!showCerts && (
                <div className="flex flex-wrap gap-2">
                  {certifications.slice(0, 3).map((cert, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                    >
                      {cert.name}
                    </span>
                  ))}
                  <span className="px-3 py-1 text-sm rounded-full bg-muted text-muted-foreground">
                    +{certifications.length - 3} more
                  </span>
                </div>
              )}
            </div>

            {/* Education image placeholder */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative h-64 rounded-2xl overflow-hidden glass-card neon-border-purple"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 flex items-center justify-center">
                <div className="text-center">
                  <GraduationCap className="w-16 h-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold text-foreground">Education Journey</p>
                  <p className="text-sm text-muted-foreground">University of Jaffna</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
