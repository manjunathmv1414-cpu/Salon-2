import React, { useState } from 'react';
import { Phone, MessageCircle, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/salonData';
import { EditorialMedia } from './EditorialMedia';

interface BookingSectionProps {
  initialService?: string;
  compactTop?: boolean;
}

const SERVICE_OPTIONS = [
  'Hair',
  'Nails',
  'Facials',
  'Beauty Essentials',
  'Spa & Wellness',
  'Bridal Makeup',
];

const TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 1:00 PM',
  '1:30 PM – 3:00 PM',
  '3:00 PM – 4:30 PM',
  '4:30 PM – 6:30 PM',
  '6:30 PM – 8:00 PM',
];

export const BookingSection: React.FC<BookingSectionProps> = ({
  initialService = 'Hair',
  compactTop = false,
}) => {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    service: SERVICE_OPTIONS.includes(initialService) ? initialService : 'Hair',
    preferredDate: '',
    preferredTime: TIME_SLOTS[1],
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[+\d\s()-]{8,16}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid mobile or phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.preferredDate) {
      next.preferredDate = 'Please select your preferred appointment date.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const ref = `KALA-${Math.floor(10000 + Math.random() * 90000)}`;
    setConfirmationRef(ref);
  };

  return (
    <section
      id="book-experience"
      className={`bg-[#F6F7F8] ${compactTop ? 'py-12 md:py-16' : 'py-20 md:py-28'}`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-white border border-[#011627]/10 overflow-hidden">
          {/* Left: Editorial Photography & Direct Concierge */}
          <div className="lg:col-span-5 relative min-h-[420px] lg:min-h-full bg-[#011627] flex flex-col justify-between">
            <EditorialMedia
              variant="hero-cover"
              alt="Contemporary Indian woman beauty editorial portrait for KALA & CO. booking"
              className="absolute inset-0 w-full h-full"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#011627] via-[#011627]/55 to-[#011627]/25"
              aria-hidden="true"
            />

            <div className="relative z-10 p-7 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#00FFA6]">
                Appointment Concierge
              </p>
            </div>

            <div className="relative z-10 p-7 sm:p-10 space-y-6 text-[#F6F7F8]">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.1]">
                Your Beauty Moment Starts Here.
              </h2>
              <p className="text-sm sm:text-base text-[#F6F7F8]/85 leading-relaxed max-w-md">
                Tell us what you have in mind, and our team will help you with
                your appointment enquiry and specialist pairing.
              </p>

              <div className="pt-4 border-t border-white/15 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FF7700] shrink-0 mt-0.5" />
                  <span className="text-[#F6F7F8]/90">
                    {STUDIO_CONTACT.addressLine1}, {STUDIO_CONTACT.addressLine2}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#00FFA6] shrink-0 mt-0.5" />
                  <span className="text-[#F6F7F8]/90">
                    Tue – Sun · 10:00 AM – 8:30 PM
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={STUDIO_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-[#F6F7F8] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#00FFA6]" />
                  Call {STUDIO_CONTACT.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    'Hello KALA & CO., I would like to enquire about booking an appointment.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#00FFA6] text-[#011627] hover:bg-[#00e595] text-xs font-bold tracking-wide transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Modern Appointment Enquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-center">
            {confirmationRef ? (
              <div className="py-8 space-y-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-[#FF0055] shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#011627]/60">
                      Enquiry Confirmed
                    </p>
                    <p className="text-sm font-bold text-[#011627] tabular-figures">
                      Reference #{confirmationRef}
                    </p>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#011627]">
                  We have received your request, {form.fullName}.
                </h3>

                <p className="text-sm sm:text-base text-[#011627]/75 leading-relaxed max-w-xl">
                  Our Bandra West concierge desk will contact you shortly on{' '}
                  <span className="font-semibold text-[#011627] tabular-figures">
                    {form.phone}
                  </span>{' '}
                  to confirm your <strong>{form.service}</strong> appointment for{' '}
                  <span className="font-semibold text-[#011627] tabular-figures">
                    {form.preferredDate}
                  </span>{' '}
                  ({form.preferredTime}).
                </p>

                <div className="p-5 bg-[#F6F7F8] border border-[#011627]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#011627]/60">Selected Service</p>
                    <p className="font-semibold text-[#011627] mt-0.5">{form.service}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#011627]/60">Preferred Slot</p>
                    <p className="font-semibold text-[#011627] mt-0.5 tabular-figures">
                      {form.preferredDate} · {form.preferredTime}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmationRef(null);
                      setForm({
                        fullName: '',
                        phone: '',
                        email: '',
                        service: 'Hair',
                        preferredDate: '',
                        preferredTime: TIME_SLOTS[1],
                        message: '',
                      });
                    }}
                    className="px-6 py-3 bg-[#011627] text-white text-sm font-semibold hover:bg-[#062138] transition-colors"
                  >
                    Make Another Enquiry
                  </button>
                  <a
                    href={`https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                      `Hello KALA & CO., confirming my appointment enquiry #${confirmationRef} for ${form.service} on ${form.preferredDate} (${form.preferredTime}).`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 border border-[#011627]/25 text-[#011627] text-sm font-semibold hover:border-[#011627] transition-colors"
                  >
                    Send Details on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="pb-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF0055] mb-1">
                    Request an Appointment
                  </p>
                  <h3 className="text-2xl font-bold text-[#011627]">
                    Share Your Preferred Experience
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-fullname"
                      className="block text-xs font-semibold text-[#011627] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-[#FF0055]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-[#011627] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98200 00000"
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#FF0055]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-[#011627] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#FF0055]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-[#011627] mb-1.5"
                    >
                      Select Service *
                    </label>
                    <select
                      id="booking-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-[#011627] mb-1.5"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm({ ...form, preferredDate: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs text-[#FF0055]">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs font-semibold text-[#011627] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="booking-time"
                      value={form.preferredTime}
                      onChange={(e) =>
                        setForm({ ...form, preferredTime: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold text-[#011627] mb-1.5"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Mention hair length, specific nail design, multiple services, or skin preferences..."
                    className="w-full px-4 py-3 bg-[#F6F7F8] border border-[#011627]/15 text-sm text-[#011627] focus:outline-none focus:bg-white focus:border-[#FF0055] transition-colors"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-8 py-4 bg-[#FF0055] hover:bg-[#df004b] text-white text-sm font-semibold tracking-wide transition-colors whitespace-nowrap"
                  >
                    Request Your Appointment
                  </button>
                  <p className="text-xs text-[#011627]/60">
                    All prices are billed in INR (₹) at the studio following consultation.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
