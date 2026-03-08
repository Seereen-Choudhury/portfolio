import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Target, Users, Globe, TrendingUp } from "lucide-react";
import csrCommunityImg from "@/assets/csr-community.jpg";
import { motion } from "framer-motion";

const pillars = [
  { icon: Target, title: "Strategic Impact", desc: "Designing programs aligned with SDGs and CSR regulations" },
  { icon: Users, title: "Partnership Building", desc: "Bridging corporates, nonprofits, and government agencies" },
  { icon: Globe, title: "Social Inclusion", desc: "Driving gender empowerment and digital inclusion" },
  { icon: TrendingUp, title: "Data-Driven M&E", desc: "Rigorous monitoring, evaluation, and impact documentation" },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="section-padding bg-background">
      <div ref={ref} className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body">About</p>
          <h2 className="section-title">My approach to Social Impact</h2>
        </motion.div>

        {/* Image + text row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col lg:flex-row gap-10 mb-14"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="lg:w-2/5 rounded-2xl overflow-hidden shadow-2xl flex-shrink-0 border border-white/10"
          >
            <img
              src={csrCommunityImg}
              alt="Community development and collaboration"
              className="w-full h-64 lg:h-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <div className="lg:w-3/5 flex items-center">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I believe in creating sustainable, measurable social change through strategic partnerships,
              rigorous evaluation, and community-centered program design. My work spans corporates,
              foundations, and research institutions — always with equity and inclusion at the core.
              With 7 years of experience, I've partnered with organizations like Usha International,
              The Hunger Project, NIIT Foundation, and HCL Foundation to design and scale impact programs
              across rural livelihoods, gender empowerment, and digital education.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card p-6 cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
