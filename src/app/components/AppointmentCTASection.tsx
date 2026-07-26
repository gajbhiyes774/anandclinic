'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const timeSlots = [
  'Morning: 9:00 AM', 'Morning: 10:00 AM', 'Morning: 11:00 AM', 'Morning: 12:00 PM',
  'Evening: 5:00 PM', 'Evening: 6:00 PM', 'Evening: 7:00 PM', 'Evening: 8:00 PM',
  'Evening: 9:00 PM', 'Evening: 10:00 PM',
];

const departments = [
  'General Medicine', 'Diabetes Management', 'Fever & Infections',
  'Hypertension & BP', 'Respiratory Diseases', 'Thyroid Disorders',
  'Kidney & Liver', 'Preventive Checkup',
];

type FormState = {
  name: string;
  phone: string;
  email: string;
  date: string;
  timeSlot: string;
  department: string;
  message: string;
};

export default function AppointmentCTASection() {
  const [form, setForm] = useState<FormState>({
    name: '', phone: '', email: '', date: '', timeSlot: '', department: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const FORM_ENDPOINT = '/api/appointment';

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim() || !/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '')))
      e.phone = 'Valid 10-digit mobile number required';
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Valid email is required';
    if (!form.date) e.date = 'Please select a date';
    if (!form.timeSlot) e.timeSlot = 'Please select a time slot';
    if (!form.department) e.department = 'Please select a service';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});

    setLoading(true);
    setServerError('');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setLoading(false);
      if (res.ok) {
        setSubmitted(true);
      } else {
        setServerError('Something went wrong. Please try again or call us directly.');
      }
    } catch {
      setLoading(false);
      setServerError('Network error. Please try again or call us directly.');
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  if (submitted) {
    return (
      <section className="py-16 md:py-20 bg-background px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-light-green flex items-center justify-center mx-auto mb-6 animate-fade-in-scale">
            <Icon name="CheckCircleIcon" size={40} variant="solid" className="text-accent" />
          </div>
          <h2 className="text-2xl font-extrabold text-foreground mb-3">Appointment Request Sent!</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Thank you, <strong>{form.name}</strong>! We have received your appointment request for{' '}
            <strong>{form.date}</strong> at <strong>{form.timeSlot}</strong>. Our team will call you on{' '}
            <strong>{form.phone}</strong> to confirm.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+919503325744"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-deep-green transition-colors"
            >
              <Icon name="PhoneIcon" size={16} variant="solid" />
              Call: 095033 25744
            </a>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', date: '', timeSlot: '', department: '', message: '' }); }}
              className="flex items-center justify-center gap-2 px-6 py-3 border border-border text-foreground rounded-full font-semibold text-sm hover:bg-muted transition-colors"
            >
              Book Another
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20 bg-background px-4 sm:px-6 lg:px-8" id="appointment">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12 items-start">

          {/* LEFT: Info panel (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Easy Booking</p>
              <h2 className="text-section-title font-extrabold text-foreground">
                Book Your
                <span className="text-primary"> Appointment</span>
              </h2>
              <p className="text-muted-foreground mt-3 leading-relaxed">
                Fill out the form and our team will confirm your slot within 2 hours. Walk-ins also welcome.
              </p>
            </div>

            {/* Contact options */}
            <div className="flex flex-col gap-3">
              <a
                href="tel:+919503325744"
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Icon name="PhoneIcon" size={18} variant="solid" className="text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">Call Directly</p>
                  <p className="text-sm font-bold text-foreground">095033 25744</p>
                </div>
              </a>

              <a
                href="https://wa.me/919503325744"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-accent transition-colors group"
              >
                <div className="w-10 h-10 rounded-xl bg-light-green flex items-center justify-center group-hover:bg-accent transition-colors">
                  <Icon name="ChatBubbleLeftEllipsisIcon" size={18} className="text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-medium">WhatsApp</p>
                  <p className="text-sm font-bold text-foreground">Message Us</p>
                </div>
              </a>
            </div>

            {/* Clinic hours */}
            <div className="bg-muted rounded-2xl p-5 border border-border">
              <div className="flex items-center gap-2 mb-4">
                <Icon name="ClockIcon" size={16} className="text-primary" variant="solid" />
                <p className="text-sm font-bold text-foreground">Clinic Hours</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Morning OPD</span>
                  <span className="font-semibold text-foreground">9:00 AM – 1:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Evening OPD</span>
                  <span className="font-semibold text-foreground">5:00 PM – 10:30 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Days</span>
                  <span className="font-semibold text-foreground">Monday – Sunday</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Form (3 cols) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 bg-card rounded-3xl border border-border shadow-card-soft p-6 md:p-8 flex flex-col gap-5"
          >
            <h3 className="text-lg font-bold text-foreground">Patient Details</h3>

            {/* Name + Phone row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Full Name *</label>
                <input
                  type="text"
                  placeholder="Rahul Sharma"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className={`w-full px-4 py-3 bg-input border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.name ? 'border-red-400' : 'border-border'}`}
                />
                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className={`w-full px-4 py-3 bg-input border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.phone ? 'border-red-400' : 'border-border'}`}
                />
                {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Email (Optional)</label>
              <input
                type="email"
                placeholder="rahul@example.com"
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>

            {/* Date + Time row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Preferred Date *</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 bg-input border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.date ? 'border-red-400' : 'border-border'}`}
                />
                {errors.date && <p className="text-xs text-red-500">{errors.date}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Time Slot *</label>
                <select
                  value={form.timeSlot}
                  onChange={(e) => handleChange('timeSlot', e.target.value)}
                  className={`w-full px-4 py-3 bg-input border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.timeSlot ? 'border-red-400' : 'border-border'}`}
                >
                  <option value="">Select time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.timeSlot && <p className="text-xs text-red-500">{errors.timeSlot}</p>}
              </div>
            </div>

            {/* Department */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Service / Department *</label>
              <select
                value={form.department}
                onChange={(e) => handleChange('department', e.target.value)}
                className={`w-full px-4 py-3 bg-input border rounded-xl text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all ${errors.department ? 'border-red-400' : 'border-border'}`}
              >
                <option value="">Select service</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              {errors.department && <p className="text-xs text-red-500">{errors.department}</p>}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Symptoms / Message</label>
              <textarea
                placeholder="Briefly describe your symptoms or reason for visit..."
                rows={3}
                value={form.message}
                onChange={(e) => handleChange('message', e.target.value)}
                className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-accent text-accent-foreground rounded-full font-bold text-base shadow-green-glow hover:bg-deep-green transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Icon name="ArrowPathIcon" size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Icon name="CalendarDaysIcon" size={18} variant="solid" />
                  Confirm Appointment
                  <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            {serverError && (
              <p className="text-xs text-red-500 text-center">{serverError}</p>
            )}

            <p className="text-xs text-center text-muted-foreground">
              Our team will call to confirm within 2 hours. For urgent queries, call{' '}
              <a href="tel:+919503325744" className="font-semibold text-primary hover:underline">095033 25744</a>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}