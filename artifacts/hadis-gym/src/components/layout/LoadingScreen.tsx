import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap } from 'lucide-react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
        >
          <div className="relative">
            {/* Pulsing ring */}
            <motion.div
              animate={{ 
                scale: [1, 1.5, 2],
                opacity: [0.8, 0, 0] 
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity,
                ease: "easeOut"
              }}
              className="absolute inset-0 rounded-full bg-primary"
            />
            
            {/* Logo */}
            <div className="w-20 h-20 bg-card rounded-2xl border border-white/10 flex items-center justify-center relative z-10 shadow-2xl">
              <Zap className="w-10 h-10 text-primary fill-primary" />
            </div>
          </div>
          
          <div className="mt-8 overflow-hidden">
            <motion.h1 
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="font-heading font-extrabold text-2xl tracking-widest uppercase text-white"
            >
              Hadi's <span className="text-primary">Gym</span>
            </motion.h1>
          </div>

          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: 200 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="h-1 bg-primary mt-6 rounded-full"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}