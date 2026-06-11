import { Link } from 'react-router-dom';
import { Heart, Target, Users, Award, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { icon: Heart, title: 'Customer-First', description: 'Every decision starts with: "How does this help local businesses succeed?"' },
    { icon: Target, title: 'Results-Driven', description: 'We measure success by growth, not vanity metrics.' },
    { icon: Lightbulb, title: 'Innovation', description: 'Constantly testing and adopting the latest strategies.' },
    { icon: Users, title: 'Partnership', description: 'We\'re an extension of your team, invested in your success.' },
  ];

  const differentiators = [
    'Deep expertise in local search algorithms',
    'Proprietary tools refined over hundreds of campaigns',
    'Transparent reporting with clear insights',
    'Dedicated account manager for every client',
    'No long-term contracts – we earn your business monthly',
  ];

  return (
    <main className="pt-20">
      <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6"><Award className="w-4 h-4" /> Our Story</div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Bridging the Gap Between <span className="text-gradient">Physical Excellence</span> and Digital Presence
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-6">
                We've seen too many exceptional local businesses struggle online. Restaurants with empty tables, plumbers with silent phones, dentists who can't be found online.
              </p>
              <p className="text-lg text-slate-600">
                We exist to change that. Emmanuel Digital was founded on the belief that businesses that excel in person deserve to excel online too.
              </p>
            </div>
            <div className="relative">
              <img src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Team" className="w-full aspect-square object-cover rounded-3xl shadow-xl" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center text-white font-bold">200+</div>
                    <div>
                      <div className="text-sm text-slate-500">Local businesses transformed</div>
                      <div className="font-semibold text-slate-900">Since 2020</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-4 py-2 rounded-full mb-6"><Target className="w-4 h-4" /> Our Mission</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
              To ensure every exceptional local business can be found, trusted, and chosen by the customers who need them most.
            </h2>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Drives Us</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6 lg:p-8 card">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <v.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <img src="https://images.pexels.com/photos/3184404/pexels-photo-3184404.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Strategy" className="w-full aspect-4/3 object-cover rounded-3xl shadow-xl" />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Agencies Choose Us</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                We're not just another SEO agency. We're specialists who have dedicated years to mastering local search.
              </p>
              <div className="space-y-4">
                {differentiators.map((d) => (
                  <div key={d} className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100">
                    <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-700">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Transform Your Local Presence?</h2>
            <p className="text-xl text-slate-300 mb-10">Let's discuss how we can help your business achieve local search dominance.</p>
            <Link to="/contact" className="btn-primary !px-8 !py-4">Schedule Free Consultation <ArrowRight className="w-5 h-5 ml-2" /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
