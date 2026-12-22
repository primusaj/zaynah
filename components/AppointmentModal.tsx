'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import { useStore } from '@/lib/store-context';

export default function AppointmentModal() {
  const { appointmentOpen, setAppointmentOpen } = useStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ ref: string; emailSent: boolean } | null>(null);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    type: 'nyc-showroom' as 'nyc-showroom' | 'virtual-consultation',
    preferredDate: '',
    interest: '',
  });

  if (!appointmentOpen) return null;

  function handleClose() {
    setAppointmentOpen(false);
    setError(null);
    setConfirmation(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Please check your details and try again.');
        return;
      }
      setConfirmation({ ref: data.ref, emailSent: Boolean(data.emailSent) });
    } catch {
      setError('Unable to submit your request right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111820]/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Book a private appointment"
    >
      <div className="relative w-full max-w-lg bg-white p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close appointment booking"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center text-[#525C64] hover:text-[#111820]"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmation ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#9A7B4F]" />
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#7B603A]">
              Reference · {confirmation.ref}
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#111820]">Appointment requested</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#525C64]">
              {confirmation.emailSent
                ? `Our concierge has sent a confirmation email to ${form.email}.`
                : `Our New York concierge desk has logged your request for ${form.preferredDate}.`}
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 bg-[#111820] px-8 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FFFFFF]"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#7B603A]">
              Private Salon
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#111820]">Book an appointment</h3>
            <p className="mt-2 text-sm text-[#525C64]">
              Meet with our gemologists in SoHo or via private video consultation to inspect loose Vault stones and bespoke settings.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="border border-[#B34E3C] bg-[#FDF4F2] px-3 py-2 text-xs text-[#8E3526]">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-2 border border-[#E5E5E5] bg-[#F5F5F5] p-1">
                {(
                  [
                    { id: 'nyc-showroom', label: 'NYC Showroom' },
                    { id: 'virtual-consultation', label: 'Virtual Call' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setForm({ ...form, type: opt.id })}
                    className={`py-2 text-xs font-medium transition-colors ${
                      form.type === opt.id ? 'bg-white text-[#111820]' : 'text-[#666666]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="apt-name" className="mb-1 block text-xs font-medium text-[#111820]">
                    Full Name
                  </label>
                  <input
                    id="apt-name"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3 py-2.5 text-sm focus:border-[#111820] focus:outline-none"
                    placeholder="Maya Rao"
                  />
                </div>
                <div>
                  <label htmlFor="apt-email" className="mb-1 block text-xs font-medium text-[#111820]">
                    Email
                  </label>
                  <input
                    id="apt-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3 py-2.5 text-sm focus:border-[#111820] focus:outline-none"
                    placeholder="maya@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="apt-date" className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[#111820]">
                  <Calendar className="h-3.5 w-3.5 text-[#7B603A]" />
                  <span>Preferred Date</span>
                </label>
                <input
                  id="apt-date"
                  type="date"
                  required
                  value={form.preferredDate}
                  onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                  className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3 py-2.5 text-sm focus:border-[#111820] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="apt-note" className="mb-1 block text-xs font-medium text-[#111820]">
                  Pieces or Stones of Interest (optional)
                </label>
                <textarea
                  id="apt-note"
                  rows={2}
                  value={form.interest}
                  onChange={(e) => setForm({ ...form, interest: e.target.value })}
                  placeholder="East-West oval bezel, champagne pinky rings, heirloom resetting…"
                  className="w-full border border-[#E2E6E4] bg-[#FFFFFF] px-3 py-2.5 text-sm focus:border-[#111820] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#0F3D2E] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#164F3C] disabled:opacity-60"
              >
                {submitting ? 'Submitting Request…' : 'Request Appointment'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
