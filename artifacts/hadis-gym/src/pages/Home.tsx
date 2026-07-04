import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn';
import { Dumbbell, Flame, Users, Apple, CheckCircle2, ChevronRight, Star, ArrowRight } from 'lucide-react';
import { useMembership } from '@/context/MembershipContext';

// Animated Counter component
const AnimatedCounter = ({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count}{suffix}</span>;
};

export default function Home() {
  const { openModal } = useMembership();
  
  // BMI Calculator State
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmiResult, setBmiResult] = useState<{value: number, category: string, color: string} | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to m
    if (w > 0 && h > 0) {
      const bmi = w / (h * h);
      let category = '';
      let color = '';
      
      if (bmi < 18.5) { category = 'Underweight'; color = 'text-blue-400'; }
      else if (bmi < 24.9) { category = 'Normal'; color = 'text-green-500'; }
      else if (bmi < 29.9) { category = 'Overweight'; color = 'text-yellow-500'; }
      else { category = 'Obese'; color = 'text-red-500'; }

      setBmiResult({ value: parseFloat(bmi.toFixed(1)), category, color });
    }
  };

  return (
    <div className="flex flex-col">
      {/* HERO SECTION */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80" 
            alt="Elite gym facility" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-block px-4 py-1.5 border border-primary/30 rounded-full bg-primary/10 text-primary font-bold text-sm tracking-widest uppercase mb-6">
                Forge Your Legacy
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-[1.1] mb-6 tracking-tight uppercase">
                Transform Your Body.<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Transform Your Life.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                Train with elite coaches, modern equipment, and personalized fitness programs in a relentlessly modern facility.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4 mb-16">
              <button onClick={() => openModal()} className="px-8 py-4 bg-primary text-white font-bold uppercase tracking-widest text-lg hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(255,45,45,0.4)] hover:shadow-[0_0_40px_rgba(255,45,45,0.6)] skew-x-[-10deg]">
                <div className="skew-x-[10deg] flex items-center justify-center gap-2">
                  Join Today <ChevronRight className="w-5 h-5" />
                </div>
              </button>
              <Link href="/programs" className="px-8 py-4 bg-transparent border-2 border-white/20 text-white font-bold uppercase tracking-widest text-lg hover:bg-white/5 transition-all skew-x-[-10deg] text-center">
                <div className="skew-x-[10deg]">View Programs</div>
              </Link>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-white/10">
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-black text-white"><AnimatedCounter end={5000} suffix="+" /></div>
                  <div className="text-sm text-gray-400 font-medium uppercase tracking-wider mt-1">Members</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-black text-white"><AnimatedCounter end={25} /></div>
                  <div className="text-sm text-gray-400 font-medium uppercase tracking-wider mt-1">Trainers</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-black text-white"><AnimatedCounter end={10} /></div>
                  <div className="text-sm text-gray-400 font-medium uppercase tracking-wider mt-1">Years Exp</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-heading font-black text-primary"><AnimatedCounter end={98} suffix="%" /></div>
                  <div className="text-sm text-gray-400 font-medium uppercase tracking-wider mt-1">Success Rate</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 bg-background relative z-10">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Core Pillars</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-black text-white uppercase">The Hadi Difference</h3>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Dumbbell, title: "Strength Training", desc: "Build raw power and muscle with our state-of-the-art free weights and machines." },
              { icon: Flame, title: "Weight Loss", desc: "High-intensity metabolic conditioning designed to shred fat and build endurance." },
              { icon: Users, title: "Personal Coaching", desc: "1-on-1 guidance from elite trainers committed to your absolute success." },
              { icon: Apple, title: "Nutrition Guidance", desc: "Fuel your transformation with science-backed meal plans and macro tracking." }
            ].map((feature, i) => (
              <StaggerItem key={i} className="glass-card p-8 rounded-2xl group cursor-default">
                <div className="w-14 h-14 rounded-xl bg-background border border-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:text-primary transition-colors duration-300">
                  <feature.icon className="w-7 h-7 text-gray-400 group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-xl font-heading font-bold text-white mb-3">{feature.title}</h4>
                <p className="text-gray-400 leading-relaxed text-sm">{feature.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <FadeIn direction="right">
                <img 
                  src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&q=80" 
                  alt="Gym Equipment" 
                  className="rounded-2xl shadow-2xl w-full h-[600px] object-cover border border-white/5"
                />
              </FadeIn>
            </div>
            <div className="lg:w-1/2">
              <FadeIn direction="left">
                <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Why Us</h2>
                <h3 className="text-3xl md:text-5xl font-heading font-black text-white uppercase mb-6">More Than Just a Gym</h3>
                <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                  We provide an environment engineered for results. From the lighting to the equipment layout, every detail is designed to push you further.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    "Modern Equipment", "Certified Trainers", 
                    "Flexible Membership", "Personalized Plans", 
                    "Group Classes", "Clean Environment"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-white font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-12">
                  <Link href="/contact" className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider hover:text-white transition-colors">
                    Learn More About Us <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMATIONS */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Real Results</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-black text-white uppercase">Transformations</h3>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Michael T.", lost: "45 lbs", time: "16 Weeks", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80" },
              { name: "Sarah W.", lost: "25 lbs", time: "12 Weeks", img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600&q=80" },
              { name: "David L.", lost: "30 lbs", time: "14 Weeks", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80" },
            ].map((t, i) => (
              <StaggerItem key={i} className="glass-card rounded-2xl overflow-hidden group">
                <div className="relative h-72 overflow-hidden">
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
                    Before / After
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-heading font-bold text-white mb-4">{t.name}</h4>
                  <div className="flex justify-between items-center border-t border-white/10 pt-4">
                    <div>
                      <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Lost</div>
                      <div className="text-lg font-black text-primary">{t.lost}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Time</div>
                      <div className="text-lg font-black text-white">{t.time}</div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* GALLERY / MASONRY */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <FadeIn className="mb-12">
            <h3 className="text-3xl md:text-5xl font-heading font-black text-white uppercase text-center">Inside the Facility</h3>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <img src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600" className="w-full h-48 md:h-64 object-cover rounded-xl" alt="Gym" />
            <img src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600" className="w-full h-48 md:h-64 object-cover rounded-xl" alt="Gym" />
            <img src="https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600" className="w-full h-48 md:h-64 object-cover rounded-xl hidden md:block" alt="Gym" />
            <img src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600" className="w-full h-48 md:h-64 object-cover rounded-xl hidden md:block" alt="Gym" />
            <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600" className="w-full h-48 md:h-64 object-cover rounded-xl" alt="Gym" />
            <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600" className="w-full h-48 md:h-64 object-cover rounded-xl" alt="Gym" />
          </div>
        </div>
      </section>

      {/* BMI CALCULATOR & SCHEDULE (Split Layout) */}
      <section className="py-24 bg-card border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* BMI Calc */}
            <FadeIn direction="right">
              <h3 className="text-3xl font-heading font-black text-white uppercase mb-6">Calculate Your BMI</h3>
              <p className="text-gray-400 mb-8">Determine your body mass index to establish your starting point and set realistic fitness goals.</p>
              
              <form onSubmit={calculateBMI} className="glass-card p-8 rounded-2xl">
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Weight (kg)</label>
                    <input 
                      type="number" 
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="e.g. 75"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Height (cm)</label>
                    <input 
                      type="number" 
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="e.g. 180"
                    />
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold uppercase tracking-wider rounded-md transition-colors">
                  Calculate
                </button>

                {bmiResult && (
                  <div className="mt-8 pt-8 border-t border-white/10 text-center">
                    <div className="text-4xl font-heading font-black text-white mb-2">{bmiResult.value}</div>
                    <div className={`text-xl font-bold uppercase tracking-widest ${bmiResult.color}`}>
                      {bmiResult.category}
                    </div>
                  </div>
                )}
              </form>
            </FadeIn>

            {/* Schedule */}
            <FadeIn direction="left">
              <h3 className="text-3xl font-heading font-black text-white uppercase mb-6">Weekly Schedule</h3>
              <p className="text-gray-400 mb-8">Group classes engineered for maximum impact. Join our elite trainers for high-energy sessions.</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[500px]">
                  <thead>
                    <tr>
                      <th className="py-4 px-4 bg-background/50 border-b border-white/10 text-xs font-bold text-gray-400 uppercase tracking-wider">Time</th>
                      <th className="py-4 px-4 bg-background/50 border-b border-white/10 text-xs font-bold text-gray-400 uppercase tracking-wider">Mon-Wed</th>
                      <th className="py-4 px-4 bg-background/50 border-b border-white/10 text-xs font-bold text-gray-400 uppercase tracking-wider">Thu-Fri</th>
                      <th className="py-4 px-4 bg-background/50 border-b border-white/10 text-xs font-bold text-gray-400 uppercase tracking-wider">Weekend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { t: "06:00 AM", d1: "HIIT", d2: "CrossFit", d3: "Yoga" },
                      { t: "09:00 AM", d1: "Strength", d2: "Zumba", d3: "Cardio" },
                      { t: "05:00 PM", d1: "Powerlifting", d2: "Strength", d3: "Closed" },
                      { t: "07:00 PM", d1: "CrossFit", d2: "Yoga", d3: "Closed" }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-white/5 transition-colors group cursor-pointer">
                        <td className="py-4 px-4 border-b border-white/5 text-primary font-bold">{row.t}</td>
                        <td className="py-4 px-4 border-b border-white/5 text-white font-medium">{row.d1}</td>
                        <td className="py-4 px-4 border-b border-white/5 text-white font-medium">{row.d2}</td>
                        <td className="py-4 px-4 border-b border-white/5 text-white font-medium">{row.d3}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative py-24 bg-gradient-to-br from-primary/20 via-background to-background border-t border-primary/20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase mb-6 tracking-tight">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
              No excuses. Only execution. Join Hadi's Gym today and unlock your true potential.
            </p>
            <button onClick={() => openModal()} className="px-10 py-5 bg-primary text-white font-black uppercase tracking-widest text-xl hover:bg-primary/90 transition-all shadow-[0_0_40px_rgba(255,45,45,0.6)] animate-pulse skew-x-[-10deg]">
              <div className="skew-x-[10deg]">Join Now</div>
            </button>
          </FadeIn>
        </div>
      </section>

    </div>
  );
}