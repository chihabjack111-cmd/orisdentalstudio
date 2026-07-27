import { ArrowUpRight } from 'lucide-react';

const footerLinks = {
  'Treatments': ['Cosmetic Dentistry', 'Dental Implants', 'Orthodontics', 'Hygiene Care', 'Emergency'],
  'Studio': ['Our Philosophy', 'The Team', 'Technology', 'Patient Experience', 'Careers'],
  'Information': ['New Patients', 'Insurance', 'Finance Options', 'Privacy Policy', 'Terms of Service'],
};

export default function Footer() {
  return (
    <footer className="bg-navy pt-20 md:pt-28 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex flex-col mb-6">
              <span className="text-cream text-sm font-semibold tracking-[0.2em] uppercase block">ORIS</span>
              <span className="text-cream/40 text-[10px] tracking-[0.15em] uppercase">Dental Studio</span>
            </div>
            <p className="text-cream/40 text-sm font-light leading-[1.8] max-w-xs mb-8">
              Premium dental care in the heart of London's medical district. 
              Where precision meets artistry.
            </p>
            <a
              href="#booking"
              onClick={(e) => { e.preventDefault(); document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-teal font-medium hover:text-cream transition-colors duration-300 group"
            >
              Book a consultation
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="md:col-span-2">
              <h4 className="text-[11px] tracking-[0.2em] uppercase text-cream/30 font-medium mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="text-cream/50 text-sm font-light hover:text-teal transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-cream/30 font-medium mb-5">
              Newsletter
            </h4>
            <p className="text-cream/40 text-xs font-light mb-4 leading-relaxed">
              Oral health insights and exclusive offers, quarterly.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-cream/5 border border-cream/10 px-3 py-2.5 text-xs text-cream placeholder:text-cream/30 focus:border-teal transition-colors"
              />
              <button className="bg-teal text-cream text-[10px] tracking-[0.1em] uppercase font-medium px-4 hover:bg-teal/80 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-cream/8 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/25 text-[11px] font-light">
            © {new Date().getFullYear()} ORIS Dental Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-cream/25 text-[11px] font-light">GDC Registered</span>
            <span className="text-cream/15">·</span>
            <span className="text-cream/25 text-[11px] font-light">CQC Rated Outstanding</span>
            <span className="text-cream/15">·</span>
            <span className="text-cream/25 text-[11px] font-light">ISO 9001 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
