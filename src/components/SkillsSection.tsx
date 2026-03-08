import { useScrollReveal } from "@/hooks/useScrollReveal";
import { motion } from "framer-motion";
import { Target, Users, Globe2, BarChart3, PieChart, FileText, Briefcase, UserCheck, Languages as LangIcon, LaptopMinimal } from "lucide-react";

const coreSkills = [
  { name: "Project Management", icon: Briefcase },
  { name: "Monitoring & Evaluation", icon: BarChart3 },
  { name: "Impact Assessment", icon: Target },
  { name: "Research & Documentation", icon: FileText },
  { name: "Data Analytics", icon: PieChart },
  { name: "Stakeholder Engagement", icon: Users },
  { name: "CSR & ESG Strategy", icon: Globe2 },
  { name: "Team Leadership", icon: UserCheck },
];

const techSkills = [
  "Tableau", "Power BI", "PowerPoint", "Advanced Excel", "MS Office", "Google Workspace", "ODK", "KOBO", "Piktochart",
];

const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Professional" },
  { name: "Bengali", level: "Native" },
  { name: "Assamese", level: "Conversational" }
];

const SkillsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 md:px-0">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body text-center">Expertise</p>
          <h2 className="section-title text-center">Skills & Competencies</h2>
        </motion.div>

        {/* Three Column Layout - Compact */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

          {/* Core Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="glass-card p-5 border-t-4 border-t-accent flex flex-col"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-1.5 bg-accent/10 rounded-md text-accent">
                <Target size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">Core Competencies</h3>
            </div>

            <div className="flex flex-col gap-2 flex-grow">
              {coreSkills.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  whileHover={{ scale: 1.02, x: 3, backgroundColor: "hsl(var(--accent) / 0.1)" }}
                  className="flex items-center gap-3 p-2 rounded-md border border-transparent hover:border-accent/20 transition-all cursor-default"
                >
                  <s.icon size={16} className="text-accent shrink-0" />
                  <span className="font-medium text-foreground text-sm">{s.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Technical Tools */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass-card p-5 border-t-4 border-t-secondary relative overflow-hidden flex flex-col"
          >
            {/* Background decorative icon */}
            <LaptopMinimal size={140} className="absolute -right-8 -bottom-8 text-secondary/5 rotate-[-15deg] pointer-events-none" />

            <div className="flex items-center justify-center gap-2 mb-4 relative z-10">
              <div className="p-1.5 bg-secondary/10 rounded-md text-secondary">
                <LaptopMinimal size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">Technical Tools</h3>
            </div>

            <div className="flex flex-wrap justify-center content-start gap-x-4 gap-y-3 relative z-10 flex-grow px-2 py-4">
              {techSkills.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.05, y: -2, backgroundColor: "hsl(var(--secondary))", color: "white" }}
                  className="text-sm px-4 py-2 rounded-full border border-secondary/20 bg-background/80 backdrop-blur-sm text-secondary font-medium cursor-default shadow-sm transition-all duration-300"
                >
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-5 border-t-4 border-t-foreground flex flex-col"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="p-1.5 bg-foreground/10 rounded-md text-foreground">
                <LangIcon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">Languages</h3>
            </div>

            <div className="flex flex-col gap-3 flex-grow">
              {languages.map((l, i) => (
                <motion.div
                  key={l.name}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex flex-col gap-0.5 p-3 rounded-lg border border-border/50 bg-background/30 hover:border-foreground/30 hover:shadow-md transition-all cursor-default text-center group"
                >
                  <span className="font-semibold text-foreground text-sm group-hover:text-gold transition-colors">{l.name}</span>
                  <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">{l.level}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
