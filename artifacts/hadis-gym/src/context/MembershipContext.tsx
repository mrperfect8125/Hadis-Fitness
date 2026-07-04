import React, { createContext, useContext, useState } from 'react';

type MembershipContextType = {
  isModalOpen: boolean;
  openModal: (plan?: string) => void;
  closeModal: () => void;
  selectedPlan: string;
};

const MembershipContext = createContext<MembershipContextType | undefined>(undefined);

export function MembershipProvider({ children }: { children: React.ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('');

  const openModal = (plan = '') => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  return (
    <MembershipContext.Provider value={{ isModalOpen, openModal, closeModal, selectedPlan }}>
      {children}
    </MembershipContext.Provider>
  );
}

export function useMembership() {
  const context = useContext(MembershipContext);
  if (context === undefined) {
    throw new Error('useMembership must be used within a MembershipProvider');
  }
  return context;
}