import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Deputy Manager – Usha Social Services",
    org: "Usha International Ltd.",
    period: "July 2024 – Present",
    highlights: [
      "Leading implementation of the Usha Silai School program Pan India, enabling 43,000+ rural women to access livelihood",
      "Designing and delivering donor proposals, pitch decks, and engagement plans",
      "Building and improving monitoring and evaluation (M&E) systems, data management processes, and dashboard reporting",
      "Leading content development for the Usha Silai App, creating training videos and digital learning modules",
      "Collaborating with government departments, NGOs, and community institutions to strengthen market linkages and entrepreneurship support system",
    ],
  },
  {
    role: "Research and Data Associate (MEL)",
    org: "The Hunger Project",
    period: "Jan 2023 – Dec 2023",
    highlights: [
      "Led evaluation of gender equity programs aligned with SDG targets",
      "Designed impact evaluations using participatory approaches",
      "Published findings in global learning forums",
      "Managed KOBO, ODK platforms for data collection and dashboards",
    ],
  },
  {
    role: "Assistant Manager – Monitoring & Evaluation",
    org: "NIIT Foundation",
    period: "Sep 2021 – Jan 2023",
    highlights: [
      "Led monitoring and evaluation strategy for national skilling programmes",
      "Developed LFA-based frameworks aligned with OECD-DAC criteria and CSR indicators.",
      "Produced evaluation reports, sustainability strategies, and donor presentations for partners like HP, Microsoft, and Tata Steel.",
      "Managed a cross-functional MEL team ensuring data accuracy and timely reporting.",
    ],
  },
  {
    role: "Project Associate",
    org: "HCL Foundation",
    period: "Jun 2019 – Aug 2021",
    highlights: [
      "Implemented capacity-building programs for teachers focusing on ICT integration and NEP 2020 alignment.",
      "Developed AR/VR-based learning modules to enhance digital education.",
      "Led rollout of UPOER platform with Uttar Pradesh Government for accessible e-learning content.",
      "Facilitated literacy programs on financial inclusion for rural women.",
    ],
  },
];

const ExperienceSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="section-padding bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body">Experience</p>
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-subtitle mb-12">
            Building impact across corporates, foundations, and research institutions.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.15, type: "spring", stiffness: 100 }}
                className="relative pl-0 md:pl-16"
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-3.5 top-1 w-5 h-5 rounded-full bg-accent items-center justify-center shadow-[0_0_10px_rgba(255,180,50,0.5)]">
                  <Briefcase size={12} className="text-accent-foreground" />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass-card p-6 border-l-4 border-l-gold group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-gold transition-colors">{exp.role}</h3>
                      <p className="text-accent text-sm font-medium">{exp.org}</p>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 sm:mt-0 bg-secondary/20 px-3 py-1 rounded-full">{exp.period}</p>
                  </div>
                  <ul className="space-y-1.5">
                    {exp.highlights.map((h) => (
                      <li key={h} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/50 mt-1.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
