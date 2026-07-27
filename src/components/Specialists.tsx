import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  qualifications: string;
  image: string;
}

export default function Specialists() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const header = useScrollReveal(0.1);

  useEffect(() => {
    fetch('/api/team')
      .then(res => res.json())
      .then(data => { setTeam(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section id="specialists" className="py-32 md:py-44 bg-soft-gray relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={header.ref} className={`reveal-fade ${header.isRevealed ? 'revealed' : ''} mb-20 md:mb-32`}>
          <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">The Specialists</span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-navy leading-[1.1] max-w-2xl">
            A team chosen for
            <br />
            <span className="italic">excellence</span>, not convenience
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-teal/30 border-t-teal rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-24 md:space-y-32">
            {team.map((member, index) => (
              <SpecialistRow key={member.id} member={member} index={index} reversed={index % 2 !== 0} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function SpecialistRow({ member, index, reversed }: { member: TeamMember; index: number; reversed: boolean }) {
  const reveal = useScrollReveal(0.15);

  return (
    <div
      ref={reveal.ref}
      className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center ${reversed ? 'md:direction-rtl' : ''}`}
    >
      {/* Image */}
      <div className={`md:col-span-5 ${reversed ? 'md:col-start-8' : ''}`}>
        <div className={`image-reveal stagger-${index + 1} ${reveal.isRevealed ? 'revealed' : ''}`}>
          <img
            src={member.image}
            alt={member.name}
            className="w-full aspect-[3/4] object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
      </div>

      {/* Content */}
      <div className={`md:col-span-6 ${reversed ? 'md:col-start-1 md:row-start-1' : ''} ${reversed ? 'md:text-right' : ''}`}>
        <div className={`reveal-fade stagger-${index + 2} ${reveal.isRevealed ? 'revealed' : ''}`}>
          <span className="text-[11px] tracking-[0.2em] uppercase text-teal font-medium block mb-4">
            {member.role}
          </span>
          <h3 className="font-serif text-3xl md:text-4xl text-navy mb-6">{member.name}</h3>
          <p className="text-navy/60 text-base leading-[1.8] mb-6 font-light max-w-md" style={{ marginLeft: reversed ? 'auto' : undefined }}>
            {member.bio}
          </p>
          <p className="text-[12px] tracking-wide text-navy/40 font-medium">
            {member.qualifications}
          </p>
        </div>
      </div>
    </div>
  );
}
