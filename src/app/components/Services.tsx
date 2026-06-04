import { Check, Camera, Film, Package } from 'lucide-react';

export function Services() {
  const pricingTiers = [
    {
      name: '1 Camera Setup',
      icon: Camera,
      description: 'Perfect for interviews, testimonials, and straightforward corporate content',
      price: '$1,500',
      period: 'per day',
      features: [
        '1 Professional Camera Operator',
        '4K Cinema Camera',
        'Professional Audio Recording',
        'Basic Lighting Setup',
        '4 Hours of Filming',
        'Color Grading Included',
        'Next-Day Rough Cut'
      ]
    },
    {
      name: '2 Camera Setup',
      icon: Film,
      description: 'Dynamic multi-angle coverage for events, presentations, and premium content',
      price: '$3,800',
      period: 'per day',
      popular: true,
      features: [
        '2 Professional Camera Operators',
        'Dual 4K Cinema Cameras',
        'Professional Audio System',
        'Advanced Lighting Package',
        '8 Hours of Filming',
        'Cinematic Color Grading',
        'Multi-Cam Editing',
        'Same-Day Highlights Available'
      ]
    },
    {
      name: 'Full Production Package',
      icon: Package,
      description: 'Complete end-to-end production with creative direction and post-production',
      price: 'Custom',
      period: 'pricing',
      features: [
        'Pre-Production Planning',
        'Creative Direction & Scriptwriting',
        'Multi-Camera Crew',
        'Cinema-Grade Equipment',
        'Professional Lighting & Audio',
        'Drone Footage (if applicable)',
        'Full Post-Production Suite',
        'Motion Graphics & VFX',
        'Revisions Included',
        'Delivery in All Formats'
      ]
    }
  ];

  return (
    <section id="services" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#FF3B30]/10 border border-[#FF3B30]/30 rounded-full">
            <span className="text-sm tracking-wide text-[#FF3B30]">OUR SERVICES</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Production Solutions That Scale
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From single-camera shoots to full-scale productions, we deliver cinematic quality at every level.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingTiers.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.name}
                className={`relative bg-gradient-to-b from-white/5 to-white/[0.02] border ${
                  tier.popular ? 'border-[#FF3B30]/50' : 'border-white/10'
                } rounded-lg p-8 hover:border-[#FF3B30]/30 transition-all duration-300`}
              >
                {tier.popular && (
                  <div className="absolute top-0 right-8 transform -translate-y-1/2">
                    <span className="bg-[#FF3B30] text-white px-4 py-1 text-sm uppercase tracking-wider rounded-lg shadow-lg shadow-[#FF3B30]/30">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <Icon className="w-12 h-12 text-white/80 mb-4" />
                  <h3 className="text-2xl text-white mb-2">{tier.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{tier.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl text-white">{tier.price}</span>
                    <span className="text-gray-500">{tier.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white/70 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 rounded-lg transition-all duration-300 ${
                  tier.popular
                    ? 'bg-[#FF3B30] text-white hover:bg-[#E63428] shadow-lg shadow-[#FF3B30]/30 hover:shadow-[#FF3B30]/50'
                    : 'bg-white/10 text-white border border-white/20 hover:bg-white/20 hover:border-[#FF3B30]/50'
                }`}>
                  Get Started
                </button>
              </div>
            );
          })}
        </div>

        {/* Additional Services */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4">Need something custom?</p>
          <button className="px-8 py-3 bg-transparent text-white border border-white/30 hover:bg-white/10 hover:border-[#FF3B30]/50 transition-all duration-300 rounded-lg">
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
}
