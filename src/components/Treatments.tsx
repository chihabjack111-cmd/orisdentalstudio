import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ArrowRight } from 'lucide-react';

interface Treatment {
  id: number;
  name: string;
  category: string;
  description: string;
  duration: string;
  price_from: string;
}

export default function Treatments() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const header = useScrollReveal(0.1);

  useEffect(() => {
    fetch('/api/treatments')
      .then(res => res.json())
      .then(data => { setTreatments(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const categories = ['all', ...new Set(treatments.map(t => t.category))];
  const filtered = activeCategory === 'all' ? treatments : treatments.filter(t => t.category === activeCategory);

  return (
    <section id="treatments" className="py-32 md:py-44 bg-cream relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={header.ref} className="mb-20">
          <div className={`reveal-fade ${header.isRevealed ? 'revealed' : ''}`}>
            <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Treatments</span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1]">
                Precision treatments
                <br />
                <span className="italic">tailored</span> to you
              </h2>
              <p className="text-navy/60 text-base leading-[1.8] font-light md:text-right">
                Every treatment plan is individually crafted following comprehensive 
                diagnostic assessment. We combine advanced technology with artisanal 
                attention to detail.
              </p>
            </div>
          </div>
        </div>

        {/* Category filters */}
        <div className={`reveal-fade stagger-2 ${header.isRevealed ? 'revealed' : ''} flex flex-wrap gap-3 mb-16`}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-[11px] tracking-[0.15em] uppercase font-medium px-5 py-2.5 border transition-all duration-400 ${
                activeCategory === cat
                  ? 'bg-navy text-cream border-navy'
                  : 'border-navy/15 text-navy/60 hover:border-teal hover:text-teal'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-teal/30 border-t-teal rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-0">
            {filtered.map((treatment, index) => (
              <TreatmentRow key={treatment.id} treatment={treatment} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function TreatmentRow({ treatment, index }: { treatment: Treatment; index: number }) {
  const reveal = useScrollReveal(0.2);

  return (
    <div
      ref={reveal.ref}
      className={`reveal-fade stagger-${Math.min(index + 1, 6)} ${reveal.isRevealed ? 'revealed' : ''} group border-t border-navy/8 py-8 md:py-10 cursor-pointer transition-all duration-300 hover:bg-soft-gray/50 hover:px-6 -mx-6`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
        <div className="md:col-span-1">
          <span className="text-[11px] text-navy/30 font-medium">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className="md:col-span-4">
          <h3 className="font-serif text-xl md:text-2xl text-navy group-hover:text-teal transition-colors duration-300">
            {treatment.name}
          </h3>
        </div>
        <div className="md:col-span-4">
          <p className="text-navy/50 text-sm leading-relaxed font-light">
            {treatment.description}
          </p>
        </div>
        <div className="md:col-span-2 flex items-center gap-4">
          <span className="text-[11px] tracking-wide text-navy/40">{treatment.duration}</span>
          <span className="text-navy/15">|</span>
          <span className="text-[11px] tracking-wide text-navy/40">From {treatment.price_from}</span>
        </div>
        <div className="md:col-span-1 flex justify-end">
          <ArrowRight size={18} className="text-navy/20 group-hover:text-teal group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </div>
    </div>
  );
}
