import { Layers, Tag, Printer, Settings } from 'lucide-react';

const machineryCategories = [
  {
    title: 'Filling & Capping',
    icon: Layers,
    image: 'https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Automatic Filling', 'Precision Dosing', 'Multi-Head Systems', 'Cap Sealing'],
    gradient: 'from-neon-500 to-cyber-600',
  },
  {
    title: 'Labeling Machines',
    icon: Tag,
    image: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Auto Labeling', 'Wrap-around', 'Front & Back', 'High Speed'],
    gradient: 'from-cyber-500 to-neon-600',
  },
  {
    title: 'Printing Systems',
    icon: Printer,
    image: 'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Inkjet Printing', 'Batch Coding', 'QR Codes', 'Expiry Dates'],
    gradient: 'from-neon-600 to-cyber-700',
  },
  {
    title: 'Custom Solutions',
    icon: Settings,
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800',
    features: ['Tailored Design', 'Integration', 'Automation', 'Support'],
    gradient: 'from-cyber-600 to-neon-500',
  },
];

export default function Machinery() {
  return (
    <section id="machinery" className="py-20 bg-electric-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(56,189,248,0.5)]">
            Our Machinery
          </h2>
          <p className="text-xl text-electric-300 max-w-2xl mx-auto">
            State-of-the-art equipment designed for maximum efficiency and reliability
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {machineryCategories.map((category, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-electric-800 to-electric-900 rounded-3xl overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(56,189,248,0.3)] transition-all duration-500 border border-electric-700/50"
            >
              <div className="grid md:grid-cols-2">
                <div className="p-8 flex flex-col justify-between">
                  <div>
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.gradient} flex items-center justify-center mb-4 transform transition-transform group-hover:rotate-6 shadow-[0_0_20px_rgba(56,189,248,0.4)]`}>
                      <category.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">{category.title}</h3>
                    <ul className="space-y-2 mb-6">
                      {category.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-electric-300">
                          <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.gradient} mr-3 shadow-[0_0_8px_rgba(56,189,248,0.6)]`}></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="px-6 py-3 bg-gradient-to-r from-cyber-600/20 to-neon-600/20 text-neon-400 rounded-full font-semibold hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] hover:scale-105 transition-all duration-300 border border-neon-500/30 self-start">
                    Learn More
                  </button>
                </div>

                <div className="relative h-64 md:h-auto overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-electric-800/50"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}