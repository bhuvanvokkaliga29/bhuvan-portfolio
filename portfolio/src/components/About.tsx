import { GraduationCap, Award, MapPin, Trophy } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-12 sm:mb-16 text-gradient-gold">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-gradient-gold rounded-2xl">
                <GraduationCap className="text-white" size={28} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Education</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
              <span className="font-semibold text-[#D4AF37]">B.E. in Computer Science & Engineering (AI/ML)</span>
              <br />
              AMC Engineering College, Bengaluru
              <br />
              CGPA: <span className="font-bold text-[#D4AF37]">9.3</span>
            </p>
            <div className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
              <MapPin size={20} className="text-[#D4AF37] flex-shrink-0 mt-1" />
              <a
                href="https://maps.app.goo.gl/rWYHkQVTKHYLXjQm6"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D4AF37] transition-colors underline"
              >
                View Location
              </a>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-gradient-gold rounded-2xl">
                <Award className="text-white" size={28} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Internship</h3>
            </div>
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
              <span className="font-semibold text-[#D4AF37]">AI Internship</span>
              <br />
              Codec Technologies India Pvt. Ltd.
              <br />
              <span className="text-xs sm:text-sm text-gray-600">1 Month • AICTE & ICAC Certified</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-[#FFF8E7] text-[#D4AF37] rounded-full text-xs sm:text-sm font-medium">
                Certificate of Completion
              </span>
              <span className="px-3 py-1 bg-[#FFF8E7] text-[#D4AF37] rounded-full text-xs sm:text-sm font-medium">
                Letter of Recommendation
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 card-shadow hover:card-shadow-hover transition-all duration-300">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4 sm:mb-6">Professional Summary</h3>
          <p className="text-gray-700 leading-relaxed text-base sm:text-lg mb-6">
            Motivated Full-Stack Developer & AI/ML Enthusiast pursuing B.E. in Computer Science (AI/ML) at AMC Engineering College, Bengaluru with a CGPA of 9.3. Proficient in <span className="font-semibold text-[#D4AF37]">React.js, Node.js, MongoDB, Python</span>, and strong foundation in Data Structures & Algorithms. Passionate about innovation, teamwork, and delivering high-quality code solutions.
          </p>

          <div className="flex items-start gap-3 sm:gap-4 p-4 sm:p-6 bg-gradient-to-br from-[#FFF8E7] to-[#FFFBF0] rounded-2xl">
            <Trophy className="text-[#D4AF37] flex-shrink-0" size={24} />
            <div>
              <h4 className="font-bold text-gray-800 text-lg sm:text-xl mb-2">Active Hackathon Participant</h4>
              <p className="text-gray-700 text-sm sm:text-base">
                Actively participating in multiple national and college-level hackathons, continuously building innovative solutions and collaborating with diverse teams to solve real-world problems.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-center text-sm sm:text-base">
              All certificates and credentials available on{' '}
              <a
                href="https://www.linkedin.com/in/bhuvan-gowda-h-k-4ba8b5318"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:text-[#FFD700] font-semibold underline transition-colors"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
