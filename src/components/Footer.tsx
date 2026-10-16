import { Brain, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-white text-base">
                  Curium
                </span>
                <span className="text-teal-300 text-[10px] font-medium tracking-widest uppercase">
                  Solutions
                </span>
              </div>
            </div>
            <p className="text-sm text-navy-300 leading-relaxed max-w-xs">
              Premium management consultancy helping organisations navigate
              transformation with a people-first approach — building ownership,
              confidence, and capability that lasts beyond go-live.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">
              Assessment Tools
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'ERP Premortem', href: '#premortem' },
                { label: '3-Hats Diagnostic', href: '#three-hats' },
                { label: 'Team CODE Audit', href: '#code-audit' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-navy-300 hover:text-teal-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'About Us', href: 'https://curiumsolutions.com/' },
                { label: 'Our Services', href: 'https://curiumsolutions.com/' },
                { label: 'Case Studies', href: 'https://curiumsolutions.com/' },
                { label: 'Contact', href: '#cta' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="text-sm text-navy-300 hover:text-teal-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="https://curiumsolutions.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-navy-800 hover:bg-navy-700 border border-navy-700 flex items-center justify-center text-navy-200 hover:text-teal-300 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-400">
            © {new Date().getFullYear()} Curium Solutions. All rights reserved.
          </p>
          <p className="text-xs text-navy-500">
            Interactive assessment platform — built to demonstrate the Curium approach.
          </p>
        </div>
      </div>
    </footer>
  );
}
