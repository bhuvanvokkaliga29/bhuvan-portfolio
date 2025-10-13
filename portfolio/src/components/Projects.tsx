import { ExternalLink, Github, Code2, Sparkles } from 'lucide-react';

const projects = [
  {
    title: 'PredictStockPro',
    description: 'AI-powered stock market forecasting platform using machine learning algorithms to predict market trends and provide investment insights.',
    tech: ['Python', 'TensorFlow', 'React', 'Flask'],
    github: 'https://github.com/bhuvanvokkaliga29',
    status: 'Completed',
    gradient: 'from-blue-50 to-cyan-50',
    accent: 'from-blue-400 to-cyan-500',
  },
  {
    title: 'RecyChain',
    description: 'Blockchain-based waste management system for tagging and tracking recyclable materials, ensuring transparency in the recycling process.',
    tech: ['Blockchain', 'Node.js', 'React', 'Web3.js'],
    github: 'https://github.com/bhuvanvokkaliga29',
    status: 'Completed',
    gradient: 'from-green-50 to-emerald-50',
    accent: 'from-green-400 to-emerald-500',
  },
  {
    title: 'PassKarle',
    description: 'Comprehensive VTU BE study companion featuring login portal, study materials, notes repository, and student collaboration tools.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/bhuvanvokkaliga29',
    status: 'Completed',
    gradient: 'from-amber-50 to-yellow-50',
    accent: 'from-amber-400 to-yellow-500',
  },
  {
    title: 'Netflix Clone',
    description: 'Advanced Netflix UI clone with face-swap feature integration, providing personalized entertainment interface with AI-powered customization.',
    tech: ['React', 'CSS', 'JavaScript', 'Face-Swap API'],
    github: 'https://github.com/bhuvanvokkaliga29',
    status: 'Completed',
    gradient: 'from-red-50 to-rose-50',
    accent: 'from-red-400 to-rose-500',
  },
  {
    title: 'VoiceFlow',
    description: 'Real-time speech-to-text conversion application with high accuracy, supporting multiple languages and voice commands.',
    tech: ['JavaScript', 'Web Speech API', 'React'],
    github: 'https://github.com/bhuvanvokkaliga29',
    status: 'Completed',
    gradient: 'from-purple-50 to-pink-50',
    accent: 'from-purple-400 to-pink-500',
  },
  {
    title: 'Language Translator',
    description: 'Modern web app with real-time translation, text-to-speech, and copy functionality. Features sleek dark theme, smooth animations, and API integration.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Translation API'],
    github: 'https://github.com/bhuvanvokkaliga29',
    status: 'Completed',
    gradient: 'from-indigo-50 to-blue-50',
    accent: 'from-indigo-400 to-blue-500',
  },
  {
    title: 'Smart Indian Transport',
    description: 'Intelligent transportation management system for India, optimizing routes, tracking vehicles, and improving public transport efficiency.',
    tech: ['React', 'Node.js', 'MongoDB', 'Google Maps API'],
    github: 'https://github.com/bhuvanvokkaliga29t',
    status: 'Ongoing',
    gradient: 'from-orange-50 to-amber-50',
    accent: 'from-orange-400 to-amber-500',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-gradient-gold">
            Featured Projects
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Building innovative solutions that solve real-world problems
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${project.accent}`}></div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${project.gradient} group-hover:scale-110 transition-transform duration-300`}>
                    <Code2 className="text-gray-700" size={24} />
                  </div>

                  {project.status === 'Ongoing' ? (
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-gold text-white text-xs font-bold shadow-md">
                      <Sparkles size={12} />
                      <span>In Progress</span>
                    </div>
                  ) : (
                    <div className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                      Completed
                    </div>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 group-hover:text-[#D4AF37] transition-colors">
                  {project.title}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed line-clamp-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 bg-gradient-to-br from-[#FFF8E7] to-[#FFFBF0] text-gray-700 rounded-lg text-xs font-medium border border-[#FFD700]/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-gold text-white rounded-xl font-semibold text-sm hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                >
                  <Github size={16} />
                  <span>View Code</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
