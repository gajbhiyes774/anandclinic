'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const stats = [
{ value: '8+', label: 'Years Experience', icon: 'BriefcaseIcon' as const },
{ value: '5000+', label: 'Patients Treated', icon: 'UserGroupIcon' as const },
{ value: '5.0★', label: 'Google Rating', icon: 'StarIcon' as const },
{ value: 'MD', label: 'GMC Nagpur', icon: 'AcademicCapIcon' as const }];


const credentials = [
'MBBS — Government Medical College, Nagpur',
'MD Medicine — GMC Nagpur (2017–2020)',
'Consultant Physician & Internist',
'Specialist in Diabetology'];


export default function DoctorTrustSection() {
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
    const els = sectionRef.current?.querySelectorAll('.trust-reveal');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-20 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT: Doctor image + floating cards */}
          <div className="relative flex justify-center lg:justify-start trust-reveal reveal-hidden reveal">
            <div className="relative w-full max-w-sm">
              {/* Arch image */}
              <div className="arch-image overflow-hidden shadow-float relative">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1b71e3ec3-1772594817080.png"
                  alt="Professional doctor smiling in clinical white coat, bright office background, friendly approachable expression"
                  width={400}
                  height={520}
                  className="w-full h-full object-cover" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
              </div>

              {/* Floating: GMC badge */}
              <div className="absolute -top-4 -right-4 bg-card rounded-2xl p-4 shadow-float border border-border float-card z-10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon name="BuildingOffice2Icon" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">GMC Nagpur</p>
                    <p className="text-xs text-muted-foreground">2017–2020</p>
                  </div>
                </div>
              </div>

              {/* Floating: Patient count */}
              <div className="absolute -bottom-4 -right-4 bg-accent rounded-2xl p-4 shadow-float z-10 float-card-delayed">
                <p className="text-2xl font-extrabold text-accent-foreground leading-none">5000+</p>
                <p className="text-xs font-medium text-accent-foreground/80">Patients Treated</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Content */}
          <div className="text-primary-foreground trust-reveal reveal-hidden reveal flex flex-col gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-secondary mb-3">Meet Your Doctor</p>
              <h2 className="text-section-title font-extrabold text-primary-foreground mb-2">
                Dr. Amit A. Shrawankar
              </h2>
              <p className="text-lg font-medium text-secondary">
                Consultant Physician & Diabetologist
              </p>
            </div>

            <p className="text-base text-primary-foreground/80 leading-relaxed max-w-lg">
              With over 8 years of clinical experience and an MD in Medicine from Government Medical College Nagpur,
              Dr. Shrawankar brings expert, compassionate care to every consultation. He takes time to listen,
              explains clearly, and ensures every patient leaves with a clear path to recovery.
            </p>

            {/* Credentials list */}
            <ul className="flex flex-col gap-3">
              {credentials.map((cred, i) =>
              <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <Icon name="CheckIcon" size={12} variant="solid" className="text-accent-foreground" />
                  </div>
                  <span className="text-sm text-primary-foreground/90 font-medium">{cred}</span>
                </li>
              )}
            </ul>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {stats.map((stat) =>
              <div key={stat.label} className="bg-primary-foreground/10 rounded-xl p-3 text-center border border-primary-foreground/10">
                  <p className="text-xl font-extrabold text-primary-foreground">{stat.value}</p>
                  <p className="text-xs text-primary-foreground/60 font-medium mt-0.5">{stat.label}</p>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground text-primary rounded-full font-semibold text-sm hover:bg-secondary transition-all duration-200 self-start group">
              
              Full Profile
              <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>);

}
