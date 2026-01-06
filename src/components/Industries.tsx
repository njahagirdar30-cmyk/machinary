import { Sparkles, PackageOpen, Droplet, Pill, Building2 } from 'lucide-react';

const industries = [
  {
    title: 'Cosmetics & Perfumes',
    icon: Sparkles,
    image: 'https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'High-precision filling and packaging solutions for beauty products',
    color: 'from-neon-500 to-cyber-600',
  },
  {
    title: 'FMCG',
    icon: PackageOpen,
    image: 'https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Fast, reliable machinery for consumer goods production lines',
    color: 'from-cyber-500 to-neon-600',
  },
  {
    title: 'Lubricants',
    icon: Droplet,
    image: 'https://images.pexels.com/photos/3806288/pexels-photo-3806288.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Robust systems for industrial oil and lubricant packaging',
    color: 'from-neon-600 to-cyber-700',
  },
  {
    title: 'Pharmaceutical',
    icon: Pill,
    image: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'FDA-compliant filling and labeling for medical products',
    color: 'from-cyber-600 to-neon-500',
  },
  {
    title: 'Other Industries',
    icon: Building2,
    image: 'https://images.pexels.com/photos/1647962/pexels-photo-1647962.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Custom solutions for specialized manufacturing needs',
    color: 'from-neon-400 to-cyber-600',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-20 bg-gradient-to-b from-electric-900 to-electric-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.5)]">
            Industries We Serve
          </h2>
          <p className="text-xl text-electric-300 max-w-2xl mx-auto">
            Delivering cutting-edge automation solutions across diverse sectors
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-2xl hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-500 cursor-pointer transform hover:-translate-y-2 border border-electric-700/50"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-electric-900/90 via-electric-800/60 to-transparent"></div>

              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${industry.color} flex items-center justify-center mb-3 transform transition-transform group-hover:scale-110 shadow-[0_0_20px_rgba(56,189,248,0.4)]`}>
                  <industry.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">{industry.title}</h3>
                <p className="text-electric-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {industry.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-cyber-600 to-neon-600 text-white rounded-full text-lg font-semibold hover:shadow-[0_0_30px_rgba(217,70,239,0.6)] hover:scale-105 transition-all duration-300 border border-cyber-500/30">
            View All Solutions
          </button>
        </div>
      </div>
    </section>
  );
}