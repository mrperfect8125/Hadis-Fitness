import React, { useState } from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn';
import { Check, Info } from 'lucide-react';
import { useMembership } from '@/context/MembershipContext';
import * as Accordion from '@radix-ui/react-accordion';

const FAQS = [
  { q: "Is there a trial period?", a: "We offer a 3-day free trial for local residents to experience the facility and equipment." },
  { q: "Can I cancel my membership?", a: "Monthly plans can be canceled anytime with a 30-day notice. Annual plans have a different cancellation policy detailed in the contract." },
  { q: "Are group classes included?", a: "Group classes are included in the Standard and Premium tiers. Basic members can purchase class passes separately." },
  { q: "Do you have locker rooms and showers?", a: "Yes, our facility features luxury locker rooms, showers, towel service, and a sauna." },
  { q: "What is the age requirement?", a: "Members must be at least 16 years old. Minors require a parent's signature." },
  { q: "Can I freeze my account?", a: "Yes, you can freeze your membership for up to 3 months per calendar year for medical or travel reasons." }
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'annual'>('monthly');
  const { openModal } = useMembership();

  const getPrice = (base: number) => {
    if (billingCycle === 'quarterly') return Math.floor(base * 0.85); // roughly $25, $49, $79
    if (billingCycle === 'annual') return Math.floor(base * 0.65); // roughly $19, $39, $59
    return base; // $29, $59, $99
  };

  const PLANS = [
    { name: "Basic", basePrice: 29, desc: "For those focused purely on the iron.", features: ["Gym Access 24/7", "Locker Room & Showers", "Free WiFi", "Basic Equipment Access", "1 Free Assessment"] },
    { name: "Standard", basePrice: 59, desc: "The sweet spot for complete fitness.", popular: false, features: ["Everything in Basic", "Unlimited Group Classes", "Basic Nutrition Guide", "Access to Cardio Zone", "2 Guest Passes/Month"] },
    { name: "Premium", basePrice: 99, desc: "Elite level support and recovery.", popular: true, features: ["Everything in Standard", "1 Personal Training Session/Month", "Custom Diet Plan via App", "Priority Support", "Full Recovery Zone Access (Sauna/Cold Plunge)"] }
  ];

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        
        <FadeIn className="text-center mb-12 pt-10">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white uppercase mb-4">Choose Your Plan</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Transparent pricing. No hidden fees. Invest in yourself today.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex bg-card border border-white/10 p-1 rounded-lg">
            {['monthly', 'quarterly', 'annual'].map(cycle => (
              <button
                key={cycle}
                onClick={() => setBillingCycle(cycle as any)}
                className={`px-6 py-2 rounded-md text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  billingCycle === cycle 
                    ? 'bg-primary text-white shadow-[0_0_15px_rgba(255,45,45,0.3)]' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {cycle} {cycle !== 'monthly' && <span className="ml-1 text-xs text-green-400">Save</span>}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Pricing Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
          {PLANS.map((plan, i) => (
            <StaggerItem key={i} className={`glass-card rounded-2xl relative flex flex-col ${plan.popular ? 'border-primary/50 shadow-[0_0_30px_rgba(255,45,45,0.15)] -translate-y-4 lg:-translate-y-6 z-10' : 'mt-4'}`}>
              
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="p-8 border-b border-white/10">
                <h3 className="text-2xl font-heading font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-6 h-10">{plan.desc}</p>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-heading font-black text-white">${getPrice(plan.basePrice)}</span>
                  <span className="text-gray-500 font-medium pb-1">/mo</span>
                </div>
                {billingCycle !== 'monthly' && (
                  <div className="text-xs font-bold text-green-400 uppercase tracking-wider">
                    Billed {billingCycle}
                  </div>
                )}
              </div>

              <div className="p-8 flex-1 flex flex-col">
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map(feat => (
                    <li key={feat} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-gray-300 text-sm leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => openModal(plan.name)}
                  className={`w-full py-4 rounded font-bold uppercase tracking-wider text-sm transition-all skew-x-[-5deg] ${
                    plan.popular 
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_rgba(255,45,45,0.4)]' 
                      : 'bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="skew-x-[5deg]">Get Started</div>
                </button>
              </div>

            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* FAQs */}
        <FadeIn className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-heading font-black text-white uppercase mb-4">Frequently Asked Questions</h2>
          </div>
          
          <Accordion.Root type="single" collapsible className="space-y-4">
            {FAQS.map((faq, i) => (
              <Accordion.Item key={i} value={`item-${i}`} className="glass-card rounded-lg border border-white/10 overflow-hidden">
                <Accordion.Header>
                  <Accordion.Trigger className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors group">
                    <span className="font-bold text-white pr-4">{faq.q}</span>
                    <Info className="w-5 h-5 text-gray-500 group-data-[state=open]:text-primary transition-colors flex-shrink-0" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="px-6 pb-6 text-gray-400 leading-relaxed text-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95">
                  {faq.a}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </FadeIn>

      </div>
    </div>
  );
}