'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-background overflow-x-hidden">
        <Header />
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto text-center">
            <div className="w-20 h-20 rounded-full bg-light-green flex items-center justify-center mx-auto mb-6 animate-fade-in-scale">
              <Icon name="CheckCircleIcon" size={40} variant="solid" className="text-accent" />
            </div>
            <h1 className="text-2xl font-extrabold text-foreground mb-3">Message Sent!</h1>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Thank you, <strong>{form.name}</strong>! We will get back to you at <strong>{form.phone}</strong> soon.
            </p>
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:underline">← Back to Home</Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Get in Touch</p>
              <h1 className="text-section-title font-extrabold text-foreground mb-6">Contact Us</h1>
              <p className="text-muted-foreground leading-relaxed mb-8">
                ANAND Speciality Clinic, Kharbi, Nagpur, Maharashtra 440034. Walk-ins welcome or book an appointment online.
              </p>

              <div className="flex flex-col gap-4">
                <a
                  href="tel:+919503325744"
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Icon name="PhoneIcon" size={18} variant="solid" className="text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Call Us</p>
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

                <a
                  href="https://maps.app.goo.gl/sqefKJb7gXWJj8bBA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-card border border-border rounded-2xl hover:border-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <Icon name="MapPinIcon" size={18} variant="solid" className="text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-medium">Location</p>
                    <p className="text-sm font-bold text-foreground">Kharbi, Nagpur, MH 440034</p>
                  </div>
                </a>
              </div>

              <div className="bg-muted rounded-2xl p-5 border border-border mt-6">
                <div className="flex items-center gap-2 mb-4">
                  <Icon name="ClockIcon" size={16} className="text-primary" variant="solid" />
                  <p className="text-sm font-bold text-foreground">Clinic Hours</p>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Morning</span><span className="font-semibold text-foreground">9:00 AM – 1:00 PM</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Evening</span><span className="font-semibold text-foreground">5:00 PM – 10:30 PM</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Days</span><span className="font-semibold text-foreground">Monday – Sunday</span></div>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-3xl border border-border shadow-card-soft p-6 md:p-8">
              <h2 className="text-lg font-bold text-foreground mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Full Name *</label>
                  <input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} required className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Phone Number *</label>
                  <input type="tel" placeholder="9876543210" value={form.phone} onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))} required className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-foreground uppercase tracking-wide">Message</label>
                  <textarea placeholder="How can we help you?" rows={4} value={form.message} onChange={(e) => setForm(p => ({ ...p, message: e.target.value }))} className="w-full px-4 py-3 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-none" />
                </div>
                <button type="submit" className="w-full py-4 bg-accent text-accent-foreground rounded-full font-bold text-base shadow-green-glow hover:bg-deep-green transition-all duration-200 flex items-center justify-center gap-2 group">
                  <Icon name="SendIcon" size={18} variant="solid" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}