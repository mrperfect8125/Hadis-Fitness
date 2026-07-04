import React, { useState } from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn';
import { Dumbbell } from 'lucide-react';
import { useMembership } from '@/context/MembershipContext';

const PROGRAMS = [
  { id: 1, title: "Strength Training", diff: "Intermediate", diffColor: "text-yellow-500", trainer: "Marcus Cole", dur: "8 Weeks", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400", desc: "Build a foundation of raw power and muscle density with compound movements." },
  { id: 2, title: "Bodybuilding", diff: "Advanced", diffColor: "text-red-500", trainer: "Alex Rivera", dur: "12 Weeks", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400", desc: "Hypertrophy focused program for maximum muscle growth and aesthetic symmetry." },
  { id: 3, title: "Fat Loss", diff: "Beginner", diffColor: "text-green-500", trainer: "Sara Kim", dur: "6 Weeks", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400", desc: "Shed unwanted body fat while preserving lean muscle mass through metabolic conditioning." },
  { id: 4, title: "Cardio Blast", diff: "Beginner", diffColor: "text-green-500", trainer: "Jordan Miles", dur: "4 Weeks", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400", desc: "High-energy endurance training to improve cardiovascular health." },
  { id: 5, title: "HIIT", diff: "Intermediate", diffColor: "text-yellow-500", trainer: "Chris Wu", dur: "8 Weeks", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400", desc: "High-intensity interval training designed to push your limits and maximize calorie burn." },
  { id: 6, title: "CrossFit", diff: "Advanced", diffColor: "text-red-500", trainer: "Dana Stone", dur: "10 Weeks", img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400", desc: "Constantly varied functional movements executed at high intensity." },
  { id: 7, title: "Powerlifting", diff: "Advanced", diffColor: "text-red-500", trainer: "Marcus Cole", dur: "12 Weeks", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400", desc: "Focus purely on the big three: Squat, Bench Press, and Deadlift." },
  { id: 8, title: "Functional Fitness", diff: "Intermediate", diffColor: "text-yellow-500", trainer: "Sara Kim", dur: "8 Weeks", img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400", desc: "Train your muscles to work together and prepare them for daily tasks." },
  { id: 9, title: "Yoga & Flexibility", diff: "Beginner", diffColor: "text-green-500", trainer: "Jordan Miles", dur: "Ongoing", img: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400", desc: "Improve mobility, flexibility, and core strength while finding mental focus." },
  { id: 10, title: "Zumba Dance", diff: "Beginner", diffColor: "text-green-500", trainer: "Dana Stone", dur: "Ongoing", img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=400", desc: "Burn calories through dance and energetic movement." }
];

export default function Programs() {
  const [filter, setFilter] = useState("All");
  const { openModal } = useMembership();

  const filtered = filter === "All" ? PROGRAMS : PROGRAMS.filter(p => p.diff === filter);

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        
        <FadeIn className="text-center mb-16 pt-10">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white uppercase mb-4">Our Programs</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose from our elite training programs engineered for specific goals. Whether you're just starting or pushing past plateaus, we have the blueprint.
          </p>
        </FadeIn>

        {/* Filters */}
        <FadeIn delay={0.2} className="flex flex-wrap justify-center gap-4 mb-16">
          {["All", "Beginner", "Intermediate", "Advanced"].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                filter === f 
                  ? 'bg-primary text-white shadow-[0_0_15px_rgba(255,45,45,0.5)]' 
                  : 'bg-card text-gray-400 border border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </FadeIn>

        {/* Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(program => (
            <StaggerItem key={program.id} className="glass-card rounded-2xl overflow-hidden group flex flex-col">
              <div className="h-48 relative overflow-hidden">
                <img src={program.img} alt={program.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 bg-background/80 backdrop-blur rounded border border-white/10 ${program.diffColor}`}>
                    {program.diff}
                  </span>
                  <span className="text-xs font-bold text-white bg-primary/80 backdrop-blur px-2 py-1 rounded">
                    {program.dur}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-heading font-bold text-white mb-2">{program.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-3">{program.desc}</p>
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <Dumbbell className="w-4 h-4 text-gray-300" />
                  </div>
                  <div className="text-sm">
                    <div className="text-gray-500 text-xs font-bold uppercase">Trainer</div>
                    <div className="text-white font-medium">{program.trainer}</div>
                  </div>
                </div>
                <button 
                  onClick={() => openModal()}
                  className="w-full py-3 bg-white/5 hover:bg-primary border border-white/10 hover:border-primary text-white font-bold uppercase tracking-wider text-sm transition-all rounded"
                >
                  Join Program
                </button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No programs found for this filter.
          </div>
        )}

      </div>
    </div>
  );
}