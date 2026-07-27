import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'The Welcome',
    description: 'Arrive to a considered environment — warm materials, natural light, and a team who know your name before you speak.',
    icon: '01',
  },
  {
    title: 'The Consultation',
    description: 'An unhurried conversation where we listen, assess, and collaboratively design a treatment plan aligned with your goals.',
    icon: '02',
  },
  {
    title: 'The Treatment',
    description: 'Clinical excellence delivered with genuine care. Noise-cancelling headphones, weighted blankets, and sedation options available.',
    icon: '03',
  },
  {
    title: 'The Aftercare',
    description: 'Your relationship with us doesn\'t end at the chair. Structured follow-ups and direct access to your clinician, always.',
    icon: '04',
  },
];

export default function Experience() {
  const header = useScrollReveal(0.1);

  return (
    <section id="experience" className="py-32 md:py-44 bg-cream relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header with image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 items-center">
          <div ref={header.ref}>
            <span className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6`}>
              The Experience
            </span>
            <h2 className={`reveal-fade stagger-1 ${header.isRevealed ? 'revealed' : ''} font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1]`}>
              Designed around
              <br />
              <span className="italic">how you feel</span>,
              <br />
              not just what you need
            </h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <img
              src="/images/experience.jpg"
              alt="ORIS patient experience"
              className="w-full aspect-[16/10] object-cover"
            />
          </motion.div>
        </div>

        {/* Experience steps - unique overlapping layout */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-navy/8 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.title} experience={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  const reveal = useScrollReveal(0.2);

  return (
    <motion.div
      ref={reveal.ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`relative ${index % 2 !== 0 ? 'md:mt-16' : ''}`}
    >
      <div className="bg-soft-gray p-8 hover:bg-white hover:shadow-[0_8px_40px_rgba(32,48,64,0.06)] transition-all duration-500 group">
        {/* Step number */}
        <div className="flex items-center gap-4 mb-6">
          <span className="font-serif text-3xl text-teal/60 group-hover:text-teal transition-colors duration-300">
            {experience.icon}
          </span>
          <div className="w-8 h-px bg-teal/30 group-hover:w-12 transition-all duration-500" />
        </div>
        
        <h3 className="font-serif text-xl text-navy mb-4">{experience.title}</h3>
        <p className="text-navy/50 text-sm leading-[1.8] font-light">
          {experience.description}
        </p>
      </div>
    </motion.div>
  );
}
