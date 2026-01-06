import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-electric-800"
    >
      {/* Glow Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-[15%] -left-[15%] w-[55%] h-[55%] bg-neon-500 rounded-full blur-[140px] opacity-30 animate-blob" />
        <div className="absolute top-[15%] -right-[10%] w-[45%] h-[45%] bg-cyber-400 rounded-full blur-[140px] opacity-30 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-[20%] left-[20%] w-[40%] h-[40%] bg-neon-400 rounded-full blur-[140px] opacity-25 animate-blob animation-delay-4000" />
      </div>

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920)",
        }}
      >
        {/* Image Overlay (Lightened) */}
        <div className="absolute inset-0 bg-gradient-to-b from-electric-900/60 via-electric-800/40 to-electric-900/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight tracking-tight drop-shadow-2xl animate-[fadeIn_1s_ease-out]">
              Industrial Excellence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 drop-shadow-[0_0_30px_rgba(56,189,248,0.8)]">
                In Every Machine
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-electric-200 mb-10 font-light max-w-3xl mx-auto animate-[fadeIn_1s_ease-out_0.5s_both]">
              Precision-engineered filling, capping, labeling, and printing
              solutions for modern industries.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-[fadeIn_1s_ease-out_1s_both]">
              <button className="px-10 py-4 bg-gradient-to-r from-neon-500 to-cyber-600 text-white rounded-full font-bold text-lg hover:scale-105 hover:shadow-[0_0_40px_rgba(56,189,248,0.8)] transition-all duration-300 uppercase tracking-wider">
                Explore Solutions
              </button>

              <button className="px-10 py-4 bg-white/10 text-neon-300 border border-neon-400/40 backdrop-blur-md rounded-full font-bold text-lg hover:bg-neon-400 hover:text-electric-900 transition-all duration-300 uppercase tracking-wider">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#industries"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-20"
      >
        <svg
          className="w-10 h-10 text-neon-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.8)]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </a>
    </section>
  );
}
