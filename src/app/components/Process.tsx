import { Lightbulb, Palette, Video, Sparkles, Rocket } from 'lucide-react';

export function Process() {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      icon: Lightbulb,
      description: 'We begin by understanding your goals, audience, and brand identity to craft a tailored creative strategy.'
    },
    {
      number: '02',
      title: 'Creative Development',
      icon: Palette,
      description: 'Our team develops concepts, scripts, storyboards, and visual direction aligned with your vision.'
    },
    {
      number: '03',
      title: 'Production',
      icon: Video,
      description: 'We execute the shoot with precision—managing crew, equipment, locations, and talent seamlessly.'
    },
    {
      number: '04',
      title: 'Post-Production',
      icon: Sparkles,
      description: 'Expert editing, color grading, sound design, motion graphics, and VFX bring your story to life.'
    },
    {
      number: '05',
      title: 'Delivery & Optimization',
      icon: Rocket,
      description: 'Final deliverables are optimized for all platforms and delivered on time, every time.'
    }
  ];

  return (
    <section id="process" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#FF3B30]/10 border border-[#FF3B30]/30 rounded-full">
            <span className="text-sm tracking-wide text-[#FF3B30]">OUR PROCESS</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            How We Work
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We follow a structured, deadline-driven workflow designed to ensure clarity, efficiency, and premium results.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-8 hover:border-[#FF3B30]/30 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-6xl text-white/10 group-hover:text-[#FF3B30]/20 transition-colors duration-300">
                    {step.number}
                  </span>
                  <Icon className="w-10 h-10 text-[#FF3B30] mt-2" />
                </div>

                <h3 className="text-2xl text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}

          {/* Closing Card */}
          <div className="md:col-span-2 lg:col-span-3 bg-gradient-to-r from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-12 text-center">
            <h3 className="text-3xl text-white mb-4">Built for Efficiency, Driven by Deadlines</h3>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Every project follows this proven framework, ensuring you get exceptional results without surprises—on time, on budget, on brand.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
