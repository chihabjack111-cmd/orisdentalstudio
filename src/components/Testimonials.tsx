import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  patient_name: string;
  treatment: string;
  quote: string;
  rating: number;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const header = useScrollReveal(0.1);

  useEffect(() => {
    fetch('/api/testimonials')
      .then(res => res.json())
      .then(data => { setTestimonials(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-32 md:py-44 bg-soft-gray relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={header.ref} className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} text-center mb-20`}>
          <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Patient Voices</span>
          <h2 className="font-serif text-4xl md:text-5xl text-navy">
            Trusted by those
            <br />
            <span className="italic">who expect</span> the best
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-teal/30 border-t-teal rounded-full animate-spin" />
          </div>
        ) : testimonials.length > 0 ? (
          <div className="max-w-4xl mx-auto">
            {/* Main testimonial */}
            <div className="relative min-h-[280px] md:min-h-[220px]">
              {testimonials.map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === active
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4 pointer-events-none'
                  }`}
                >
                  <Quote size={32} className="text-teal/20 mb-8" />
                  <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-navy leading-[1.4] mb-8">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-sm font-medium text-navy block">{testimonial.patient_name}</span>
                      <span className="text-[11px] tracking-wide text-navy/40">{testimonial.treatment}</span>
                    </div>
                    <div className="flex gap-1 ml-auto">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <div key={i} className="w-1.5 h-1.5 bg-teal rounded-full" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  className={`h-1 transition-all duration-500 ${
                    index === active ? 'w-8 bg-teal' : 'w-4 bg-navy/15 hover:bg-navy/30'
                  }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
