import React, { useState } from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn';
import { Instagram, Twitter, Facebook, Award, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TRAINERS = [
  { id: 1, name: "Marcus Cole", role: "Head Strength Coach", exp: "12 Years", tags: ["Powerlifting", "Muscle Building"], certs: ["CSCS", "USAW Level 1", "CPR/AED"], img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400", bio: "Marcus is our lead strength coach. He has trained professional athletes and competitive powerlifters. His approach combines scientifically proven periodization with intense, focused execution." },
  { id: 2, name: "Alex Rivera", role: "Bodybuilding Coach", exp: "9 Years", tags: ["Hypertrophy", "Posing"], certs: ["IFBB Pro", "NASM-CPT"], img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400", bio: "Alex specializes in aesthetic transformations. As an IFBB Pro, he understands exactly what it takes to build a stage-ready physique, focusing on symmetry, proportion, and conditioning." },
  { id: 3, name: "Sara Kim", role: "Weight Loss Specialist", exp: "7 Years", tags: ["Fat Loss", "Nutrition"], certs: ["Precision Nutrition L2", "ACE-CPT"], img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400", bio: "Sara has helped hundreds of clients lose life-changing amounts of weight. Her holistic approach ensures that clients not only lose weight but keep it off through sustainable habits." },
  { id: 4, name: "Jordan Miles", role: "Cardio & Dance", exp: "5 Years", tags: ["Endurance", "Zumba"], certs: ["Zumba Instructor", "AFAA Group Fitness"], img: "https://images.unsplash.com/photo-1524901548305-08eeddc35080?w=400", bio: "Jordan brings the energy to every class. Her infectious enthusiasm and high-tempo workouts make burning calories feel like a party rather than a chore." },
  { id: 5, name: "Chris Wu", role: "CrossFit Coach", exp: "8 Years", tags: ["HIIT", "Olympic Lifting"], certs: ["CrossFit Level 2", "USAW Level 1"], img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400", bio: "Chris pushes limits. His programming is rigorous and demanding, designed for those who want to achieve elite functional fitness." },
  { id: 6, name: "Dana Stone", role: "Yoga & Wellness", exp: "10 Years", tags: ["Mobility", "Recovery"], certs: ["RYT-500", "FMS Level 1"], img: "https://images.unsplash.com/photo-1529516548873-9ce57c8f155e?w=400", bio: "Dana focuses on the longevity of the body. Her sessions are essential for athletes looking to improve mobility, prevent injuries, and accelerate recovery." },
  { id: 7, name: "Priya Patel", role: "Dietitian", exp: "6 Years", tags: ["Meal Prep", "Macros"], certs: ["Registered Dietitian", "CSSD"], img: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=400", bio: "Priya translates complex nutritional science into actionable daily habits. She ensures our members fuel their bodies correctly for their specific goals." },
  { id: 8, name: "Ryan Torres", role: "Sports Performance", exp: "11 Years", tags: ["Agility", "Speed"], certs: ["CSCS", "EXOS Performance Specialist"], img: "https://images.unsplash.com/photo-1530822847156-5df684ec5993?w=400", bio: "Ryan trains athletes to move faster and jump higher. His biomechanical approach unlocks explosive power and speed." }
];

export default function Trainers() {
  const [selectedTrainer, setSelectedTrainer] = useState<typeof TRAINERS[0] | null>(null);

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        
        <FadeIn className="text-center mb-16 pt-10">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white uppercase mb-4">Meet Our Trainers</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Elite coaching from industry veterans. Our staff is hand-picked for their expertise, passion, and proven track record of delivering results.
          </p>
        </FadeIn>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS.map(trainer => (
            <StaggerItem key={trainer.id} className="glass-card rounded-2xl overflow-hidden group">
              <div className="h-72 relative overflow-hidden">
                <img src={trainer.img} alt={trainer.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-heading font-bold text-white leading-tight">{trainer.name}</h3>
                  <p className="text-primary font-bold text-sm uppercase tracking-wider">{trainer.role}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {trainer.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs text-gray-300 uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 text-gray-400 text-sm mb-6 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-1">
                    <Award className="w-4 h-4 text-primary" /> {trainer.exp}
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-3">
                    <a href="#" className="text-gray-500 hover:text-white transition-colors"><Instagram className="w-4 h-4" /></a>
                    <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
                    <a href="#" className="text-gray-500 hover:text-white transition-colors"><Facebook className="w-4 h-4" /></a>
                  </div>
                  <button 
                    onClick={() => setSelectedTrainer(trainer)}
                    className="text-xs font-bold text-white hover:text-primary transition-colors uppercase tracking-wider"
                  >
                    View Profile &rarr;
                  </button>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selectedTrainer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedTrainer(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={e => e.stopPropagation()}
              className="bg-card border border-white/10 rounded-2xl max-w-3xl w-full overflow-hidden flex flex-col md:flex-row relative"
            >
              <button 
                onClick={() => setSelectedTrainer(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="md:w-2/5 h-64 md:h-auto relative">
                <img src={selectedTrainer.img} alt={selectedTrainer.name} className="w-full h-full object-cover object-top" />
              </div>
              
              <div className="md:w-3/5 p-8 flex flex-col">
                <h2 className="text-3xl font-heading font-black text-white mb-1">{selectedTrainer.name}</h2>
                <p className="text-primary font-bold uppercase tracking-wider mb-6">{selectedTrainer.role}</p>
                
                <p className="text-gray-300 leading-relaxed mb-8 flex-1">
                  {selectedTrainer.bio}
                </p>

                <div className="grid grid-cols-2 gap-6 mb-8 border-t border-white/10 pt-6">
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Experience</h4>
                    <p className="text-white font-medium">{selectedTrainer.exp}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Certifications</h4>
                    <ul className="text-sm text-gray-300 space-y-1">
                      {selectedTrainer.certs.map(c => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setSelectedTrainer(null)} className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase tracking-wider rounded transition-colors text-sm">
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}