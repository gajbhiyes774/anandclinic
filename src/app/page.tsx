import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import InfoBar from '@/app/components/InfoBar';
import ServicesSection from '@/app/components/ServicesSection';
import DoctorTrustSection from '@/app/components/DoctorTrustSection';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import AppointmentCTASection from '@/app/components/AppointmentCTASection';
import WhatsAppFloat from '@/app/components/WhatsAppFloat';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <HeroSection />
      <InfoBar />
      <ServicesSection />
      <DoctorTrustSection />
      <TestimonialsSection />
      <AppointmentCTASection />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}