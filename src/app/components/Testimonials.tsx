import { Quote } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      quote: "They transformed our corporate message into a cinematic masterpiece. The attention to detail and creative vision exceeded all expectations.",
      author: "Sarah Chen",
      position: "Chief Marketing Officer",
      company: "TechVision Global"
    },
    {
      quote: "Professional, creative, and incredibly efficient. Our product launch video generated 3x more engagement than any previous campaign.",
      author: "Michael Rodriguez",
      position: "VP of Brand Strategy",
      company: "Innovate Industries"
    },
    {
      quote: "Working with this team felt like having an extension of our own. They understood our brand DNA and brought it to life beautifully.",
      author: "Jennifer Walsh",
      position: "Director of Communications",
      company: "Enterprise Solutions Inc"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
            <span className="text-sm tracking-wide text-white/70">TESTIMONIALS</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Trusted by Industry Leaders
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-lg p-8 hover:border-white/20 transition-all duration-300"
            >
              <Quote className="w-10 h-10 text-white/20 mb-6" />

              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-white/10 pt-6">
                <div className="text-white mb-1">{testimonial.author}</div>
                <div className="text-sm text-gray-500">{testimonial.position}</div>
                <div className="text-sm text-gray-600">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-20 text-center">
          <p className="text-gray-500 text-sm uppercase tracking-wider mb-8">Trusted By</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40">
            {['Microsoft', 'Amazon', 'Google', 'Meta', 'Apple', 'Tesla'].map((company) => (
              <div key={company} className="text-2xl text-white/50">{company}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}