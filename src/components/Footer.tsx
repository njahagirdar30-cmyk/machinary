import { Factory, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-electric-900 to-black pt-16 pb-8 border-t border-electric-700/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Factory className="w-8 h-8 text-neon-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
              <span className="text-2xl font-bold bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-lg">
                MachineTech
              </span>
            </div>
            <p className="text-electric-300 mb-4">
              Leading manufacturer of industrial filling, capping, labeling, and printing machinery.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-500 to-cyber-600 flex items-center justify-center text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.6)] transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-cyber-500 to-neon-600 flex items-center justify-center text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.6)] transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-600 to-cyber-700 flex items-center justify-center text-white hover:shadow-[0_0_20px_rgba(56,189,248,0.6)] transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gradient-to-r from-cyber-600 to-neon-500 flex items-center justify-center text-white hover:shadow-[0_0_20px_rgba(217,70,239,0.6)] transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 drop-shadow-lg">Products</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Filling Machines</a></li>
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Capping Systems</a></li>
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Labeling Equipment</a></li>
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Printing Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 drop-shadow-lg">Industries</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Cosmetics & Perfumes</a></li>
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">FMCG</a></li>
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Lubricants</a></li>
              <li><a href="#" className="text-electric-300 hover:text-neon-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">Pharmaceutical</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-4 drop-shadow-lg">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-neon-400 mt-1 flex-shrink-0 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                <span className="text-electric-300">123 Industrial Avenue, Manufacturing District</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-neon-400 flex-shrink-0 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                <span className="text-electric-300">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-neon-400 flex-shrink-0 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
                <span className="text-electric-300">info@machinetech.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-electric-700/50 pt-8 text-center">
          <p className="text-electric-400">
            &copy; 2024 MachineTech. All rights reserved. Built with precision and care.
          </p>
        </div>
      </div>
    </footer>
  );
}