import { ImageWithFallback } from './figma/ImageWithFallback';
import { Play } from 'lucide-react';

export function Portfolio() {
  const projects = [
    {
      title: 'Tech Startup Launch',
      category: 'Corporate Film',
      image: 'https://images.unsplash.com/photo-1705107958696-a7f73c749ab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNvcnBvcmF0ZSUyMGNpbmVtYXRpYyUyMGNhbWVyYXxlbnwxfHx8fDE3NzQxMzE2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Fortune 500'
    },
    {
      title: 'Executive Leadership Series',
      category: 'Interview Series',
      image: 'https://images.unsplash.com/photo-1628571201562-cf216865f739?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW8lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MTMxNjU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Enterprise'
    },
    {
      title: 'Annual Conference Highlight',
      category: 'Event Coverage',
      image: 'https://images.unsplash.com/photo-1764068866740-506ba4cf64e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW8lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MTMxNjU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Global Brand'
    },
    {
      title: 'Product Innovation Story',
      category: 'Brand Film',
      image: 'https://images.unsplash.com/photo-1704580116048-cff8a7f72d47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNvcnBvcmF0ZSUyMGNpbmVtYXRpYyUyMGNhbWVyYXxlbnwxfHx8fDE3NzQxMzE2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'SMB'
    },
    {
      title: 'Recruitment Campaign',
      category: 'Employer Branding',
      image: 'https://images.unsplash.com/photo-1762028894947-427157955fea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx2aWRlbyUyMHByb2R1Y3Rpb24lMjBzdHVkaW8lMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0MTMxNjU0fDA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Tech Company'
    },
    {
      title: 'Industry Thought Leadership',
      category: 'Documentary',
      image: 'https://images.unsplash.com/photo-1641671668696-f5061907290f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxmaWxtJTIwcHJvZHVjdGlvbiUyMGNvcnBvcmF0ZSUyMGNpbmVtYXRpYyUyMGNhbWVyYXxlbnwxfHx8fDE3NzQxMzE2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      client: 'Consultancy'
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-b from-black to-zinc-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4 px-4 py-2 bg-[#FF3B30]/10 border border-[#FF3B30]/30 rounded-full">
            <span className="text-sm tracking-wide text-[#FF3B30]">PORTFOLIO</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Stories That Resonate
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every frame crafted with precision. Every story told with impact.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] overflow-hidden bg-zinc-900 rounded-lg cursor-pointer"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-sm text-gray-400 uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-xl text-white mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-500">{project.client}</p>
                </div>

                {/* Play Button */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-[#FF3B30]/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg shadow-[#FF3B30]/30">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-[#FF3B30] text-white hover:bg-[#E63428] transition-all duration-300 rounded-lg shadow-lg shadow-[#FF3B30]/30 hover:shadow-[#FF3B30]/50">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
