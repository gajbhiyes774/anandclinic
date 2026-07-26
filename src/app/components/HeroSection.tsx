'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / rect.width - 0.5;
      const my = (e.clientY - rect.top) / rect.height - 0.5;

      const blob1 = hero.querySelector<HTMLElement>('.blob-1');
      const blob2 = hero.querySelector<HTMLElement>('.blob-2');
      if (blob1) blob1.style.transform = `translate(${mx * 30}px, ${my * 20}px)`;
      if (blob2) blob2.style.transform = `translate(${mx * -20}px, ${my * -15}px)`;
    };

    const hero = heroRef.current;
    if (hero) hero.addEventListener('mousemove', handleMouseMove);
    return () => {if (hero) hero.removeEventListener('mousemove', handleMouseMove);};
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen hero-gradient flex flex-col justify-center overflow-hidden pt-20">
      
      {/* Atmospheric depth blobs */}
      <div className="blob-1 absolute top-20 left-10 w-96 h-96 blob-primary pointer-events-none transition-transform duration-700" />
      <div className="blob-2 absolute bottom-20 right-10 w-80 h-80 blob-accent pointer-events-none transition-transform duration-700" />
      <div className="absolute top-1/3 left-1/2 w-64 h-64 blob-primary pointer-events-none opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: Text content */}
          <div className="flex flex-col items-start relative z-10 order-2 lg:order-1">
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border shadow-card-soft mb-6 animate-fade-in-scale">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) =>
                <svg key={i} className="w-4 h-4 star-filled" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </div>
              <span className="text-sm font-semibold text-foreground">5.0</span>
              <span className="text-xs text-muted-foreground font-medium">· 61+ Google Reviews</span>
            </div>

            {/* Main headline */}
            <div className="mb-3 animate-fade-in-up delay-100">
              <h1 className="text-hero-xl font-extrabold text-primary leading-none tracking-tight">
                ANAND
              </h1>
              <h1 className="text-hero-xl font-extrabold text-foreground leading-none tracking-tight">
                Speciality
              </h1>
              <h1 className="text-hero-xl font-extrabold leading-none tracking-tight text-warm-blue">
                Clinic
              </h1>
            </div>

            {/* Hindi name */}
            <p className="text-base font-medium text-muted-foreground mb-4 animate-fade-in-up delay-200">
              डॉ अमित श्रावणकर'स आनंद स्पेशलिटी क्लिनिक
            </p>

            {/* Tagline */}
            <p className="text-lg md:text-xl font-medium text-muted-foreground mb-3 max-w-md animate-fade-in-up delay-200">
              Your Health, Our Priority
            </p>

            <p className="text-base text-muted-foreground mb-8 max-w-md leading-relaxed animate-fade-in-up delay-300">
              Expert consultation in General Medicine, Diabetes Management, and Internal Medicine.
              Trusted by 5,000+ patients in Nagpur.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-3 mb-10 animate-fade-in-up delay-400">
              <Link
                href="/appointment"
                className="flex items-center gap-2 px-7 py-3.5 bg-accent text-accent-foreground rounded-full font-semibold text-base shadow-green-glow hover:bg-deep-green transition-all duration-200 group">
                
                <Icon name="CalendarDaysIcon" size={18} variant="solid" />
                Book Appointment
                <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="flex items-center gap-2 px-7 py-3.5 bg-card border border-border text-foreground rounded-full font-semibold text-base hover:bg-muted hover:border-primary transition-all duration-200">
                
                Our Services
              </Link>
            </div>

            {/* Quick stats */}
            <div className="flex items-center gap-6 animate-fade-in-up delay-500">
              <div className="text-center">
                <p className="text-2xl font-extrabold text-primary">8+</p>
                <p className="text-xs text-muted-foreground font-medium">Years Exp.</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-extrabold text-primary">5000+</p>
                <p className="text-xs text-muted-foreground font-medium">Patients</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-extrabold text-primary">MD</p>
                <p className="text-xs text-muted-foreground font-medium">GMC Nagpur</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Visual composition */}
          <div className="relative flex items-center justify-center lg:justify-end order-1 lg:order-2 py-8 lg:py-0">
            {/* Arched doctor image */}
            <div className="relative w-full max-w-xs md:max-w-sm mx-auto lg:mx-0">
              <div className="arch-image overflow-hidden shadow-float relative group">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1dfa89059-1767197235564.png"
                  alt="Doctor in white coat standing in bright clinic, professional medical setting, clean white walls, warm lighting"
                  width={480}
                  height={640}
                  priority
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                
                {/* Scrim for text overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />

                {/* Doctor name badge on image */}
                <div className="absolute bottom-5 left-5 right-5 text-primary-foreground">
                  <p className="text-xs font-semibold opacity-80 mb-0.5">Consultant Physician</p>
                  <p className="text-lg font-bold leading-tight">Dr. Amit A. Shrawankar</p>
                  <p className="text-xs opacity-70">MBBS, MD Medicine · GMC Nagpur</p>
                </div>
              </div>

              {/* Floating credential card — top right */}
              <div
                className="absolute -top-4 -right-4 md:-right-8 w-44 bg-card rounded-2xl p-4 shadow-float border border-border float-card z-20"
                style={{ '--float-rotate': '3deg' } as React.CSSProperties}>
                
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
                    <Icon name="AcademicCapIcon" size={16} variant="solid" className="text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground leading-none">MD Medicine</p>
                    <p className="text-xs text-muted-foreground">GMC Nagpur</p>
                  </div>
                </div>
                <div className="h-px bg-border my-2" />
                <p className="text-xs text-muted-foreground">Diabetologist & Internist</p>
              </div>

              {/* Floating review card — bottom left */}
              <div
                className="absolute -bottom-6 -left-4 md:-left-8 w-52 bg-card rounded-2xl p-4 shadow-float border border-border float-card-delayed z-20"
                style={{ '--float-rotate': '-3deg' } as React.CSSProperties}>
                
                <div className="flex items-center gap-0.5 mb-2">
                {[...Array(5)].map((_, i) =>
                <svg key={i} className="w-3.5 h-3.5 star-filled" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
                </div>
                <p className="text-xs text-foreground font-medium leading-relaxed mb-2">
                  "Always helpful and kind. Highly recommend!"
                </p>
                <p className="text-xs text-muted-foreground font-semibold">— Darpana K.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-50 animate-bounce">
        <span className="text-xs text-muted-foreground font-medium">Scroll</span>
        <Icon name="ChevronDownIcon" size={18} className="text-muted-foreground" />
      </div>
    </section>);

}