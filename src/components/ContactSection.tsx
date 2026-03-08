import { Button } from "@/components/ui/button";
import { Mail, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding navy-gradient">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gold text-sm tracking-[0.15em] uppercase mb-2 font-body">Connect</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: "hsl(210, 20%, 97%)" }}>
            Let's Create Impact Together
          </h2>
          <p className="text-lg max-w-xl mx-auto mb-10" style={{ color: "hsla(210, 20%, 92%, 0.7)" }}>
            Open to consulting, collaborations, speaking engagements, and leadership roles in CSR and social impact.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Button variant="hero" size="lg" asChild>
            <a href="mailto:seereenchoudhury11@gmail.com">
              <Mail size={18} />
              Email Me
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="https://linkedin.com/in/seereen-akhtar-choudhury-73b210198" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} />
              LinkedIn
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
