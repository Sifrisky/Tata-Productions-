import { MapPin, Users, Target } from 'lucide-react';

export function About() {
  const highlights = [
    {
      icon: MapPin,
      title: 'Dallas-Based',
      description: 'Boutique production company rooted in Texas'
    },
    {
      icon: Users,
      title: 'Senior-Level Team',
      description: 'Compact crew designed for efficiency and execution'
    },
    {
      icon: Target,
      title: 'Precision Over Volume',
      description: 'Quality, reliability, and brand alignment are our priorities'
    }
  ];

  return (
    <section id="about" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#FF3B30]/10 border border-[#FF3B30]/30 rounded-full">
            <span className="text-sm tracking-wide text-[#FF3B30]">ABOUT US</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            About Tata Productions
          </h2>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-12 mb-12">
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              Tata Productions is a boutique production company based in Dallas, Texas. We specialize in corporate video production, motion graphics for live events, and premium post-production services.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              With 18+ years of consolidated experience in the industry, we operate with a compact, senior-level team designed for efficiency, clarity, and execution. Our focus is not volume, it's precision, quality, and reliability.
            </p>
            <p className="text-xl text-gray-300 leading-relaxed">
              We work with marketing teams, event planners, and growing companies that need a production partner who understands deadlines, brand standards, and business objectives.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-6 text-center hover:border-[#FF3B30]/30 transition-all duration-300"
                >
                  <Icon className="w-10 h-10 text-[#FF3B30] mx-auto mb-4" />
                  <h3 className="text-lg text-white mb-2">{highlight.title}</h3>
                  <p className="text-sm text-gray-400">{highlight.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
