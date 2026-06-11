import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5' : 'bg-transparent'}`}>
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-400 rounded-xl flex items-center justify-center shadow-lg shadow-primary-600/25">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">EMMANUEL <span className="text-primary-600">DIGITAL</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className={`text-sm font-medium transition-colors ${location.pathname === link.path ? 'text-primary-600' : 'text-slate-600 hover:text-primary-600'}`}>
                  {link.name}
                </Link>
              ))}
            </div>
            <Link to="/contact" className="btn-primary !py-2.5 !px-5 text-sm">Get Free Audit</Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-80 pb-6' : 'max-h-0'}`}>
          <div className="flex flex-col gap-4 pt-4 border-t border-slate-200">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={`text-base font-medium ${location.pathname === link.path ? 'text-primary-600' : 'text-slate-600'}`}>
                {link.name}
              </Link>
            ))}
            <Link to="/contact" className="btn-primary text-center mt-2">Get Free Audit</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
