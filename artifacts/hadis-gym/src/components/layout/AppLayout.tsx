import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingButtons from './FloatingButtons';
import LoadingScreen from './LoadingScreen';
import MembershipModal from '../ui/MembershipModal';
import { useLocation } from 'wouter';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white dark relative">
      <LoadingScreen />
      <Navbar />
      <main className="flex-1 flex flex-col w-full relative z-0">
        {children}
      </main>
      <Footer />
      <FloatingButtons />
      <MembershipModal />
    </div>
  );
}