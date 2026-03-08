import { Button } from "@/components/ui/button";
import { ArrowDown, Linkedin, Mail } from "lucide-react";
import HeroBackground from "./HeroBackground";
import portrait from "@/assets/portrait.jpg";
import { motion } from "framer-motion";

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25, // More pronounced stagger
      delayChildren: 0.3,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 50, filter: "blur(12px)", scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 10,
      mass: 0.8
    },
  },
};

const portraitVariants: any = {
  hidden: { opacity: 0, scale: 0.6, rotate: -15, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 60,
      damping: 14,
      delay: 0.5
    },
  },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 py-24">
        {/* Left: Text - 60% */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-[3] text-center lg:text-left pt-10"
        >
          <motion.div variants={itemVariants} className="inline-block mb-6">
            <span className="text-gold font-body text-sm md:text-base tracking-[0.25em] uppercase px-5 py-2 rounded-full border border-gold/40 bg-gold/10 backdrop-blur-md shadow-[0_0_15px_rgba(235,186,108,0.2)]">
              CSR & Impact Strategist
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-8 text-foreground tracking-tight"
          >
            Seereen Akhtar <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-[#f3d39a] to-gold bg-[length:200%_auto] animate-gradient">Choudhury</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10 text-muted-foreground"
          >
            Strategic CSR professional with 7 years driving social impact across rural livelihoods,
            gender empowerment, and digital inclusion — partnering with corporates, foundations, and
            governments to create measurable change.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <Button variant="hero" size="lg" className="transform transition-transform hover:scale-105" asChild>
              <a href="#impact">View Impact Portfolio</a>
            </Button>
            <Button variant="heroOutline" size="lg" className="transform transition-transform hover:scale-105 group" asChild>
              <a href="#contact">
                <Mail size={18} className="transition-transform group-hover:rotate-12" />
                Get in Touch
              </a>
            </Button>
            <Button variant="outline" size="lg" className="bg-transparent border-gold text-gold hover:bg-gold hover:text-navy transition-all font-medium border-2 hover:scale-105" asChild>
              <a href="/Resume.pdf" download="Seereen_Akhtar_Choudhury_Resume.pdf">
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex gap-4 mt-8 justify-center lg:justify-start"
          >
            <a
              href="https://linkedin.com/in/seereen-akhtar-choudhury-73b210198"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/50 hover:text-gold transition-all hover:scale-125 hover:-translate-y-1 block"
            >
              <Linkedin size={24} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Portrait - 40% */}
        <motion.div
          variants={portraitVariants}
          initial="hidden"
          animate="visible"
          className="flex-[2] flex justify-center lg:justify-end"
        >
          {/* Continuous floating animation wrapper */}
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute -inset-4 bg-gradient-to-br from-gold/40 to-forest/40 rounded-2xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src={portrait}
                alt="Seereen Akhtar Choudhury"
                className="relative w-64 md:w-80 lg:w-[380px] rounded-2xl shadow-2xl object-cover aspect-[3/4] border border-white/20 group-hover:border-gold/50 transition-colors duration-500"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={28} className="text-gold/60" />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;
