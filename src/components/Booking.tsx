import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const treatmentOptions = [
  'General Consultation',
  'Hygiene & Prevention',
  'Cosmetic Dentistry',
  'Porcelain Veneers',
  'Dental Implants',
  'Orthodontics & Invisalign',
  'Teeth Whitening',
  'Emergency Care',
];

const timeSlots = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export default function Booking() {
  const header = useScrollReveal(0.1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    treatment: '',
    date: '',
    time: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name';
    if (!formData.email.trim()) newErrors.email = 'Please enter your email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) newErrors.phone = 'Please enter your phone number';
    if (!formData.treatment) newErrors.treatment = 'Please select a treatment';
    if (!formData.date) newErrors.date = 'Please select a date';
    if (!formData.time) newErrors.time = 'Please select a time';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to book appointment');
      }
      
      setSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Get min date (tomorrow)
  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  return (
    <section id="booking" className="py-32 md:py-44 bg-cream relative">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          {/* Left side - Info */}
          <div ref={header.ref} className="lg:col-span-5">
            <div className={`reveal-fade ${header.isRevealed ? 'revealed' : ''}`}>
              <span className="text-[11px] tracking-[0.3em] uppercase text-teal font-medium block mb-6">Book a Consultation</span>
              <h2 className="font-serif text-4xl md:text-5xl text-navy leading-[1.1] mb-8">
                Your journey
                <br />
                <span className="italic">begins here</span>
              </h2>
              <p className="text-navy/60 text-base leading-[1.8] font-light mb-10">
                Schedule a comprehensive consultation with one of our specialists. 
                We'll take the time to understand your concerns, assess your needs, 
                and present a tailored treatment plan.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-teal text-sm font-medium">01</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-navy mb-1">Initial Consultation</h4>
                    <p className="text-navy/50 text-sm font-light">60-minute assessment with digital imaging and treatment planning</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-teal text-sm font-medium">02</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-navy mb-1">Personalised Plan</h4>
                    <p className="text-navy/50 text-sm font-light">Detailed treatment roadmap with transparent pricing</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-soft-gray flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-teal text-sm font-medium">03</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-navy mb-1">Begin Treatment</h4>
                    <p className="text-navy/50 text-sm font-light">Start your treatment at a time that suits your schedule</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-soft-gray border-l-2 border-teal">
                <p className="text-navy/60 text-sm font-light">
                  <strong className="text-navy font-medium">Consultation fee:</strong> £150 (redeemable against treatment)
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                    className="w-16 h-16 bg-teal/10 flex items-center justify-center mb-8"
                  >
                    <Check size={28} className="text-teal" />
                  </motion.div>
                  <h3 className="font-serif text-3xl text-navy mb-4">Appointment Requested</h3>
                  <p className="text-navy/60 text-base font-light max-w-sm">
                    Thank you, {formData.name}. Our team will confirm your appointment 
                    within 24 hours via email.
                  </p>
                  <button
                    onClick={() => { setSuccess(false); setFormData({ name: '', email: '', phone: '', treatment: '', date: '', time: '', message: '' }); }}
                    className="mt-8 text-[12px] tracking-[0.12em] uppercase font-medium text-teal hover:text-navy transition-colors"
                  >
                    Book Another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {submitError && (
                    <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-700 text-sm">
                      <AlertCircle size={16} />
                      {submitError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      label="Full Name"
                      value={formData.name}
                      onChange={(v) => handleChange('name', v)}
                      error={errors.name}
                      placeholder="Your full name"
                      required
                    />
                    <FormField
                      label="Email"
                      type="email"
                      value={formData.email}
                      onChange={(v) => handleChange('email', v)}
                      error={errors.email}
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      label="Phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(v) => handleChange('phone', v)}
                      error={errors.phone}
                      placeholder="+44 7XXX XXX XXX"
                      required
                    />
                    <div>
                      <label className="block text-[11px] tracking-[0.15em] uppercase text-navy/60 font-medium mb-3">
                        Treatment <span className="text-teal">*</span>
                      </label>
                      <select
                        value={formData.treatment}
                        onChange={(e) => handleChange('treatment', e.target.value)}
                        className={`w-full bg-soft-gray border ${errors.treatment ? 'border-red-300' : 'border-transparent'} px-4 py-3.5 text-sm text-navy appearance-none cursor-pointer focus:border-teal transition-colors`}
                      >
                        <option value="">Select treatment</option>
                        {treatmentOptions.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      {errors.treatment && <span className="text-red-500 text-xs mt-1 block">{errors.treatment}</span>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] tracking-[0.15em] uppercase text-navy/60 font-medium mb-3">
                        Preferred Date <span className="text-teal">*</span>
                      </label>
                      <input
                        type="date"
                        min={minDateStr}
                        value={formData.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className={`w-full bg-soft-gray border ${errors.date ? 'border-red-300' : 'border-transparent'} px-4 py-3.5 text-sm text-navy focus:border-teal transition-colors`}
                      />
                      {errors.date && <span className="text-red-500 text-xs mt-1 block">{errors.date}</span>}
                    </div>
                    <div>
                      <label className="block text-[11px] tracking-[0.15em] uppercase text-navy/60 font-medium mb-3">
                        Preferred Time <span className="text-teal">*</span>
                      </label>
                      <div className="grid grid-cols-4 gap-2">
                        {timeSlots.map(slot => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => handleChange('time', slot)}
                            className={`text-[11px] py-2 border transition-all duration-300 ${
                              formData.time === slot
                                ? 'bg-navy text-cream border-navy'
                                : 'border-navy/10 text-navy/60 hover:border-teal'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      {errors.time && <span className="text-red-500 text-xs mt-1 block">{errors.time}</span>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-navy/60 font-medium mb-3">
                      Additional Notes
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      rows={4}
                      placeholder="Any specific concerns or preferences..."
                      className="w-full bg-soft-gray border border-transparent px-4 py-3.5 text-sm text-navy resize-none focus:border-teal transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="premium-btn w-full bg-navy text-cream text-[12px] tracking-[0.15em] uppercase font-medium py-4 hover:bg-teal transition-colors duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Requesting Appointment
                      </>
                    ) : (
                      'Request Appointment'
                    )}
                  </button>

                  <p className="text-center text-navy/30 text-xs font-light">
                    We'll confirm your appointment within 24 hours. No payment required at this stage.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-[11px] tracking-[0.15em] uppercase text-navy/60 font-medium mb-3">
        {label} {required && <span className="text-teal">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-soft-gray border ${error ? 'border-red-300' : 'border-transparent'} px-4 py-3.5 text-sm text-navy placeholder:text-navy/30 focus:border-teal transition-colors`}
      />
      {error && <span className="text-red-500 text-xs mt-1 block">{error}</span>}
    </div>
  );
}
