import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const PortfolioHomepage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  // 👉 Stats avec valeur et suffixe (+, %)
  const stats = [
    { number: 50, suffix: "+", label: "Projets" },
    { number: 2, suffix: "+", label: "Années" },
    { number: 20, suffix: "+", label: "Clients" },
    { number: 99, suffix: "%", label: "Qualité" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);

    // Animation du compteur
    stats.forEach((stat, i) => {
      let start = 0;
      const end = stat.number;
      const duration = 2000; // durée totale de l'anim en ms
      const stepTime = Math.max(Math.floor(duration / end), 20);

      const counter = setInterval(() => {
        start += 1;
        setCounts((prev) => {
          const newCounts = [...prev];
          newCounts[i] = start;
          return newCounts;
        });
        if (start === end) clearInterval(counter);
      }, stepTime);
    });

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-800 text-white overflow-x-hidden">
      <div className="container mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:py-20 max-w-6xl">
        {/* HEADER */}
        <div
          className={`text-center mb-16 lg:mb-20 transform transition-all duration-1000 ease-out ${
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
          }`}
        >
          <div className="w-28 h-28 lg:w-32 lg:h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-500 flex items-center justify-center text-white text-3xl lg:text-4xl font-bold shadow-2xl">
            LA
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Lucas Aksu
          </h1>
          <p className="text-xl lg:text-2xl text-white/80 mb-12">
            Développeur Full Stack & Designer UI/UX
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <NavLink
              to="/projects"
              className="px-10 py-4 bg-white/10 backdrop-blur-lg rounded-2xl text-white font-medium hover:bg-white/20 transition-all duration-300 border border-white/20 shadow-lg text-lg"
            >
              Voir mes projets
            </NavLink>
            <NavLink
              to="/contact"
              className="px-10 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-2xl font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-300 shadow-lg text-lg"
            >
              Me contacter
            </NavLink>
          </div>

          {/* STATISTIQUES */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 lg:p-8 border border-white/20 shadow-xl text-center hover:bg-white/15 transition-all duration-300 transform ${
                  isLoaded
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  {counts[index]}
                  {stat.suffix}
                </div>
                <div className="text-white/70 text-base lg:text-lg">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CARTES PRINCIPALES */}
        <div className="space-y-8 lg:space-y-12 max-w-4xl mx-auto">
          {/* À PROPOS */}
          <div
            className={`bg-white/10 backdrop-blur-lg rounded-3xl p-8 lg:p-10 border border-white/20 shadow-xl transform transition-all duration-700 hover:bg-white/15 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl lg:text-4xl shrink-0 shadow-lg">
                👋
              </div>
              <div className="flex-1">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 lg:mb-6">
                  À propos
                </h3>
                <p className="text-white/90 leading-relaxed text-lg lg:text-xl">
                  Passionné par la création d'expériences numériques
                  exceptionnelles. Je transforme les idées complexes en
                  solutions simples et élégantes grâce à mes compétences en
                  développement full stack et en design UI/UX.
                </p>
              </div>
            </div>
          </div>

          {/* COMPÉTENCES */}
          <div
            className={`bg-white/10 backdrop-blur-lg rounded-3xl p-8 lg:p-10 border border-white/20 shadow-xl transform transition-all duration-700 hover:bg-white/15 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center text-3xl lg:text-4xl shrink-0 shadow-lg">
                ⚡
              </div>
              <div className="flex-1">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6 lg:mb-8">
                  Compétences
                </h3>
                <div className="space-y-4 lg:space-y-5">
                  {[
                    "React / Vite.js",
                    "Node.js / Express",
                    "Shopify",
                    "MongoDB / PostgreSQL",
                  ].map((skill) => (
                    <div key={skill} className="flex items-center gap-4">
                      <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                      <span className="text-white/90 text-lg lg:text-xl">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CONTACT */}
          <div
            className={`bg-white/10 backdrop-blur-lg rounded-3xl p-8 lg:p-10 border border-white/20 shadow-xl transform transition-all duration-700 hover:bg-white/15 ${
              isLoaded
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "1400ms" }}
          >
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-red-400 to-pink-500 rounded-2xl flex items-center justify-center text-3xl lg:text-4xl shrink-0 shadow-lg">
                📧
              </div>
              <div className="flex-1">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6 lg:mb-8">
                  Contact
                </h3>
                <div className="space-y-5">
                  {[
                    {
                      icon: "📧",
                      label: "Email",
                      value: "lucasaksu@gmail.com",
                      link: "mailto:lucasaksu@gmail.com",
                    },
                    {
                      icon: "💼",
                      label: "Mon Linkedin",
                      value: "Lucas Aksu",
                      link: "https://www.linkedin.com/in/lucas-aksu-a196a1271/",
                    },
                    {
                      icon: "💻",
                      label: "Mon GitHub",
                      value: "lucasA49",
                      link: "https://github.com/lucasA49",
                    },
                  ].map((contact) => (
                    <a
                      key={contact.label}
                      href={contact.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 rounded-xl p-4 hover:bg-white/10 transition-all duration-300"
                    >
                      <span className="text-2xl">{contact.icon}</span>
                      <div>
                        <p className="text-white/90 font-medium text-lg">
                          {contact.label}
                        </p>
                        <p className="text-white/70 text-base">
                          {contact.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioHomepage;
