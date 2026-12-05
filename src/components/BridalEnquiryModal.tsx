import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/salonData';

interface BridalEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EVENT_TYPES = [
  'Wedding Ceremony',
  'Engagement / Roka',
  'Reception',
  'Haldi & Mehendi',
  'Sangeet Evening',
  'Multiple Wedding Events',
];

const BRIDAL_SERVICES = [
  'Bridal Makeup & Hairstyling',
  'Engagement Makeup',
  'Reception Makeup',
  'Pre-Wedding Makeup',
  'Bridal + Family / Bridesmaids Styling',
];

export const BridalEnquiryModal: React.FC<BridalEnquiryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    weddingDate: '',
    eventType: EVENT_TYPES[0],
    preferredService: BRIDAL_SERVICES[0],
    requirements: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.weddingDate) {
      nextErrors.weddingDate = 'Please select your wedding or event date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refId = `KALA-BR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-[#011627]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bridal-modal-heading"
    >
      <div className="relative w-full max-w-xl h-full bg-[#F6F7F8] text-[#011627] overflow-y-auto shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-[#011627] text-[#F6F7F8] px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#FF7700] mb-1.5">
              Indian Bridal Atelier
            </p>
            <h2
              id="bridal-modal-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F6F7F8]"
            >
              Plan Your Bridal Look
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bridal enquiry drawer"
            className="p-2 text-[#F6F7F8]/80 hover:text-[#00FFA6] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 flex-1">
          {submittedRef ? (
            <div className="py-10 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#011627]">
                <CheckCircle2 className="w-7 h-7 text-[#FF0055]" />
                <span className="text-sm font-semibold tracking-wide">
                  Bridal Enquiry Received · Ref {submittedRef}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#011627]">
                Thank you, {form.fullName}.
              </h3>
              <p className="text-sm leading-relaxed text-[#011627]/80">
                Our bridal concierge has logged your enquiry for{' '}
                <strong>{form.eventType}</strong> on{' '}
                <strong className="tabular-figures">{form.weddingDate}</strong>.
                We will reach out via phone or email to arrange your private
                bridal consultation at our Pali Hill studio.
              </p>

              <div className="p-5 bg-white border border-[#011627]/10 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#011627]/60">Preferred Service</span>
                  <span className="font-medium text-right">{form.preferredService}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#011627]/60">Contact Phone</span>
                  <span className="font-medium tabular-figures">{form.phone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#011627]/60">Contact Email</span>
                  <span className="font-medium">{form.email}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="px-6 py-3 bg-[#011627] text-white text-sm font-semibold hover:bg-[#062138] transition-colors"
                >
                  Return to Studio
                </button>
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    `Hello KALA & CO., I submitted Bridal Enquiry ${submittedRef} for ${form.eventType} on ${form.weddingDate}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3 border border-[#011627] text-[#011627] text-sm font-semibold hover:bg-[#011627] hover:text-white transition-colors"
                >
                  Message Bridal Concierge
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <p className="text-sm text-[#011627]/75 leading-relaxed">
                Share your wedding dates and vision. Our bridal specialists craft
                bespoke schedules and tailored proposals following a one-on-one
                consultation.
              </p>

              <div>
                <label
                  htmlFor="bridal-name"
                  className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="bridal-name"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Ananya Deshmukh"
                  className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-[#FF0055]">{errors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bridal-phone"
                    className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="bridal-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98200 00000"
                    className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-[#FF0055]">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bridal-email"
                    className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="bridal-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#FF0055]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="bridal-date"
                    className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                  >
                    Wedding Date *
                  </label>
                  <div className="relative">
                    <input
                      id="bridal-date"
                      type="date"
                      value={form.weddingDate}
                      onChange={(e) =>
                        setForm({ ...form, weddingDate: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                    />
                  </div>
                  {errors.weddingDate && (
                    <p className="mt-1 text-xs text-[#FF0055]">
                      {errors.weddingDate}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="bridal-event-type"
                    className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                  >
                    Event Type
                  </label>
                  <select
                    id="bridal-event-type"
                    value={form.eventType}
                    onChange={(e) =>
                      setForm({ ...form, eventType: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                  >
                    {EVENT_TYPES.map((evt) => (
                      <option key={evt} value={evt}>
                        {evt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="bridal-service"
                  className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                >
                  Preferred Service
                </label>
                <select
                  id="bridal-service"
                  value={form.preferredService}
                  onChange={(e) =>
                    setForm({ ...form, preferredService: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                >
                  {BRIDAL_SERVICES.map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="bridal-notes"
                  className="block text-xs font-semibold tracking-wide text-[#011627] mb-1.5"
                >
                  Additional Requirements
                </label>
                <textarea
                  id="bridal-notes"
                  rows={3}
                  value={form.requirements}
                  onChange={(e) =>
                    setForm({ ...form, requirements: e.target.value })
                  }
                  placeholder="Share venue city, outfit colours, family styling count, or preferred look references..."
                  className="w-full px-4 py-3 bg-white border border-[#011627]/20 text-sm text-[#011627] focus:outline-none focus:border-[#FF0055]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold tracking-wide transition-colors"
              >
                Submit Bridal Consultation Enquiry
              </button>

              <div className="pt-3 border-t border-[#011627]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#011627]/70">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#FF7700]" />
                  Private bridal trials available by appointment
                </span>
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[#011627] hover:text-[#FF0055]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
