import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, TrendingUp, CheckCircle, ChevronDown, ArrowRight, Sparkles, Image, PenTool, Clock, MessageSquare, Shield, Target, BarChart3, Search, Globe } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  features: { icon: React.ElementType; title: string; description: string }[];
  deliverables: string[];
}

function ServiceCard({ id, icon: Icon, title, description, color, features, deliverables }: ServiceCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div id={id} className={`card overflow-hidden transition-all duration-500 ${expanded ? 'lg:col-span-3 ring-2 ring-primary-500/50' : ''}`}>
      <div className="p-8 lg:p-10 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start justify-between mb-6">
          <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
          <button className={`p-2 rounded-full border border-slate-200 text-slate-400 transition-all ${expanded ? 'rotate-180 bg-primary-50 border-primary-200 text-primary-600' : ''}`}>
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed text-lg">{description}</p>
        {!expanded && <div className="mt-6 text-primary-600 font-medium">Click to explore</div>}
      </div>

      <div className={`transition-all duration-500 overflow-hidden ${expanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-8 lg:px-10 pb-8 lg:pb-10 border-t border-slate-100 pt-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary-600" /> What's Included</h4>
              <div className="space-y-5">
                {features.map((f, i) => (
                  <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-xl">
                    <f.icon className="w-5 h-5 text-primary-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-slate-900">{f.title}</div>
                      <div className="text-sm text-slate-600 mt-1">{f.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-emerald-600" /> Deliverables</h4>
              <div className="space-y-3">
                {deliverables.map((d, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700">{d}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-6 bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-2xl">
                <div className="flex items-center gap-2 text-primary-700 font-semibold mb-2"><Clock className="w-5 h-5" /> Typical Timeline</div>
                <p className="text-sm text-primary-600">Initial setup in 1-2 weeks, ongoing optimization monthly.</p>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-slate-200">
            <Link to="/contact" className="btn-primary w-full sm:w-auto">Get Started <ArrowRight className="w-5 h-5 ml-2" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  const services: ServiceCardProps[] = [
    {
      id: 'google-profile',
      icon: MapPin,
      title: 'Google Profile Optimization',
      description: 'Turn your Google Business Profile into a powerful customer magnet with complete setup, audit, and photo curation.',
      color: 'bg-gradient-to-br from-blue-500 to-blue-600',
      features: [
        { icon: Globe, title: 'Profile Setup & Verification', description: 'Complete claim, verification, and optimization.' },
        { icon: Search, title: 'Comprehensive Audit', description: 'Deep analysis with actionable recommendations.' },
        { icon: Image, title: 'Photo Curation', description: 'Professional photo strategy for maximum engagement.' },
        { icon: PenTool, title: 'Business Description', description: 'SEO-optimized description and posts.' },
      ],
      deliverables: ['Fully optimized Google Business Profile', 'Complete profile audit report', 'Photo gallery optimization', 'SEO-optimized business description', 'Monthly performance reports'],
    },
    {
      id: 'review-management',
      icon: Star,
      title: 'Review & Reputation Management',
      description: 'Build an unstoppable reputation with automated review generation and professional response handling.',
      color: 'bg-gradient-to-br from-amber-500 to-orange-500',
      features: [
        { icon: MessageSquare, title: 'Automated Review Requests', description: 'Smart, timed requests that maximize response rates.' },
        { icon: PenTool, title: 'Response Management', description: 'Professional responses to all reviews.' },
        { icon: Shield, title: 'Dispute Assistance', description: 'Help removing unfair reviews.' },
        { icon: Target, title: 'Review Monitoring', description: 'Real-time alerts for new reviews.' },
      ],
      deliverables: ['Custom review request system', 'QR codes for mobile reviews', 'Professional responses to all reviews', 'Multi-platform monitoring', 'Review performance analytics'],
    },
    {
      id: 'local-seo',
      icon: TrendingUp,
      title: 'Local SEO & Map Pack Ranking',
      description: 'Dominate local search results with strategic optimization that puts you in the coveted map pack.',
      color: 'bg-gradient-to-br from-emerald-500 to-green-600',
      features: [
        { icon: Search, title: 'Keyword Research', description: 'High-value local keywords your customers search.' },
        { icon: MapPin, title: 'Local Citations', description: 'Consistent NAP across 50+ directories.' },
        { icon: BarChart3, title: 'Competitor Analysis', description: 'Deep dive into competitor strategies.' },
        { icon: Target, title: 'Map Pack Strategy', description: 'Targeted tactics to reach top 3 results.' },
      ],
      deliverables: ['Local keyword target list', 'On-page SEO optimization', 'Citation building (50+ directories)', 'Competitor benchmark report', 'Monthly ranking reports'],
    },
  ];

  return (
    <main className="pt-20">
      <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6"><Sparkles className="w-4 h-4" /> Comprehensive Solutions</div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Services That Drive <span className="text-gradient">Local Growth</span></h1>
            <p className="text-lg text-slate-600">Everything you need to transform your local online presence. Click each service to explore.</p>
          </div>
        </div>
      </section>

      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((s) => <ServiceCard key={s.id} {...s} />)}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How We Work</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {['Discovery', 'Strategy', 'Execution', 'Growth'].map((step, i) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">{i + 1}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{step}</h3>
                <p className="text-slate-400 text-sm">{['Analyze your presence', 'Custom roadmap', 'Hands-on optimization', 'Measurable results'][i]}.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-white to-primary-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-slate-600 mb-8">Schedule a free consultation and we'll show you exactly how we can help.</p>
            <Link to="/contact" className="btn-primary">Schedule Free Audit <ArrowRight className="w-5 h-5 ml-2" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
