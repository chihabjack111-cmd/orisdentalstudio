import { useScrollReveal } from '../hooks/useScrollReveal';
import { Shield, CreditCard, FileCheck } from 'lucide-react';

const insurancePartners = [
  { name: 'Bupa Dental', type: 'Full Coverage' },
  { name: 'AXA PPP', type: 'Full Coverage' },
  { name: 'Vitality Health', type: 'Full Coverage' },
  { name: 'Cigna Global', type: 'Full Coverage' },
  { name: 'Aviva', type: 'Partial Coverage' },
  { name: 'WPA', type: 'Partial Coverage' },
];

export default function Insurance() {
  const header = useScrollReveal(0.1);
  const content = useScrollReveal(0.15);

  return (
    <section className="py-32 md:py-44 bg-soft-gray relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left */}
          <div ref={header.ref}>
            <span className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6`}>
              Insurance & Payment
            </span>
            <h2 className={`reveal-fade stagger-1 ${header.isRevealed ? 'revealed' : ''} font-serif text-4xl md:text-5xl text-navy leading-[1.1] mb-8`}>
              Flexible options,
              <br />
              <span className="italic">transparent</span> pricing
            </h2>
            <p className={`reveal-fade stagger-2 ${header.isRevealed ? 'revealed' : ''} text-navy/60 text-base leading-[1.8] font-light mb-10`}>
              We work with all major dental insurance providers and offer interest-free 
              payment plans for treatments over £500. Our pricing is always transparent — 
              no hidden fees, no surprises.
            </p>

            <div className={`reveal-fade stagger-3 ${header.isRevealed ? 'revealed' : ''} space-y-4`}>
              <div className="flex items-center gap-4 p-4 bg-cream">
                <Shield size={20} className="text-teal shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-navy">Insurance Accepted</h4>
                  <p className="text-navy/50 text-xs font-light">We process claims directly with your provider</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-cream">
                <CreditCard size={20} className="text-teal shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-navy">0% Finance Available</h4>
                  <p className="text-navy/50 text-xs font-light">Interest-free plans from 6 to 24 months</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-cream">
                <FileCheck size={20} className="text-teal shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-navy">Transparent Quotes</h4>
                  <p className="text-navy/50 text-xs font-light">Detailed treatment plans with itemised costs</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Insurance partners */}
          <div ref={content.ref} className={`reveal-fade stagger-2 ${content.isRevealed ? 'revealed' : ''}`}>
            <h3 className="text-[11px] tracking-[0.2em] uppercase text-navy/40 font-medium mb-6">Accepted Providers</h3>
            <div className="grid grid-cols-2 gap-3">
              {insurancePartners.map((partner) => (
                <div
                  key={partner.name}
                  className="p-5 bg-cream border border-navy/5 hover:border-teal/30 transition-all duration-300 group"
                >
                  <h4 className="text-sm font-medium text-navy group-hover:text-teal transition-colors duration-300">
                    {partner.name}
                  </h4>
                  <span className="text-[10px] tracking-wide text-navy/40">{partner.type}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-navy/40 text-xs font-light">
              Don't see your provider? Contact us — we work with most UK dental insurance plans 
              and can often process claims on your behalf.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
