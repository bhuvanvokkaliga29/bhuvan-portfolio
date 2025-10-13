import { Users, Code, Palette, Database, Film } from 'lucide-react';

const teamMembers = [
  {
    name: 'Bhuvan Gowda H K',
    role: 'Full-Stack & AI/ML',
    icon: Code,
    skills: ['React.js', 'Node.js', 'Python', 'AI/ML'],
  },
  {
    name: 'Gaurav KK',
    role: 'Media & UI/UX',
    icon: Palette,
    skills: ['UI/UX Design', 'Media Production', 'Creative Direction'],
  },
  {
    name: 'Dhanush AG',
    role: 'Backend Developer',
    icon: Database,
    skills: ['Backend Architecture', 'API Development', 'Database Design'],
  },
  {
    name: 'Durgaa Prasad',
    role: 'Frontend & Media',
    icon: Film,
    skills: ['Frontend Development', 'Video Editing', 'Motion Graphics'],
  },
];

const TrustBuilders = () => {
  return (
    <section id="team" className="py-16 sm:py-24 px-4 bg-gradient-to-br from-white to-[#FFFBF0]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-6 sm:mb-8 text-gradient-gold">
          Meet Our Team
        </h2>

        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block bg-white rounded-3xl p-8 sm:p-12 card-shadow hover:card-shadow-hover transition-all duration-300">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-gold opacity-20 blur-xl rounded-full"></div>
                <img
                  src="/IMG_20250930_003412_765 copy.webp"
                  alt="Trust Builders Logo"
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-[#FFD700] shadow-lg"
                />
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold text-gradient-gold">Trust Builders</h3>
            </div>

            <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              A team of 4 innovators from <span className="font-semibold text-[#D4AF37]">AMC Engineering College, Bengaluru</span>, delivering cutting-edge AI/ML, full-stack, and media projects. Combining technology, creativity, and real-world impact to build solutions that matter.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-gold opacity-20 blur-lg rounded-full group-hover:opacity-40 transition-opacity"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-[#FFD700] rounded-full flex items-center justify-center shadow-lg">
                    <member.icon className="text-white" size={32} />
                  </div>
                </div>
              </div>

              <h4 className="text-lg sm:text-xl font-bold text-gray-800 text-center mb-2">
                {member.name}
              </h4>

              <p className="text-[#D4AF37] font-semibold text-center mb-4 text-sm sm:text-base">
                {member.role}
              </p>

              <div className="flex flex-wrap gap-2 justify-center">
                {member.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-2.5 py-1 bg-[#FFF8E7] text-gray-700 rounded-full text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-br from-[#FFF8E7] to-[#FFFBF0] rounded-2xl p-6 sm:p-8 card-shadow">
            <p className="text-gray-700 text-base sm:text-lg font-medium">
              Building innovative solutions with expertise in{' '}
              <span className="text-[#D4AF37] font-bold">AI/ML, Full-Stack Development, and Creative Media</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBuilders;
