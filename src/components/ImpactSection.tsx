import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";
import csrWomenImg from "@/assets/csr-women-empowerment.jpg";
import csrGenderImg from "@/assets/csr-gender-equity.jpg";
import csrEducationImg from "@/assets/csr-education.jpg";
import { motion } from "framer-motion";

const counters = [
  { value: 7, suffix: "", label: "Years of Experience" },
  { value: 50, suffix: "+", label: "Partners Engaged" },
  { value: 10000, suffix: "+", label: "Lives Impacted" },
  { value: 4, suffix: "", label: "Sectors Covered" },
];

const caseStudies = [
  {
    title: "Usha Silai Program",
    org: "Usha International Ltd.",
    desc: "Led CSR strategy and impact documentation for national-level women's livelihood campaigns, strengthening data reliability and storytelling across platforms.",
    tags: ["Rural Livelihoods", "Gender Empowerment", "CSR Compliance"],
    image: csrWomenImg,
    category: "Gender Empowerment",
    year: "2024",
  },
  {
    title: "Gender Equity Evaluation",
    org: "The Hunger Project",
    desc: "Evaluated grassroots women leaders and adolescent girls programs aligned with SDG targets using participatory approaches — published findings globally.",
    tags: ["SDGs", "M&E", "Research"],
    image: csrGenderImg,
    category: "Impact Assessment",
    year: "2023",
  },
  {
    title: "Digital Education & UPOER Platform",
    org: "HCL Foundation",
    desc: "Rolled out AR/VR learning modules and the UPOER platform with UP Government, enabling accessible e-learning for underserved communities.",
    tags: ["Digital Inclusion", "EdTech", "Government Partnership"],
    image: csrEducationImg,
    category: "Digital Inclusion",
    year: "2019",
  },
];

const AnimatedCounter = ({ target, suffix }: { target: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const { ref, isVisible } = useScrollReveal();

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl md:text-5xl font-bold text-accent">
        {count.toLocaleString()}{suffix}
      </p>
    </div>
  );
};

const ImpactSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="impact" className="section-padding bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body text-center">Impact</p>
          <h2 className="section-title text-center">Measurable Change</h2>
          <p className="section-subtitle mb-12 text-center mx-auto">
            A track record of designing and scaling social impact programs across India.
          </p>
        </motion.div>

        {/* Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {counters.map((c) => (
            <div key={c.label} className="text-center">
              <AnimatedCounter target={c.value} suffix={c.suffix} />
              <p className="text-sm text-muted-foreground mt-2">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Case Studies with images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-card overflow-hidden group"
            >
              {/* Image with overlay badges */}
              <div className="relative h-56 overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={cs.image}
                  alt={cs.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
                <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full bg-accent text-accent-foreground backdrop-blur-md shadow-lg">
                  {cs.category}
                </span>
                <span className="absolute top-4 right-4 text-xs font-medium px-2 py-1.5 rounded-md bg-background/90 text-foreground border border-border backdrop-blur-md shadow-lg">
                  {cs.year}
                </span>
              </div>

              <div className="p-8">
                <p className="text-xs text-accent font-semibold uppercase tracking-wider mb-2">{cs.org}</p>
                <h3 className="font-display text-2xl font-semibold mb-3 text-foreground group-hover:text-gold transition-colors">{cs.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed line-clamp-4">{cs.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {cs.tags.map((t) => (
                    <span key={t} className="text-[11px] px-3 py-1 rounded-full bg-accent/15 text-accent font-medium border border-accent/20">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
