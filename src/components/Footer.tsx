import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900">
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-2 mb-5">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-400 rounded-xl flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">EMMANUEL <span className="text-primary-400">DIGITAL</span></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Helping local businesses bridge the gap between exceptional physical service and their digital storefront.
            </p>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello.emmanueldigital@gmail.com" className="flex items-center gap-3 text-slate-400 hover:text-primary-400 text-sm transition-colors">
                <Mail className="w-4 h-4" /> hello.emmanueldigital@gmail.com
              </a>
              <a href="tel:+918291973337" className="flex items-center gap-3 text-slate-400 hover:text-primary-400 text-sm transition-colors">
                <Phone className="w-4 h-4" /> +91 8291973337
              </a>
              <a href="https://wa.me/918291973337" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-primary-400 text-sm transition-colors">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.29 9.29 0 01-4.718-1.292l-.339-.202-3.528.927.94-3.44-.221-.352a9.283 9.283 0 01-1.42-5.007c.003-5.12 4.168-9.282 9.29-9.282 2.476 0 4.805.967 6.558 2.722a9.24 9.24 0 012.713 6.56c-.003 5.12-4.168 9.283-9.29 9.283M20.48 3.48A12.843 12.843 0 0011.05 0C5.065 0 .234 4.832.231 10.816c0 1.918.5 3.79 1.45 5.453L.148 22l5.85-1.536a12.825 12.825 0 006.143 1.564h.005c6.98 0 12.659-5.677 12.662-12.66A12.614 12.614 0 0020.48 3.48"/></svg>
                WhatsApp Us
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5">Company</h3>
            <ul className="space-y-3">
              {['About', 'Services', 'Contact'].map((name) => (
                <li key={name}>
                  <Link to={`/${name.toLowerCase()}`} className="text-slate-400 hover:text-primary-400 text-sm transition-colors">{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5">Services</h3>
            <ul className="space-y-3">
              {['Google Profile Optimization', 'Review Management', 'Local SEO'].map((name) => (
                <li key={name}>
                  <Link to="/services" className="text-slate-400 hover:text-primary-400 text-sm transition-colors">{name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5">Newsletter</h3>
            <p className="text-slate-400 text-sm mb-4">Get local SEO tips delivered weekly.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="w-full px-4 py-3 text-white bg-slate-800 border border-slate-700 rounded-xl text-sm outline-none focus:border-primary-500 placeholder:text-slate-500" />
              <button type="submit" className="btn-primary !py-3 text-sm">Subscribe</button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container-custom py-6 text-center">
          <p className="text-slate-500 text-sm">{year} Emmanuel Digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
