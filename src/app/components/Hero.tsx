import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1705107958681-db6d591b57cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNvcnBvcmF0ZSUyMGNpbmVtYXRpYyUyMGNhbWVyYXxlbnwxfHx8fDE3NzQxMzE2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Cinematic camera setup"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-[#FF3B30]/10 backdrop-blur-sm border border-[#FF3B30]/30 rounded-full">
          <span className="text-sm tracking-wide text-[#FF3B30]">PREMIUM AUDIOVISUAL PRODUCTION</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-8 text-white tracking-tight">
          Your Vision,<br />
          <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Cinematically Realized
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Elevate your brand with world-class video production.
          We transform corporate narratives into cinematic experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="px-8 py-4 bg-[#FF3B30] text-white hover:bg-[#E63428] transition-all duration-300 rounded-lg shadow-lg shadow-[#FF3B30]/30 hover:shadow-[#FF3B30]/50 min-w-[200px]">
            Start Your Project
          </button>
          <button className="px-8 py-4 bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-[#FF3B30]/50 transition-all duration-300 rounded-lg min-w-[200px] flex items-center justify-center gap-2">
            <Play className="w-5 h-5" />
            View Showreel
          </button>
        </div>

      {/* Stats */}
       {/* <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {[
            { value: '500+', label: 'Projects Delivered'},
            { value: '250+', label: 'Corporate Clients'},
            { value: '18+', label: 'Years Experience' },
            { value: '98%', label: 'Client Retention' }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl text-white mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div> */}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white/50 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
