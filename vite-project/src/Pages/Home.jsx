import React, { useState, useEffect } from 'react';

const PortfolioHomepage = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-gray-900 overflow-x-hidden relative">
      {/* Dynamic Background Elements */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`
        }}
      />
      
      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-pink-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20 relative z-10">
        <div className={`text-center transform transition-all duration-1000 ease-out ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}>
          {/* Profile Avatar */}
          <div className="relative inline-block mb-6 sm:mb-8">
            <div className="w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 mx-auto rounded-full bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 flex items-center justify-center text-white text-4xl sm:text-4xl lg:text-6xl font-bold shadow-2xl animate-float">
              AM
            </div>
            <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-400 rounded-full border-3 sm:border-4 border-white shadow-lg animate-ping"></div>
            <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-400 rounded-full border-3 sm:border-4 border-white shadow-lg"></div>
          </div>

          {/* Name & Title */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-3 sm:mb-4 tracking-tight leading-tight px-2">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Alex Martin
            </span>
          </h1>
          <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-white/90 font-light mb-8 sm:mb-10 max-w-2xl mx-auto px-4">
            Développeur Full Stack & Designer UI/UX
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 justify-center items-center mb-10 sm:mb-16 px-4 max-w-md sm:max-w-none mx-auto">
            <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-2xl rounded-xl sm:rounded-2xl text-white font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 shadow-lg">
              <span className="flex items-center justify-center gap-2 text-sm sm:text-base">
                Voir mes projets
                <span className="text-base">🚀</span>
              </span>
            </button>
            <button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-violet-500 to-blue-500 text-white rounded-xl sm:rounded-2xl font-medium hover:from-violet-600 hover:to-blue-600 transition-all duration-300 shadow-lg">
              <span className="flex items-center justify-center gap-2 text-sm sm:text-base">
                Me contacter
                <span className="text-base">✨</span>
              </span>
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 sm:gap-4 lg:gap-6 max-w-6xl mx-auto px-2 sm:px-0">
          {/* About Card */}
          <div className={`sm:col-span-1 md:col-span-2 lg:col-span-2 bg-white/5 backdrop-blur-2xl rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 border border-white/10 shadow-xl transform transition-all duration-700 hover:scale-[1.01] sm:hover:scale-[1.02] hover:bg-white/10 group ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{transitionDelay: '200ms'}}>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-lg sm:text-xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                👋
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2">À propos</h3>
                <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                  Passionné par la création d'expériences numériques exceptionnelles. 
                  Je transforme les idées complexes en solutions simples et élégantes 
                  avec <span className="text-yellow-300 font-semibold bg-yellow-300/10 px-1.5 py-0.5 rounded text-xs sm:text-sm whitespace-nowrap">5 ans</span> 
                  dans le développement full stack.
                </p>
              </div>
            </div>
          </div>

          {/* Skills Card */}
          <div className={`bg-white/5 backdrop-blur-2xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 shadow-xl transform transition-all duration-700 hover:scale-[1.01] sm:hover:scale-[1.02] hover:bg-white/10 group ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{transitionDelay: '400ms'}}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-lg sm:text-xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
              ⚡
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Compétences</h3>
            <div className="space-y-1.5 sm:space-y-2">
              {['React / Next.js', 'Node.js / Express', 'Python / Django', 'MongoDB / PostgreSQL'].map((skill) => (
                <div key={skill} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/5 transition-colors duration-200 group/skill">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover/skill:bg-green-400 transition-colors duration-200 shrink-0"></div>
                  <span className="text-white/90 text-xs sm:text-sm">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Card */}
          <div className={`bg-white/5 backdrop-blur-2xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 shadow-xl transform transition-all duration-700 hover:scale-[1.01] sm:hover:scale-[1.02] hover:bg-white/10 group ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{transitionDelay: '600ms'}}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-lg sm:text-xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
              🚀
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Projets</h3>
            <div className="space-y-2.5">
              <div className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group/project">
                <h4 className="text-white font-semibold mb-1.5 text-sm group-hover/project:text-purple-300 transition-colors">EcoCommerce</h4>
                <p className="text-white/70 text-xs mb-2">E-commerce éco-responsable</p>
                <div className="flex flex-wrap gap-1">
                  <span className="bg-green-500/20 text-green-300 px-1.5 py-0.5 rounded text-xs">React</span>
                  <span className="bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded text-xs">Node.js</span>
                </div>
              </div>
              <div className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-all duration-300 cursor-pointer group/project">
                <h4 className="text-white font-semibold mb-1.5 text-sm group-hover/project:text-purple-300 transition-colors">TaskFlow Pro</h4>
                <p className="text-white/70 text-xs mb-2">Gestion de tâches collaborative</p>
                <div className="flex flex-wrap gap-1">
                  <span className="bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded text-xs">Vue.js</span>
                  <span className="bg-orange-500/20 text-orange-300 px-1.5 py-0.5 rounded text-xs">Socket.io</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className={`sm:col-span-1 md:col-span-2 lg:col-span-1 bg-white/5 backdrop-blur-2xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 shadow-xl transform transition-all duration-700 hover:scale-[1.01] sm:hover:scale-[1.02] hover:bg-white/10 group ${
            isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{transitionDelay: '800ms'}}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-400 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-lg sm:text-xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
              📧
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Contact</h3>
            <div className="space-y-1.5 sm:space-y-2">
              {[
                { icon: '📧', label: 'Email', value: 'alex@example.com' },
                { icon: '💼', label: 'LinkedIn', value: '/in/alexmartin' },
                { icon: '💻', label: 'GitHub', value: '/alexmartin' }
              ].map((contact) => (
                <div key={contact.label} className="flex items-center gap-2.5 cursor-pointer hover:bg-white/10 rounded-lg p-2 transition-all duration-300 group/contact">
                  <span className="text-base group-hover/contact:scale-110 transition-transform duration-200 shrink-0">{contact.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-white/90 font-medium text-sm">{contact.label}</p>
                    <p className="text-white/70 text-xs truncate">{contact.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50">
          <button className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-violet-500 to-blue-500 rounded-2xl shadow-2xl flex items-center justify-center text-white text-lg sm:text-xl hover:scale-110 transition-all duration-300 border border-white/20 backdrop-blur-lg group animate-bounce hover:animate-none">
            <span className="group-hover:rotate-12 transition-transform duration-300">💬</span>
          </button>
        </div>

        {/* Stats Section */}
        <div className={`mt-12 sm:mt-16 lg:mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-6 max-w-4xl mx-auto transform transition-all duration-1000 ${
          isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`} style={{transitionDelay: '1000ms'}}>
          {[
            { number: '50+', label: 'Projets' },
            { number: '5+', label: 'Années' },
            { number: '20+', label: 'Clients' },
            { number: '99%', label: 'Qualité' }
          ].map((stat) => (
            <div key={stat.label} className="text-center bg-white/5 backdrop-blur-xl rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">{stat.number}</div>
              <div className="text-white/70 text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PortfolioHomepage;