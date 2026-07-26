'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <section className="pt-24 md:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <div className="relative max-w-sm mx-auto lg:mx-0">
              <div className="arch-image overflow-hidden shadow-float relative">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1b71e3ec3-1772594817080.png"
                  alt="Dr. Amit A. Shrawankar — Consultant Physician & Diabetologist"
                  width={400}
                  height={520}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
              </div>
              <div className="absolute -top-4 -right-4 bg-card rounded-2xl p-4 shadow-float border border-border float-card z-10">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <Icon name="BuildingOffice2Icon" size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">GMC Nagpur</p>
                    <p className="text-xs text-muted-foreground">2017–2020</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-accent rounded-2xl p-4 shadow-float z-10 float-card-delayed">
                <p className="text-2xl font-extrabold text-accent-foreground leading-none">5000+</p>
                <p className="text-xs font-medium text-accent-foreground/80">Patients Treated</p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">About the Doctor</p>
                <h1 className="text-section-title font-extrabold text-foreground mb-2">
                  Dr. Amit A. Shrawankar
                </h1>
                <p className="text-xl font-medium text-primary">Consultant Physician & Diabetologist</p>
              </div>

              <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
                With over 8 years of clinical experience and an MD in Medicine from Government Medical College Nagpur,
                Dr. Shrawankar brings expert, compassionate care to every consultation. He takes time to listen,
                explains clearly, and ensures every patient leaves with a clear path to recovery.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  'MBBS — Government Medical College, Nagpur',
                  'MD Medicine — GMC Nagpur (2017–2020)',
                  'Consultant Physician & Internist',
                  'Specialist in Diabetology',
                ].map((cred, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <Icon name="CheckIcon" size={12} variant="solid" className="text-accent-foreground" />
                    </div>
                    <span className="text-sm text-muted-foreground font-medium">{cred}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                {[
                  { value: '8+', label: 'Years Experience', icon: 'BriefcaseIcon' as const },
                  { value: '5000+', label: 'Patients Treated', icon: 'UserGroupIcon' as const },
                  { value: '5.0★', label: 'Google Rating', icon: 'StarIcon' as const },
                  { value: 'MD', label: 'GMC Nagpur', icon: 'AcademicCapIcon' as const },
                ].map((stat) => (
                  <div key={stat.label} className="bg-card rounded-xl p-4 text-center border border-border shadow-card-soft">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-2">
                      <Icon name={stat.icon} size={16} variant="solid" className="text-primary" />
                    </div>
                    <p className="text-xl font-extrabold text-foreground leading-none">{stat.value}</p>
                    <p className="text-xs text-muted-foreground font-medium mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-deep-green transition-all duration-200 self-start group"
              >
                ← Back to Home
                <Icon name="ArrowRightIcon" size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
