import { useState } from 'react';
import { Send, CheckCircle, User, Building2, Globe, Mail, HelpCircle, MessageSquare, MapPin, Phone, Loader2, AlertCircle } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl || '', supabaseAnonKey || '');

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', businessName: '', website: '', email: '', challenge: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const challenges = [
    { value: '', label: 'Select your biggest challenge' },
    { value: 'visibility', label: 'Not showing up in local search results' },
    { value: 'reviews', label: 'Not getting enough reviews' },
    { value: 'negative-reviews', label: 'Negative reviews affecting my business' },
    { value: 'competition', label: 'Competitors outranking me' },
    { value: 'unoptimized', label: 'Google profile needs optimization' },
    { value: 'other', label: 'Not sure / Other' },
  ];

  const validateField = (name: string, value: string): string | undefined => {
    switch (name) {
      case 'name': if (!value.trim()) return 'Name is required'; if (value.length < 2) return 'Name must be at least 2 characters'; break;
      case 'businessName': if (!value.trim()) return 'Business name is required'; break;
      case 'website': if (!value.trim()) return 'Website or Google Maps link is required'; if (!value.includes('.') || value.length < 5) return 'Please enter a valid URL'; break;
      case 'email': if (!value.trim()) return 'Email is required'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email'; break;
      case 'challenge': if (!value) return 'Please select your biggest challenge'; break;
    }
    return undefined;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) || '' }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) || '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key as keyof typeof formData]);
      if (err) newErrors[key] = err;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const { error: dbError } = await supabase.from('audit_requests').insert({
        name: formData.name.trim(),
        business_name: formData.businessName.trim(),
        website: formData.website.trim(),
        email: formData.email.trim(),
        challenge: formData.challenge,
      });

      if (dbError) {
        console.error('Database error:', dbError);
        setSubmitError('Failed to submit request. Please try again.');
        setIsSubmitting(false);
        return;
      }

      // Send email notification via edge function
      try {
        const functionUrl = `${supabaseUrl}/functions/v1/send-audit-email`;
        await fetch(functionUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${supabaseAnonKey}`,
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            businessName: formData.businessName.trim(),
            website: formData.website.trim(),
            email: formData.email.trim(),
            challenge: formData.challenge,
          }),
        });
      } catch (emailErr) {
        // Email failure shouldn't block the user's success state
        console.error('Email notification failed:', emailErr);
      }

      setIsSuccess(true);
    } catch (err) {
      console.error('Submit error:', err);
      setSubmitError('An unexpected error occurred. Please try again.');
    }
    setIsSubmitting(false);
  };

  const getFieldClasses = (name: string): string => {
    const base = 'input-field';
    if (touched[name] && errors[name]) return `${base} input-error`;
    if (touched[name] && !errors[name] && formData[name as keyof typeof formData]) return `${base} input-success`;
    return base;
  };

  if (isSuccess) {
    return (
      <main className="pt-20">
        <section className="min-h-[80vh] flex items-center justify-center section-padding bg-gradient-to-b from-white to-primary-50">
          <div className="container-custom">
            <div className="max-w-lg mx-auto text-center card p-10 lg:p-14">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Request Received!</h2>
              <p className="text-lg text-slate-600 mb-8">Thank you for your interest. We'll contact you within 24 hours.</p>
              <button onClick={() => { setIsSuccess(false); setFormData({ name: '', businessName: '', website: '', email: '', challenge: '' }); setTouched({}); setErrors({}); setSubmitError(null); }} className="btn-secondary">Submit Another Request</button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-20">
      <section className="section-padding bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-sm font-medium px-4 py-2 rounded-full mb-6"><MessageSquare className="w-4 h-4" /> Free Local Audit</div>
              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Get Your Free <span className="text-gradient">Local Presence</span> Audit
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Tell us about your business and we'll provide a comprehensive analysis of your local visibility and reputation management opportunities.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center"><MapPin className="w-6 h-6 text-primary-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Tirunelveli, Tamilnadu</h3>
                    <p className="text-slate-600 text-sm">Serving local businesses nationwide</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center"><Mail className="w-6 h-6 text-primary-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">hello.emmanueldigital@gmail.com</h3>
                    <p className="text-slate-600 text-sm">We respond within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center"><Phone className="w-6 h-6 text-primary-600" /></div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">+91 8291973337</h3>
                    <p className="text-slate-600 text-sm">Mon-Sat, 9am-7pm IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.29 9.29 0 01-4.718-1.292l-.339-.202-3.528.927.94-3.44-.221-.352a9.283 9.283 0 01-1.42-5.007c.003-5.12 4.168-9.282 9.29-9.282 2.476 0 4.805.967 6.558 2.722a9.24 9.24 0 012.713 6.56c-.003 5.12-4.168 9.283-9.29 9.283M20.48 3.48A12.843 12.843 0 0011.05 0C5.065 0 .234 4.832.231 10.816c0 1.918.5 3.79 1.45 5.453L.148 22l5.85-1.536a12.825 12.825 0 006.143 1.564h.005c6.98 0 12.659-5.677 12.662-12.66A12.614 12.614 0 0020.48 3.48"/></svg>
                  </div>
                  <div>
                    <a href="https://wa.me/918291973337" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 hover:text-green-600 transition-colors mb-1 block">WhatsApp Us</a>
                    <p className="text-slate-600 text-sm">Instant messaging support</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="card p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Your Free Audit</h2>
                <p className="text-slate-600 mb-8">Fill out the form below and we'll be in touch within 24 hours.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="label flex items-center gap-2"><User className="w-4 h-4 text-slate-400" /> Your Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} onBlur={handleBlur} placeholder="John Smith" className={getFieldClasses('name')} />
                    {touched.name && errors.name && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="businessName" className="label flex items-center gap-2"><Building2 className="w-4 h-4 text-slate-400" /> Business Name</label>
                    <input type="text" id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} onBlur={handleBlur} placeholder="Your Business LLC" className={getFieldClasses('businessName')} />
                    {touched.businessName && errors.businessName && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.businessName}</p>}
                  </div>

                  <div>
                    <label htmlFor="website" className="label flex items-center gap-2"><Globe className="w-4 h-4 text-slate-400" /> Website or Google Maps Link</label>
                    <input type="text" id="website" name="website" value={formData.website} onChange={handleChange} onBlur={handleBlur} placeholder="https://yoursite.com" className={getFieldClasses('website')} />
                    {touched.website && errors.website && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.website}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="label flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400" /> Email Address</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} placeholder="john@yourbusiness.com" className={getFieldClasses('email')} />
                    {touched.email && errors.email && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="challenge" className="label flex items-center gap-2"><HelpCircle className="w-4 h-4 text-slate-400" /> What is your biggest local search challenge?</label>
                    <select id="challenge" name="challenge" value={formData.challenge} onChange={handleChange} onBlur={handleBlur} className={getFieldClasses('challenge')}>
                      {challenges.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                    {touched.challenge && errors.challenge && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-4 h-4" />{errors.challenge}</p>}
                  </div>

                  <button type="submit" disabled={isSubmitting} className="btn-primary w-full !py-4 text-lg disabled:opacity-70 disabled:cursor-not-allowed">
                    {isSubmitting ? <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Submitting...</> : <>Submit Request <Send className="w-5 h-5 ml-2" /></>}
                  </button>

                  {submitError && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-700">{submitError}</p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">What to Expect</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {['Initial Review', 'Discovery Call', 'Custom Strategy'].map((step, i) => (
              <div key={step} className="text-center p-6 card">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mx-auto mb-4 text-white text-lg font-bold">{i + 1}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{step}</h3>
                <p className="text-slate-600 text-sm">{['We analyze your profile within 24 hours.', 'A 30-minute call to discuss findings.', 'Receive a tailored roadmap for growth.'][i]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
