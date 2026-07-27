import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: loaded ? 1 : 1.1 }}
          transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <img
            src="/images/hero-clinic.jpg"
            alt="ORIS Dental Studio interior"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-20 md:pb-32 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">
              Established 2009 — London
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 50 }}
            transition={{ delay: 0.7, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl text-navy leading-[0.95] mb-8"
          >
            Dentistry
            <br />
            <span className="italic text-navy/80">as an art</span>
            <br />
            form
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
            transition={{ delay: 1, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-navy/60 text-base md:text-lg max-w-md leading-relaxed mb-10 font-light"
          >
            Where precision engineering meets refined aesthetics. 
            A dental experience designed around you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#booking"
              onClick={(e) => { e.preventDefault(); document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="premium-btn inline-flex items-center justify-center bg-navy text-cream text-[12px] tracking-[0.15em] uppercase font-medium px-8 py-4 hover:bg-teal transition-colors duration-500"
            >
              Schedule Your Visit
            </a>
            <a
              href="#philosophy"
              onClick={(e) => { e.preventDefault(); document.querySelector('#philosophy')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center justify-center text-[12px] tracking-[0.15em] uppercase font-medium px-8 py-4 text-navy/70 border border-navy/15 hover:border-teal hover:text-teal transition-all duration-500"
            >
              Our Approach
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-navy/40 rotate-90 origin-center translate-y-4">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-navy/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
