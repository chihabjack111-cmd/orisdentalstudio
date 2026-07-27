import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState<number | null>(null);
  const header = useScrollReveal(0.1);

  useEffect(() => {
    fetch('/api/faqs')
      .then(res => res.json())
      .then(data => { setFaqs(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-32 md:py-44 bg-cream relative">
      <div className="max-w-[900px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={header.ref} className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} text-center mb-16`}>
          <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Common Questions</span>
          <h2 className="font-serif text-4xl md:text-5xl text-navy">
            Everything you
            <br />
            <span className="italic">need to know</span>
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-2 border-teal/30 border-t-teal rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-0">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => toggle(faq.id)}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function FAQItem({ faq, isOpen, onToggle, index }: { faq: FAQ; isOpen: boolean; onToggle: () => void; index: number }) {
  const reveal = useScrollReveal(0.2);

  return (
    <div
      ref={reveal.ref}
      className={`reveal-fade stagger-${Math.min(index + 1, 6)} ${reveal.isRevealed ? 'revealed' : ''} border-t border-navy/8`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
      >
        <span className="font-serif text-lg md:text-xl text-navy pr-8 group-hover:text-teal transition-colors duration-300">
          {faq.question}
        </span>
        <span className={`shrink-0 w-8 h-8 flex items-center justify-center border transition-all duration-300 ${
          isOpen ? 'border-teal bg-teal text-cream' : 'border-navy/15 text-navy/40 group-hover:border-teal group-hover:text-teal'
        }`}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <p className="text-navy/50 text-sm leading-[1.9] font-light pb-8 pr-12 max-w-2xl">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
