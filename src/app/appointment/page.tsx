'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AppointmentCTASection from '@/app/components/AppointmentCTASection';

export default function AppointmentPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <AppointmentCTASection />
      <Footer />
    </main>
  );
}
