import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GraduationCap, Award } from "lucide-react";

const education = [
  { degree: "M.A. in Sociology and Social Anthropology", institution: "Tata Institute of Social Sciences", period: "2017 – 2019" },
  { degree: "B.A. in Sociology", institution: "University of Delhi", period: "2014 – 2017" },
];

const certifications = [
  "Introduction to ESG – Corporate Finance Institute",
  "Sustainability and Corporate ESG – Reliance Foundation",
  "Tableau Desktop for Data Analysis and Visualization – Udemy",
];

const EducationSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="section-padding bg-muted/50">
      <div ref={ref} className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body">Credentials</p>
          <h2 className="section-title">Education & Certifications</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Education */}
          <div className={`glass-card p-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "200ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <GraduationCap size={20} className="text-accent" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">Education</h3>
            </div>
            <div className="space-y-4">
              {education.map((e) => (
                <div key={e.degree} className="border-l-2 border-accent/30 pl-4">
                  <p className="font-semibold text-foreground">{e.degree}</p>
                  <p className="text-sm text-muted-foreground">{e.institution}</p>
                  <p className="text-xs text-muted-foreground mt-1">{e.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className={`glass-card p-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: "350ms" }}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <Award size={20} className="text-secondary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground">Certifications</h3>
            </div>
            <div className="space-y-3">
              {certifications.map((c) => (
                <div key={c} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                  <p className="text-sm text-muted-foreground">{c}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
