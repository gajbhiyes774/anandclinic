'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const services = [
  {
    id: 'general-medicine',
    icon: 'HeartIcon' as const,
    title: 'General Medicine & Internal Medicine',
    description:
      'Comprehensive diagnosis and treatment for adult medical conditions. Expert evaluation of symptoms, lab results, and personalized care plans.',
    tag: 'Core Specialty',
    accent: 'primary',
    large: true,
  },
  {
    id: 'diabetes',
    icon: 'BeakerIcon' as const,
    title: 'Diabetes Management',
    description:
      'Specialized diabetology care including Type 1, Type 2, and gestational diabetes. HbA1c monitoring, insulin management, and lifestyle counseling.',
    tag: 'Diabetology',
    accent: 'accent',
    large: false,
  },
  {
    id: 'fever',
    icon: 'FireIcon' as const,
    title: 'Fever & Infections',
    description: 'Rapid diagnosis and treatment of viral, bacterial, and seasonal infections. Dengue, typhoid, malaria workups.',
    tag: 'Infectious Disease',
    accent: 'warm-blue',
    large: false,
  },
  {
    id: 'hypertension',
    icon: 'ArrowTrendingUpIcon' as const,
    title: 'Hypertension & BP Management',
    description: 'Long-term blood pressure monitoring, risk stratification, and medication management to prevent cardiovascular complications.',
    tag: 'Cardiology',
    accent: 'primary',
    large: false,
  },
  {
    id: 'respiratory',
    icon: 'CloudIcon' as const,
    title: 'Respiratory Diseases',
    description: 'Management of asthma, COPD, bronchitis, and other pulmonary conditions with evidence-based protocols.',
    tag: 'Pulmonology',
    accent: 'accent',
    large: false,
  },
  {
    id: 'thyroid',
    icon: 'BoltIcon' as const,
    title: 'Thyroid Disorders',
    description: 'Diagnosis and management of hypothyroidism, hyperthyroidism, and thyroid nodules with regular TSH monitoring.',
    tag: 'Endocrinology',
    accent: 'warm-blue',
    large: false,
  },
  {
    id: 'kidney-liver',
    icon: 'CubeIcon' as const,
    title: 'Kidney & Liver Disorders',
    description: 'Evaluation and management of chronic kidney disease, liver function abnormalities, and related metabolic conditions.',
    tag: 'Nephrology',
    accent: 'primary',
    large: false,
  },
  {
    id: 'preventive',
    icon: 'ShieldCheckIcon' as const,
    title: 'Preventive Health Checkups',
    description: 'Annual health screening packages, blood panel reviews, and wellness consultations tailored to your age and risk profile.',
    tag: 'Preventive Care',
    accent: 'accent',
    large: false,
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-hidden');
            entry.target.classList.add('reveal');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.service-card-reveal');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 service-card-reveal reveal-hidden reveal">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent mb-2">What We Treat</p>
            <h2 className="text-section-title font-extrabold text-foreground">
              Our Medical
              <span className="text-primary"> Specialities</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-warm-blue transition-colors group"
          >
            View All Services
            <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* BENTO GRID AUDIT:
          Array has 8 cards: [GeneralMedicine(large), Diabetes, Fever, Hypertension, Respiratory, Thyroid, KidneyLiver, Preventive]
          Row 1: [col-1-2: GeneralMedicine cs-2] [col-3: Diabetes cs-1]
          Row 2: [col-1: Fever cs-1] [col-2: Hypertension cs-1] [col-3: Respiratory cs-1]
          Row 3: [col-1: Thyroid cs-1] [col-2: KidneyLiver cs-1] [col-3: Preventive cs-1]
          Placed 8/8 ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {/* Card 0: GeneralMedicine — col-span-2 (large) */}
          <ServiceCard service={services[0]} colSpan="lg:col-span-2" index={0} />

          {/* Card 1: Diabetes */}
          <ServiceCard service={services[1]} colSpan="" index={1} />

          {/* Cards 2-4: Fever, Hypertension, Respiratory */}
          {services.slice(2, 5).map((service, i) => (
            <ServiceCard key={service.id} service={service} colSpan="" index={i + 2} />
          ))}

          {/* Cards 5-7: Thyroid, KidneyLiver, Preventive */}
          {services.slice(5, 8).map((service, i) => (
            <ServiceCard key={service.id} service={service} colSpan="" index={i + 5} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  colSpan,
  index,
}: {
  service: (typeof services)[0];
  colSpan: string;
  index: number;
}) {
  const isLarge = service.large;
  const accentColorMap: Record<string, string> = {
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-light-green text-deep-green',
    'warm-blue': 'bg-secondary/30 text-warm-blue',
  };
  const iconBgMap: Record<string, string> = {
    primary: 'bg-primary text-primary-foreground',
    accent: 'bg-accent text-accent-foreground',
    'warm-blue': 'bg-warm-blue text-primary-foreground',
  };

  return (
    <div
      className={`service-card-reveal reveal-hidden reveal ${colSpan} bg-card rounded-2xl border border-border shadow-card-soft service-card-hover p-6 flex flex-col gap-4 group`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${iconBgMap[service.accent]}`}>
          <Icon name={service.icon} size={20} variant="solid" />
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${accentColorMap[service.accent]}`}>
          {service.tag}
        </span>
      </div>

      <div>
        <h3 className={`font-bold text-foreground mb-2 ${isLarge ? 'text-xl' : 'text-base'}`}>
          {service.title}
        </h3>
        <p className={`text-muted-foreground leading-relaxed ${isLarge ? 'text-base' : 'text-sm'}`}>
          {service.description}
        </p>
      </div>

      {isLarge && (
        <Link
          href="/appointment"
          className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-deep-green transition-colors group/link"
        >
          Book Consultation
          <Icon name="ArrowRightIcon" size={14} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}