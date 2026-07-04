import React, { useState } from 'react';
import { useMembership } from '@/context/MembershipContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function MembershipModal() {
  const { isModalOpen, closeModal, selectedPlan } = useMembership();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: selectedPlan || 'Standard'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync plan when opened
  React.useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan, isModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Application Received!",
        description: "Welcome to the family. We'll contact you shortly.",
        className: "bg-card border-primary text-white",
      });
      closeModal();
      setFormData({ name: '', email: '', phone: '', plan: 'Standard' });
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="membership-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-lg bg-card border border-white/10 shadow-2xl pointer-events-auto overflow-hidden rounded-xl relative"
              onKeyDown={(e) => { if (e.key === 'Escape') closeModal(); }}
              tabIndex={-1}
            >
              {/* Header */}
              <div className="bg-background px-6 py-6 border-b border-white/5 relative">
                <button 
                  onClick={closeModal}
                  aria-label="Close membership modal"
                  className="absolute right-4 top-4 text-muted-foreground hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <h3 id="membership-modal-title" className="font-heading font-bold text-2xl uppercase tracking-wider text-white">
                  Join <span className="text-primary">Hadi's Gym</span>
                </h3>
                <p className="text-muted-foreground mt-2 text-sm">
                  Start your transformation today. Fill out the form below.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Select Plan</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['Basic', 'Standard', 'Premium'].map(plan => (
                      <button
                        key={plan}
                        type="button"
                        onClick={() => setFormData({...formData, plan})}
                        className={`py-3 px-2 rounded-md border text-sm font-semibold transition-all ${
                          formData.plan === plan 
                            ? 'border-primary bg-primary/10 text-primary' 
                            : 'border-white/10 bg-background text-gray-400 hover:border-white/30'
                        }`}
                      >
                        {plan}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 bg-primary hover:bg-primary/90 disabled:opacity-50 text-white font-bold py-4 uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,45,45,0.2)] skew-x-[-2deg] flex items-center justify-center gap-2"
                >
                  <div className="skew-x-[2deg] flex items-center gap-2">
                    {isSubmitting ? 'Processing...' : (
                      <>Submit Application <Check className="w-5 h-5" /></>
                    )}
                  </div>
                </button>
                <p className="text-center text-xs text-muted-foreground mt-4">
                  By submitting, you agree to our Terms of Service & Privacy Policy.
                </p>

              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}