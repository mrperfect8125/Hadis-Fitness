import React, { useState } from 'react';
import { FadeIn } from '@/components/ui/FadeIn';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useToast } from '@/hooks/use-toast';

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Valid email is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        toast({
          title: "Message Sent!",
          description: "Our team will get back to you within 24 hours.",
          className: "bg-card border-primary text-white",
        });
        setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
      }, 1500);
    }
  };

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        
        <FadeIn className="text-center mb-16 pt-10">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white uppercase mb-4">Contact Us</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Questions? Ready to drop in? Reach out to our team. We're here to help you start your journey.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          
          {/* Left Column: Info */}
          <FadeIn direction="right">
            <div className="glass-card p-8 md:p-12 rounded-2xl h-full">
              <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider mb-8">Get In Touch</h3>
              
              <div className="space-y-6 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Location</h4>
                    <p className="text-gray-400 leading-relaxed">142 Iron Street<br/>Downtown District, NY 10001</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Phone</h4>
                    <p className="text-gray-400">+1 (555) 847-2900</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Email</h4>
                    <p className="text-gray-400">info@hadisgym.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-1">Hours</h4>
                    <p className="text-gray-400">Mon-Fri: 5am - 11pm<br/>Sat-Sun: 6am - 10pm</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/10">
                <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                    <Youtube className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#25D366] hover:text-white transition-colors">
                    <FaWhatsapp className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-10 rounded-xl overflow-hidden h-48 border border-white/10 bg-white/5 relative group">
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-2">
                  <MapPin className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">View on Map</span>
                </div>
              </div>

            </div>
          </FadeIn>

          {/* Right Column: Form */}
          <FadeIn direction="left">
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12 rounded-2xl">
              <h3 className="text-2xl font-heading font-bold text-white uppercase tracking-wider mb-8">Send a Message</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className={`w-full bg-background border rounded-md px-4 py-3 text-white focus:outline-none transition-colors ${errors.name ? 'border-red-500' : 'border-white/10 focus:border-primary'}`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Email *</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className={`w-full bg-background border rounded-md px-4 py-3 text-white focus:outline-none transition-colors ${errors.email ? 'border-red-500' : 'border-white/10 focus:border-primary'}`}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Phone</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Subject</label>
                  <select 
                    value={formData.subject}
                    onChange={e => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-background border border-white/10 rounded-md px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option>General Inquiry</option>
                    <option>Membership</option>
                    <option>Personal Training</option>
                    <option>Nutrition</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">Message *</label>
                  <textarea 
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    className={`w-full bg-background border rounded-md px-4 py-3 text-white focus:outline-none transition-colors resize-none ${errors.message ? 'border-red-500' : 'border-white/10 focus:border-primary'}`}
                    placeholder="How can we help you?"
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-4 bg-primary text-white font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(255,45,45,0.2)] hover:shadow-[0_0_30px_rgba(255,45,45,0.5)] skew-x-[-2deg] disabled:opacity-70"
                >
                  <div className="skew-x-[2deg]">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </div>
                </button>
              </div>

            </form>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}