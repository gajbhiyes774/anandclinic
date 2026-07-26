'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const testimonials = [
  {
    name: 'Darpana Khandait',
    location: 'Kharbi, Nagpur',
    rating: 5,
    review:
      'Wonderful experience with Anand Speciality Clinic. Dr. Amit A. Shrawankar is a wonderful consultant physician, always helpful and kind. He ensured I had a smooth treatment and follow-up. I am so glad I chose Dr. Amit Shrawankar and would highly recommend to anyone.',
    date: 'March 2025',
    initials: 'DK',
    color: 'bg-primary/10 text-primary',
  },
  {
    name: 'Pawan Bothra',
    location: 'Nandanvan, Nagpur',
    rating: 5,
    review:
      'Dr. Amit Shrawankar is an exceptional physician who truly cares about his patients. From the moment I walked into the OPD, I felt welcomed. He takes time to listen to concerns and offers thoughtful, personalized advice. Incredibly knowledgeable and keeps up to date with the latest medical advancements.',
    date: 'January 2025',
    initials: 'PB',
    color: 'bg-accent/10 text-accent',
  },
  {
    name: 'Rohit Zode',
    location: 'Kharbi, Nagpur',
    rating: 5,
    review:
      'Dr is very good. Friendly nature and treatment is very awesome and knowledgeable person. Thank you.',
    date: 'February 2025',
    initials: 'RZ',
    color: 'bg-secondary/40 text-warm-blue',
  },
  {
    name: 'Sunita Meshram',
    location: 'Nagpur',
    rating: 5,
    review:
      'Managing my diabetes has never been easier. Dr. Shrawankar explains everything clearly — diet, medication, monitoring. My HbA1c has improved significantly in just 3 months under his care.',
    date: 'April 2025',
    initials: 'SM',
    color: 'bg-primary/10 text-primary',
  },
  {
    name: 'Vijay Thakre',
    location: 'Kharbi Road, Nagpur',
    rating: 5,
    review:
      'Best physician in the area. I had persistent fever for two weeks and other doctors couldn\'t diagnose it. Dr. Shrawankar identified the issue in the first visit. Prompt and accurate treatment.',
    date: 'May 2025',
    initials: 'VT',
    color: 'bg-accent/10 text-accent',
  },
  {
    name: 'Meena Deshmukh',
    location: 'Nagpur',
    rating: 5,
    review:
      'My mother has thyroid issues and hypertension both. Dr. Shrawankar manages both conditions together brilliantly. He is patient, thorough, and always available for queries. Excellent clinic.',
    date: 'June 2025',
    initials: 'MD',
    color: 'bg-secondary/40 text-warm-blue',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'star-filled' : 'text-border'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-hidden');
          }
        });
      },
      { threshold: 0.1 }
    );
    const cards = sectionRef.current?.querySelectorAll('.testi-reveal');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-muted px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 testi-reveal reveal-hidden reveal">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">Patient Stories</p>
            <h2 className="text-section-title font-extrabold text-foreground">
              What Our Patients
              <span className="text-primary"> Say</span>
            </h2>
          </div>

          {/* Overall rating badge */}
          <div className="flex items-center gap-4 bg-card rounded-2xl px-5 py-4 border border-border shadow-card-soft self-start md:self-auto">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-primary leading-none">5.0</p>
              <StarRating rating={5} />
              <p className="text-xs text-muted-foreground mt-1 font-medium">61+ Reviews</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div>
              <p className="text-sm font-semibold text-foreground">Google Rating</p>
              <p className="text-xs text-muted-foreground">Verified Reviews</p>
              <a
                href="https://maps.app.goo.gl/sqefKJb7gXWJj8bBA"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-accent hover:text-deep-green transition-colors mt-1 block"
              >
                View on Google →
              </a>
            </div>
          </div>
        </div>

        {/* Testimonial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="testi-reveal reveal-hidden reveal bg-card rounded-2xl border border-border shadow-card-soft p-6 flex flex-col gap-4 service-card-hover"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Quote icon */}
              <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center">
                <Icon name="ChatBubbleLeftIcon" size={16} className="text-primary" />
              </div>

              <StarRating rating={t.rating} />

              <p className="text-sm text-foreground leading-relaxed flex-1">
                "{t.review}"
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location} · {t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary text-primary rounded-full font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-all duration-200 group"
          >
            Read All Reviews
            <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}