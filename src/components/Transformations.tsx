import { useScrollReveal } from '../hooks/useScrollReveal';
import { motion } from 'framer-motion';

const transformations = [
  {
    id: 1,
    patient: 'Sarah M.',
    age: 34,
    treatment: 'Porcelain Veneers',
    duration: '3 appointments over 4 weeks',
    description: 'Sarah sought a complete smile redesign to address minor chips and discolouration that had affected her confidence for years. We crafted eight ultra-thin porcelain veneers, each hand-coloured to achieve a natural, luminous result.',
    image: '/images/smile-1.jpg',
  },
  {
    id: 2,
    patient: 'James K.',
    age: 41,
    treatment: 'Full Arch Restoration',
    duration: '6 appointments over 8 weeks',
    description: 'After years of dental anxiety and neglect, James came to us ready for change. Through a combination of implant-supported crowns and precision whitening, we restored not just his smile but his confidence in professional settings.',
    image: '/images/smile-2.jpg',
  },
];

export default function Transformations() {
  const header = useScrollReveal(0.1);

  return (
    <section className="py-32 md:py-44 bg-navy relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={header.ref} className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} mb-20 md:mb-32`}>
          <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Smile Transformations</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.1] max-w-2xl">
            Real patients.
            <br />
            <span className="italic text-cream/70">Remarkable</span> results.
          </h2>
        </div>

        {/* Transformations */}
        <div className="space-y-24">
          {transformations.map((item, index) => (
            <TransformationCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TransformationCard({ item, index }: { item: typeof transformations[0]; index: number }) {
  const reveal = useScrollReveal(0.1);

  return (
    <div
      ref={reveal.ref}
      className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${index % 2 !== 0 ? 'md:direction-rtl' : ''}`}
    >
      {/* Image */}
      <div className={`md:col-span-5 ${index % 2 !== 0 ? 'md:col-start-8' : ''}`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative"
        >
          <img
            src={item.image}
            alt={`${item.patient} smile transformation`}
            className="w-full aspect-[4/5] object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <span className="text-cream/80 text-[11px] tracking-[0.15em] uppercase">{item.patient}</span>
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className={`md:col-span-6 ${index % 2 !== 0 ? 'md:col-start-1 md:row-start-1' : ''}`}>
        <div className={`reveal-fade stagger-2 ${reveal.isRevealed ? 'revealed' : ''}`}>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[11px] tracking-[0.15em] uppercase text-teal font-medium">{item.treatment}</span>
            <span className="w-8 h-px bg-teal/30" />
            <span className="text-[11px] tracking-wide text-cream/40">Age {item.age}</span>
          </div>
          
          <p className="text-cream/70 text-base leading-[1.9] mb-8 font-light">
            {item.description}
          </p>

          <div className="flex items-center gap-6 pt-6 border-t border-cream/10">
            <div>
              <span className="block text-[10px] tracking-[0.15em] uppercase text-cream/30 mb-1">Timeline</span>
              <span className="text-cream/60 text-sm">{item.duration}</span>
            </div>
          </div>

          <a
            href="#booking"
            onClick={(e) => { e.preventDefault(); document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="inline-flex items-center gap-3 mt-10 text-[12px] tracking-[0.12em] uppercase font-medium text-teal hover:text-cream transition-colors duration-400 group"
          >
            Begin your transformation
            <span className="w-6 h-px bg-teal group-hover:w-10 group-hover:bg-cream transition-all duration-400" />
          </a>
        </div>
      </div>
    </div>
  );
}
