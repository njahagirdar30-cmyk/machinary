import { Award, Users, Globe, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: '25+',
    label: 'Years Experience',
    color: 'from-neon-500 to-cyber-600',
  },
  {
    icon: Users,
    value: '500+',
    label: 'Happy Clients',
    color: 'from-cyber-500 to-neon-600',
  },
  {
    icon: Globe,
    value: '50+',
    label: 'Countries Served',
    color: 'from-neon-600 to-cyber-700',
  },
  {
    icon: TrendingUp,
    value: '98%',
    label: 'Customer Satisfaction',
    color: 'from-cyber-600 to-neon-500',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-electric-800 to-electric-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.5)]">
              Why Choose Us
            </h2>
            <p className="text-xl text-electric-300 max-w-2xl mx-auto">
              Leading the industry with innovation, quality, and exceptional service
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-electric-800 to-electric-900 rounded-2xl p-8 shadow-2xl hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] transition-all duration-300 transform hover:-translate-y-2 text-center border border-electric-700/50"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${stat.color} flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(56,189,248,0.4)]`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2 drop-shadow-lg">{stat.value}</div>
                <div className="text-electric-300 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-cyber-600 to-neon-600 rounded-3xl p-12 text-center text-white shadow-2xl border border-cyber-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyber-600/20 to-neon-600/20 backdrop-blur-sm"></div>
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 drop-shadow-lg">
                Ready to Transform Your Production Line?
              </h3>
              <p className="text-xl mb-8 opacity-90">
                Let's discuss how our machinery can elevate your manufacturing process
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full text-lg font-semibold hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 transition-all duration-300 border border-white/20">
                  Request a Quote
                </button>
                <button className="px-8 py-4 bg-transparent border-2 border-white/50 text-white rounded-full text-lg font-semibold hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300">
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}