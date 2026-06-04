import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CTA() {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1697911652537-b9fa185e6eab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNvcnBvcmF0ZSUyMGNpbmVtYXRpYyUyMGNhbWVyYXxlbnwxfHx8fDE3NzQxMzE2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Production"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-6xl text-white mb-6 leading-tight">
            Ready to Elevate Your Brand Story?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Let's create something extraordinary together. From concept to final delivery,
            we bring cinematic excellence to every project.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-4 bg-[#FF3B30] text-white hover:bg-[#E63428] transition-all duration-300 rounded-lg shadow-lg shadow-[#FF3B30]/30 hover:shadow-[#FF3B30]/50 flex items-center justify-center gap-2 group">
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-[#FF3B30]/50 transition-all duration-300 rounded-lg">
              Book a call
            </button>
          </div>

          {/* Contact Info */}
          <div className="mt-12 flex flex-col sm:flex-row gap-8 text-sm text-gray-400">
            <div>
              <div className="text-white mb-1">Email</div>
              <a href="mailto:hello@avproduction.com" className="hover:text-white transition-colors">
                hi@tataproductions.com
              </a>
            </div>
            <div>
              <div className="text-white mb-1">Phone</div>
              <a href="tel:+12125551234" className="hover:text-white transition-colors">
                +1 (945) 446-0881
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
