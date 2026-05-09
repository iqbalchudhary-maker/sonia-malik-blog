import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 mt-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-black tracking-tighter uppercase italic text-indigo-400">
              Sonia Malik<span className="text-white">.</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              SEO Expert & Digital Growth Strategist. Dominate search results with surgical SEO audits and AI-driven content strategies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-6">Navigation</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><Link href="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-indigo-400 transition-colors">About Strategy</Link></li>
              <li><Link href="/contact" className="hover:text-indigo-400 transition-colors">Work with Me</Link></li>
              <li><Link href="/login" className="hover:text-slate-200 transition-colors opacity-50">Staff Login</Link></li>
            </ul>
          </div>

          {/* Services/Focus */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-200 mb-6">Expertise</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Surgical SEO Audits
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Semantic Authority
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                AI Reasoning Engines
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs text-slate-500 font-medium">
            © {new Date().getFullYear()} Sonia Malik Blog. Powering Global Strategy.
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-all text-sm">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-white transition-all text-sm">Twitter</a>
            <a href="#" className="text-slate-400 hover:text-white transition-all text-sm">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}