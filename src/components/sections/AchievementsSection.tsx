import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Users, Star, Medal, Heart } from "lucide-react";

const leadership = [
  { role: "President", organization: "Vanni Vogue Camera Club", icon: Star },
  { role: "Editor", organization: "Students' Union", icon: Users },
  { role: "Faculty Board Rep", organization: "University of Jaffna", icon: Users },
  { role: "Swimming Captain", organization: "SLUG Games 2025", icon: Medal },
  { role: "Media Director", organization: "Leo Club", icon: Star },
];

const achievements = [
  { title: "SLUG Games Swimming Captain", year: "2025", type: "Leadership" },
  { title: "2nd Place - CODEZPARK v6.0", year: "2023", type: "Competition" },
  { title: "1st Place - Badminton", year: "Multiple", type: "Sports" },
  { title: "1st Place - Swimming", year: "Multiple", type: "Sports" },
  { title: "1st Place - Chess", year: "Multiple", type: "Sports" },
];

const volunteer = [
  { org: "IEEE", role: "Volunteer" },
  { org: "AIESEC", role: "Volunteer" },
];

export const AchievementsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="achievements" className="relative py-20 overflow-hidden bg-card/30">
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-neon-amber/10 rounded-full blur-[128px]" />

      <div ref={ref} className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">
            Leadership & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Leading teams and achieving excellence beyond academics
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Leadership Roles */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-foreground flex items-center space-x-2 mb-6">
              <Users className="w-5 h-5 text-primary" />
              <span>Leadership Positions</span>
            </h3>
            
            {leadership.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                whileHover={{ x: 10, scale: 1.02 }}
                className="glass-card p-4 rounded-xl hover:neon-border transition-all flex items-center space-x-4"
              >
                <div className="p-2 rounded-lg bg-primary/10">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{item.role}</p>
                  <p className="text-sm text-muted-foreground">{item.organization}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-foreground flex items-center space-x-2 mb-6">
              <Trophy className="w-5 h-5 text-accent" />
              <span>Achievements</span>
            </h3>
            
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02, y: -3 }}
                className="glass-card p-4 rounded-xl hover:neon-border-purple transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <Medal className="w-5 h-5 text-accent flex-shrink-0" />
                    <p className="font-medium text-foreground">{item.title}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent font-mono">
                    {item.year}
                  </span>
                </div>
                <span className="inline-block mt-2 text-xs px-2 py-0.5 rounded bg-secondary/10 text-secondary">
                  {item.type}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Volunteer Work */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold text-foreground flex items-center space-x-2 mb-6">
              <Heart className="w-5 h-5 text-destructive" />
              <span>Volunteer Work</span>
            </h3>
            
            {volunteer.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                whileHover={{ x: -10, scale: 1.02 }}
                className="glass-card p-6 rounded-xl hover:neon-border transition-all text-center"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-lg font-bold text-background">{item.org[0]}</span>
                </div>
                <p className="font-semibold text-foreground">{item.org}</p>
                <p className="text-sm text-muted-foreground">{item.role}</p>
              </motion.div>
            ))}

            {/* Additional stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="glass-card p-6 rounded-xl neon-border mt-4"
            >
              <div className="text-center">
                <div className="text-4xl font-display font-bold gradient-text mb-2">10+</div>
                <p className="text-muted-foreground">Years of Sports Excellence</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
