import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Zap, Eye, Shield, TrendingUp, ArrowRight, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

function AnimatedCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          const duration = 2000;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value, animated]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">{count}{suffix}</div>
      <p className="text-slate-400 text-sm md:text-base">{label}</p>
    </div>
  );
}

const benefits = [
  { icon: Eye, title: 'Visibility', description: 'Dominate local search results and get found by customers actively searching for your services.', color: 'bg-blue-500/10' },
  { icon: Star, title: 'Reputation', description: 'Build a stellar online reputation that converts browsers into buyers through authentic reviews.', color: 'bg-amber-500/10' },
  { icon: Zap, title: 'Automation', description: 'Save hours every week with automated review requests, responses, and profile updates.', color: 'bg-emerald-500/10' },
];

const testimonials = [
  { quote: "Emmanuel Digital transformed our Google profile. We went from page 3 to the map pack in just 3 months.", author: 'Sarah Chen', role: 'Owner, Bright Smile Dental', image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
  { quote: "The automated review system alone has saved us 5+ hours per week. Our rating went from 3.8 to 4.9 stars.", author: 'Marcus Johnson', role: 'Founder, Johnson Plumbing', image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
  { quote: "Finally, a team that understands local SEO. We now rank #1 for 15 local keywords.", author: 'Emily Rodriguez', role: 'Marketing Director, Casa Bella', image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2' },
];

export default function HomePage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-primary-50/30" />
        <div className="absolute top-1/4 -right-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <MapPin className="w-4 h-4" /> <span>Powered by Local Intelligence</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                We Put Your Business <span className="text-gradient">On the Map.</span> Literally.
              </h1>
              <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8">
                Dominate local search results, build unbeatable reviews, and turn your Google profile into a 24/7 growth engine.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">Get Your Free Audit <ArrowRight className="w-5 h-5 ml-2" /></Link>
                <Link to="/services" className="btn-secondary">See How It Works</Link>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-primary-600/30 rounded-3xl transform rotate-6" />
                <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl">
                  <div className="p-8 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-400 rounded-2xl flex items-center justify-center">
                        <MapPin className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg">Your Business</h3>
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-emerald-700 font-medium"><TrendingUp className="w-4 h-4" /> Profile Views</div>
                        <div className="text-2xl font-bold text-emerald-700">+247%</div>
                      </div>
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-blue-700 font-medium"><Shield className="w-4 h-4" /> New Reviews</div>
                        <div className="text-2xl font-bold text-blue-700">+52 this month</div>
                      </div>
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-amber-700 font-medium"><Zap className="w-4 h-4" /> Search Ranking</div>
                        <div className="text-2xl font-bold text-amber-700">#1 in Local Pack</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-slate-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <AnimatedCounter value={200} suffix="+" label="Local Businesses Served" />
            <AnimatedCounter value={470} suffix="%" label="Average Profile View Increase" />
            <AnimatedCounter value={15000} suffix="+" label="Reviews Generated" />
            <AnimatedCounter value={98} suffix="%" label="Client Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Three Pillars of Local Success</h2>
            <p className="text-lg text-slate-600">We focus on what matters most: being found, being trusted, and saving time.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((b) => (
              <div key={b.title} className="card p-8 lg:p-10">
                <div className={`w-14 h-14 ${b.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <b.icon className="w-7 h-7 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{b.title}</h3>
                <p className="text-slate-600 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/services" className="btn-outline">Explore Our Services <ArrowRight className="w-5 h-5 ml-2" /></Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by Local Leaders</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Quote className="absolute top-8 left-8 w-16 h-16 text-primary-200" />
              <div className="card p-8 md:p-12 pt-16">
                {testimonials.map((t, i) => (
                  <div key={i} className={`transition-all duration-500 ${i === activeTestimonial ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'}`}>
                    <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8">"{t.quote}"</p>
                    <div className="flex items-center gap-4">
                      <img src={t.image} alt={t.author} className="w-14 h-14 rounded-full object-cover" />
                      <div>
                        <div className="font-semibold text-slate-900">{t.author}</div>
                        <div className="text-sm text-slate-500">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)} className="p-2 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronLeft className="w-5 h-5" /></button>
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setActiveTestimonial(i)} className={`h-2 rounded-full transition-all ${i === activeTestimonial ? 'w-6 bg-primary-600' : 'w-2 bg-slate-300'}`} />
                ))}
              </div>
              <button onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)} className="p-2 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-slate-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">Ready to Dominate Your Local Market?</h2>
            <p className="text-xl text-slate-300 mb-10">Get a free audit of your Google profile and discover opportunities for growth.</p>
            <Link to="/contact" className="btn-primary !px-8 !py-4 !text-lg">Get Your Free Audit <ArrowRight className="w-6 h-6 ml-2" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
