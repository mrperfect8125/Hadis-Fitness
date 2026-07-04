import React, { useState } from 'react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/ui/FadeIn';
import { Search, Clock, ArrowRight } from 'lucide-react';

const CATEGORIES = ["All", "Fitness", "Nutrition", "Muscle Building", "Weight Loss", "Motivation", "Supplements"];

const POSTS = [
  { id: 1, title: "5 Compound Lifts Every Beginner Must Master", cat: "Fitness", read: "5 min", date: "Oct 12, 2024", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600", summary: "Start your journey right. Learn why the bench press, squat, deadlift, overhead press, and barbell row are non-negotiable." },
  { id: 2, title: "The Truth About Protein Timing", cat: "Nutrition", read: "4 min", date: "Oct 08, 2024", img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600", summary: "Does the anabolic window actually exist? We dive into the science of when you should consume protein for maximum gains." },
  { id: 3, title: "Building Mass: The Ultimate 12-Week Blueprint", cat: "Muscle Building", read: "8 min", date: "Oct 02, 2024", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600", summary: "A step-by-step guide to periodization, progressive overload, and diet strategies specifically tailored for hypertrophy." },
  { id: 4, title: "How to Break a Weight Loss Plateau", cat: "Weight Loss", read: "6 min", date: "Sep 28, 2024", img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600", summary: "Stuck at the same weight for weeks? Try these 4 proven metabolic adjustments to reignite fat loss." },
  { id: 5, title: "Morning Motivation Rituals of Elite Athletes", cat: "Motivation", read: "3 min", date: "Sep 22, 2024", img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=600", summary: "Success leaves clues. We interviewed 10 pro athletes about how they start their day and set their mindset." },
  { id: 6, title: "Creatine: The Science Behind the Supplement", cat: "Supplements", read: "7 min", date: "Sep 15, 2024", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600", summary: "The most researched sports supplement in history. Here is exactly how much to take, when to take it, and why." },
  { id: 7, title: "HIIT vs Steady-State Cardio: Which Burns More Fat?", cat: "Fitness", read: "5 min", date: "Sep 10, 2024", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600", summary: "Comparing the calorie burn, metabolic adaptations, and recovery demands of both popular cardio methods." },
  { id: 8, title: "Meal Prepping for Muscle: A Complete Guide", cat: "Nutrition", read: "9 min", date: "Sep 05, 2024", img: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?w=600", summary: "Spend 2 hours on Sunday to guarantee you hit your macros all week. Recipes, containers, and grocery lists included." },
  { id: 9, title: "The Mindset Shift That Changes Everything", cat: "Motivation", read: "4 min", date: "Aug 29, 2024", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600", summary: "Stop working out to look good. Start training to see what you are capable of. The psychological shift of champions." }
];

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredPosts = POSTS.filter(p => {
    const matchCat = filter === "All" || p.cat === filter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        
        <FadeIn className="text-center mb-16 pt-10">
          <h1 className="text-5xl md:text-6xl font-heading font-black text-white uppercase mb-4">Fitness Insights</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
            Expert knowledge from our trainers. Read up on training philosophies, nutritional science, and the mindset required for greatness.
          </p>

          <div className="max-w-md mx-auto relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search articles..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-card border border-white/10 rounded-full pl-12 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                  filter === cat 
                    ? 'bg-white text-black' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Blog Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map(post => (
            <StaggerItem key={post.id} className="glass-card rounded-2xl overflow-hidden group flex flex-col">
              <div className="h-56 relative overflow-hidden">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-primary text-white rounded">
                    {post.cat}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-gray-400 font-bold uppercase tracking-wider mb-3">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {post.read}
                  </div>
                </div>
                <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 flex-1 line-clamp-3">
                  {post.summary}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-white font-bold uppercase tracking-wider text-sm group-hover:text-primary transition-colors mt-auto">
                  Read More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {filteredPosts.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No articles found matching your criteria.
          </div>
        )}

      </div>
    </div>
  );
}