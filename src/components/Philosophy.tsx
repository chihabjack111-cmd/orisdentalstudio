import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Philosophy() {
  const section = useScrollReveal(0.1);
  const text = useScrollReveal(0.2);
  const image = useScrollReveal(0.15);

  return (
    <section id="philosophy" className="py-32 md:py-44 bg-cream relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section label */}
        <div ref={section.ref} className={`reveal-fade ${section.isRevealed ? 'revealed' : ''} mb-20`}>
          <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium">Our Philosophy</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: Large editorial text */}
          <div ref={text.ref} className="lg:col-span-7">
            <h2 className={`reveal-fade stagger-1 ${text.isRevealed ? 'revealed' : ''} font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1] mb-10`}>
              We believe your smile
              <br />
              <span className="italic text-navy/70">deserves more</span> than
              <br />
              routine care
            </h2>
            
            <div className={`reveal-fade stagger-3 ${text.isRevealed ? 'revealed' : ''} max-w-lg`}>
              <p className="text-navy/60 text-base leading-[1.8] mb-8 font-light">
                At ORIS Dental Studio, we've spent fifteen years reimagining what dental care can be. 
                Our practice was founded on a simple conviction: that the pursuit of a perfect smile 
                should be an experience worth remembering — not one to endure.
              </p>
              <p className="text-navy/60 text-base leading-[1.8] mb-8 font-light">
                Every detail of our studio has been considered. From the warmth of our welcome to the 
                precision of our technology, we've crafted an environment where clinical excellence 
                exists in harmony with genuine comfort.
              </p>
              <p className="text-navy/60 text-base leading-[1.8] font-light">
                Our approach is unhurried. We listen before we diagnose. We educate before we treat. 
                And we never compromise on the materials, techniques, or time required to achieve 
                results that are genuinely exceptional.
              </p>
            </div>

            <div className={`reveal-fade stagger-5 ${text.isRevealed ? 'revealed' : ''} mt-12 flex items-center gap-8`}>
              <div>
                <span className="font-serif text-3xl text-navy">15+</span>
                <span className="block text-[11px] tracking-[0.15em] uppercase text-navy/40 mt-1">Years</span>
              </div>
              <div className="w-px h-10 bg-navy/10" />
              <div>
                <span className="font-serif text-3xl text-navy">12,000</span>
                <span className="block text-[11px] tracking-[0.15em] uppercase text-navy/40 mt-1">Patients</span>
              </div>
              <div className="w-px h-10 bg-navy/10" />
              <div>
                <span className="font-serif text-3xl text-navy">98%</span>
                <span className="block text-[11px] tracking-[0.15em] uppercase text-navy/40 mt-1">Satisfaction</span>
              </div>
            </div>
          </div>

          {/* Right: Image with overlapping element */}
          <div ref={image.ref} className="lg:col-span-5 lg:sticky lg:top-32">
            <div className={`image-reveal stagger-2 ${image.isRevealed ? 'revealed' : ''} relative`}>
              <img
                src="/images/philosophy-art.jpg"
                alt="ORIS Dental Studio artistic detail"
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            <div className={`reveal-fade stagger-4 ${image.isRevealed ? 'revealed' : ''} mt-6 p-6 bg-soft-gray`}>
              <blockquote className="font-serif text-lg text-navy/80 italic leading-relaxed">
                "The mouth is the mirror of the body — and a well-crafted smile 
                is the most powerful form of self-expression."
              </blockquote>
              <cite className="block mt-4 text-[11px] tracking-[0.15em] uppercase text-navy/40 not-italic">
                Dr. Elena Vasquez, Founder
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
