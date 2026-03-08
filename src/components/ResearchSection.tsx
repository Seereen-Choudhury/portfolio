import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import { FileText, BarChart3, Globe2, ArrowRight } from "lucide-react";
import csrDataImg from "@/assets/csr-data.jpg";
import csrSustainabilityImg from "@/assets/csr-sustainability.jpg";
import csrKnowledgeImg from "@/assets/csr-knowledge-exchange.jpg";

const insights = [
  {
    icon: FileText,
    title: "Impact Documentation & Storytelling",
    desc: "Authored case studies, evaluation reports, and impact narratives across platforms for partners like HP, Microsoft, and Tata Steel.",
    image: csrSustainabilityImg,
    stats: "15+ Reports Published",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Program Evaluation",
    desc: "Designed baseline, midline, and endline evaluations using participatory methods. Built analytics dashboards in Tableau.",
    image: csrDataImg,
    stats: "20+ Evaluations Led",
  },
  {
    icon: Globe2,
    title: "Global Knowledge Exchange",
    desc: "Published evaluation findings in global learning forums and coordinated cross-country MEL exchange at The Hunger Project.",
    image: csrKnowledgeImg,
    stats: "5+ Countries Engaged",
  },
];

const ResearchSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="research" className="section-padding bg-background">
      <div ref={ref} className="max-w-6xl mx-auto">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body">Insights</p>
          <h2 className="section-title">Research & Reports</h2>
          <p className="section-subtitle mb-12">
            Translating data into actionable insights for stronger social programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((item, i) => {
            const Icon = item.icon;
            const isHovered = hoveredIdx === i;
            return (
              <div
                key={item.title}
                className={`glass-card overflow-hidden transition-all duration-500 cursor-pointer group ${isHovered ? "shadow-2xl -translate-y-2 scale-[1.02]" : "hover:shadow-xl hover:-translate-y-1"
                  } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/20 to-transparent transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-60"}`} />
                  <span className={`absolute bottom-3 left-3 text-xs font-semibold px-3 py-1 rounded-full bg-accent text-accent-foreground transition-all duration-300 ${isHovered ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                    {item.stats}
                  </span>
                </div>
                <div className="p-8 text-center">
                  <div className={`w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5 transition-all duration-500 ${isHovered ? "bg-accent/20 scale-110" : ""}`}>
                    <Icon size={28} className="text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-3 text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
