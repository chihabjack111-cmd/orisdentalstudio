import { useScrollReveal } from '../hooks/useScrollReveal';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  const header = useScrollReveal(0.1);
  const content = useScrollReveal(0.15);

  return (
    <section id="contact" className="py-32 md:py-44 bg-cream relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={header.ref} className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} mb-20`}>
          <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Find Us</span>
          <h2 className="font-serif text-4xl md:text-5xl text-navy leading-[1.1]">
            Visit our
            <span className="italic"> studio</span>
          </h2>
        </div>

        <div ref={content.ref} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Map placeholder */}
          <div className={`reveal-scale ${content.isRevealed ? 'revealed' : ''} lg:col-span-7 relative`}>
            <div className="aspect-[16/10] bg-soft-gray overflow-hidden relative">
              {/* Stylized map representation */}
              <div className="absolute inset-0 bg-gradient-to-br from-soft-gray to-cream">
                <div className="absolute inset-0 opacity-20">
                  {/* Grid lines for map feel */}
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={`h-${i}`} className="absolute w-full h-px bg-navy/10" style={{ top: `${(i + 1) * 12}%` }} />
                  ))}
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={`v-${i}`} className="absolute h-full w-px bg-navy/10" style={{ left: `${(i + 1) * 10}%` }} />
                  ))}
                </div>
                {/* Location pin */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-4 h-4 bg-teal rounded-full animate-pulse" />
                  <div className="w-8 h-8 border-2 border-teal/30 rounded-full absolute animate-ping" />
                  <span className="mt-4 text-[11px] tracking-[0.15em] uppercase text-navy/60 font-medium bg-cream/80 px-3 py-1">
                    ORIS Dental Studio
                  </span>
                </div>
                {/* Streets */}
                <div className="absolute top-[30%] left-0 right-0 h-px bg-navy/15" />
                <div className="absolute top-[60%] left-0 right-0 h-px bg-navy/15" />
                <div className="absolute left-[25%] top-0 bottom-0 w-px bg-navy/15" />
                <div className="absolute left-[55%] top-0 bottom-0 w-px bg-navy/15" />
                <div className="absolute left-[75%] top-0 bottom-0 w-px bg-navy/15" />
                {/* Street labels */}
                <span className="absolute top-[27%] left-[5%] text-[9px] text-navy/25 tracking-wider uppercase">Harley Street</span>
                <span className="absolute top-[57%] left-[60%] text-[9px] text-navy/25 tracking-wider uppercase">Wimpole Street</span>
              </div>
            </div>
          </div>

          {/* Contact details */}
          <div className={`reveal-fade stagger-2 ${content.isRevealed ? 'revealed' : ''} lg:col-span-5`}>
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-teal" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-navy mb-1">Address</h4>
                  <p className="text-navy/50 text-sm font-light leading-relaxed">
                    42 Harley Street<br />
                    Marylebone, London<br />
                    W1G 9PR
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-teal" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-navy mb-1">Telephone</h4>
                  <a href="tel:+442071234567" className="text-navy/50 text-sm font-light hover:text-teal transition-colors">
                    +44 (0) 207 123 4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-teal" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-navy mb-1">Email</h4>
                  <a href="mailto:hello@oris.dental" className="text-navy/50 text-sm font-light hover:text-teal transition-colors">
                    hello@oris.dental
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0">
                  <Clock size={18} className="text-teal" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-navy mb-2">Hours</h4>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm font-light">
                      <span className="text-navy/50">Monday — Friday</span>
                      <span className="text-navy/70">08:00 — 18:00</span>
                    </div>
                    <div className="flex justify-between text-sm font-light">
                      <span className="text-navy/50">Saturday</span>
                      <span className="text-navy/70">09:00 — 14:00</span>
                    </div>
                    <div className="flex justify-between text-sm font-light">
                      <span className="text-navy/50">Sunday</span>
                      <span className="text-navy/40">Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-navy/8">
              <p className="text-navy/40 text-xs font-light leading-relaxed">
                Located on the second floor of 42 Harley Street, within London's renowned 
                medical district. The nearest underground stations are Oxford Circus (5 min walk) 
                and Regent's Park (7 min walk). Private parking available at Q-Park Harley Street.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
