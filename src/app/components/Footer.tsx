import { Instagram, Linkedin, Youtube, Vimeo, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="text-2xl text-white tracking-tight mb-4 block">
              TATA<span className="text-white/50">Productions</span>
            </span>
            <p className="text-gray-500 text-sm leading-relaxed">
              Transforming corporate narratives into cinematic experiences.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white mb-4 uppercase tracking-wide text-sm">Services</h4>
            <ul className="space-y-3">
              {['Corporate Video Production', 'Event Motion Graphics & LED Content', 'Post-Production & Editing', 'Motion Graphics & Animation'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-[#FF3B30] transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white mb-4 uppercase tracking-wide text-sm">Company</h4>
            <ul className="space-y-3">
              {['About Us', 'Portfolio', 'Process', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-[#FF3B30] transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4 uppercase tracking-wide text-sm">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>
                <a href="mailto:hi@tataproductions.com" className="hover:text-[#FF3B30] transition-colors">
                  hi@tataproductions.com
                </a>
              </li>
              <li>
                <a href="tel:+12125551234" className="hover:text-[#FF3B30] transition-colors">
                  +1 (945) 446-0881
                </a>
              </li>
              <li className="pt-4">
                <div className="flex gap-4">
                  {[
                    { Icon: Instagram, href: '#' },
                    { Icon: Linkedin, href: '#' },
                    { Icon: Youtube, href: '#' },
                    { Icon: Mail, href: '#' }
                    //{ Icon: Vimeo, href: '#' }//
                  ].map(({ Icon, href }, index) => (
                    <a
                      key={index}
                      href={href}
                      className="text-gray-500 hover:text-[#FF3B30] transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-600">
          <p>&copy; 2026 Tata Productions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#FF3B30] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FF3B30] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
