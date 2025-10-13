import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-gold opacity-10"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div
          className="mb-8 inline-block animate-float"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <div className="relative w-40 h-40 sm:w-48 sm:h-48 mx-auto">
            <div className="absolute inset-0 rounded-full bg-gradient-gold opacity-30 blur-2xl animate-pulse-glow"></div>
            <img
              src="/IMG_20250628_110034.jpg"
              alt="Bhuvan Gowda H K"
              className="relative w-full h-full rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-gradient-gold">
          Bhuvan Gowda H K
        </h1>

        <p className="text-xl sm:text-2xl md:text-3xl text-gray-700 mb-4 font-light">
          Full-Stack Developer & AI/ML Enthusiast
        </p>

        <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto px-4">
          B.E. in Computer Science (AI/ML) • AMC Engineering College, Bengaluru
        </p>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8">
          <a
            href="https://github.com/bhuvanvokkaliga29"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white rounded-full card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:scale-105"
          >
            <Github className="text-[#D4AF37] group-hover:text-[#FFD700] transition-colors" size={18} />
            <span className="font-medium text-gray-700 text-sm sm:text-base">GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/bhuvan-gowda-h-k-4ba8b5318"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white rounded-full card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:scale-105"
          >
            <Linkedin className="text-[#D4AF37] group-hover:text-[#FFD700] transition-colors" size={18} />
            <span className="font-medium text-gray-700 text-sm sm:text-base">LinkedIn</span>
          </a>

          <a
            href="mailto:hkbhuvan49@gmail.com"
            className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white rounded-full card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:scale-105"
          >
            <Mail className="text-[#D4AF37] group-hover:text-[#FFD700] transition-colors" size={18} />
            <span className="font-medium text-gray-700 text-sm sm:text-base">Email</span>
          </a>

          <a
            href="https://maps.app.goo.gl/sPxQrYRdtBqiXC1KA"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-white rounded-full card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:scale-105"
          >
            <MapPin className="text-[#D4AF37] group-hover:text-[#FFD700] transition-colors" size={18} />
            <span className="font-medium text-gray-700 text-sm sm:text-base">Location</span>
          </a>
        </div>

        <a
          href="https://wa.me/919380095587?text=Hi%20Bhuvan!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 sm:px-8 py-3 sm:py-4 bg-gradient-gold text-white rounded-full font-semibold text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
        >
          Let's Connect on WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Hero;
