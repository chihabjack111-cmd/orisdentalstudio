import { useScrollReveal, useParallax } from '../hooks/useScrollReveal';

const technologies = [
  {
    name: '3D Digital Scanning',
    description: 'Replace uncomfortable impressions with precision digital models of your teeth, captured in minutes with sub-millimetre accuracy.',
  },
  {
    name: 'CAD/CAM Same-Day Crowns',
    description: 'Our in-house milling centre produces porcelain restorations while you wait — no temporaries, no second visit.',
  },
  {
    name: 'Cone Beam CT Imaging',
    description: 'Three-dimensional diagnostics that reveal what traditional X-rays cannot, enabling surgical precision in implant placement.',
  },
  {
    name: 'Laser Periodontal Therapy',
    description: 'Minimally invasive gum treatment using focused light energy for faster healing and dramatically reduced discomfort.',
  },
];

export default function Technology() {
  const header = useScrollReveal(0.1);
  const parallax = useParallax(0.15);

  return (
    <section id="technology" className="relative overflow-hidden">
      {/* Full-width image with parallax */}
      <div ref={parallax.ref} className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div
          className="absolute inset-0 w-full h-[120%]"
          style={{ transform: `translateY(${parallax.offset}px)` }}
        >
          <img
            src="/images/technology.jpg"
            alt="Advanced dental technology"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-navy/60" />
        
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div ref={header.ref} className={`reveal-fade ${header.isRevealed ? 'revealed' : ''}`}>
            <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Technology</span>
            <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-cream leading-[1.1]">
              Engineered for
              <br />
              <span className="italic text-cream/80">precision</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Technology list */}
      <div className="bg-soft-gray py-24 md:py-32">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {technologies.map((tech, index) => (
              <TechItem key={tech.name} tech={tech} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TechItem({ tech, index }: { tech: { name: string; description: string }; index: number }) {
  const reveal = useScrollReveal(0.2);

  return (
    <div
      ref={reveal.ref}
      className={`reveal-fade stagger-${index + 1} ${reveal.isRevealed ? 'revealed' : ''} p-8 md:p-12 border-b border-navy/8 ${index % 2 === 0 ? 'md:border-r' : ''} group hover:bg-cream transition-colors duration-500`}
    >
      <span className="text-[11px] text-teal font-medium tracking-[0.15em] block mb-4">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="font-serif text-2xl text-navy mb-4 group-hover:text-teal transition-colors duration-300">
        {tech.name}
      </h3>
      <p className="text-navy/50 text-sm leading-[1.8] font-light">
        {tech.description}
      </p>
    </div>
  );
}
