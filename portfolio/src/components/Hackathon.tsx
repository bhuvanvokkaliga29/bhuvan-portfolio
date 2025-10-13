import { Trophy, Calendar, MapPin, Users, Github, Award } from 'lucide-react';

const Hackathon = () => {
  return (
    <section id="hackathon" className="py-16 sm:py-24 px-4 bg-gradient-to-br from-white to-[#FFFBF0]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-3 mb-4 sm:mb-6">
            <Trophy className="text-[#D4AF37]" size={40} />
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gradient-gold">
              Hackathon Victory
            </h2>
          </div>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
            National level recognition for innovation and technical excellence
          </p>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300">
          <div className="grid md:grid-cols-5 gap-0">
            <div className="md:col-span-2 relative h-64 sm:h-80 md:h-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#FFD700]/20"></div>
              <img
                src="/bhuvan.jpg"
                alt="IOTOPIA 2025 First Runner-Up Achievement"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-gradient-gold text-white px-4 py-2 rounded-2xl font-bold text-base sm:text-lg shadow-2xl flex items-center gap-2">
                <Award size={20} />
                <span>1st Runner-Up</span>
              </div>
            </div>

            <div className="md:col-span-3 p-6 sm:p-8 md:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <h3 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                  IOTOPIA 2025
                </h3>
                <div className="h-1 w-16 sm:w-20 bg-gradient-gold rounded-full"></div>
              </div>

              <div className="space-y-4 sm:space-y-5 mb-8">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-br from-[#FFF8E7] to-[#FFFBF0] hover:shadow-md transition-shadow">
                  <Trophy className="text-[#D4AF37] flex-shrink-0 mt-1" size={22} />
                  <div>
                    <p className="font-bold text-gray-800 text-base sm:text-lg">Silver Medal Winner</p>
                    <p className="text-gray-600 text-sm sm:text-base">First Runner-Up position at national competition</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                  <Calendar className="text-[#D4AF37] flex-shrink-0 mt-1" size={22} />
                  <div>
                    <p className="font-bold text-gray-800 text-base sm:text-lg">September 12-13, 2025</p>
                    <p className="text-gray-600 text-sm sm:text-base">24-hour innovation marathon</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl hover:bg-gray-50 transition-colors">
                  <MapPin className="text-[#D4AF37] flex-shrink-0 mt-1" size={22} />
                  <div>
                    <p className="font-bold text-gray-800 text-base sm:text-lg">REVA University</p>
                    <p className="text-gray-600 text-sm sm:text-base">Bengaluru, Karnataka</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-gradient-to-br from-white to-[#FFFBF0] border-2 border-[#FFD700]/20">
                  <Users className="text-[#D4AF37] flex-shrink-0 mt-1" size={22} />
                  <div className="flex-1">
                    <p className="font-bold text-gray-800 text-base sm:text-lg mb-2">Team Trust Builders</p>
                    <div className="grid sm:grid-cols-2 gap-2 text-sm sm:text-base">
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-800">Bhuvan Gowda H K</span>
                        <br />Full-Stack & AI/ML
                      </div>
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-800">Dhanush Arer</span>
                        <br />Backend Development
                      </div>
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-800">Durga Prasad</span>
                        <br />Frontend Development
                      </div>
                      <div className="text-gray-600">
                        <span className="font-semibold text-gray-800">Gaurav Kambalimath</span>
                        <br />UI/UX & Media
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="https://github.com/bhuvanvokkaliga29"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-gold text-white rounded-2xl font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 w-fit text-sm sm:text-base"
              >
                <Github size={20} />
                <span>Explore Project</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 card-shadow text-center hover:card-shadow-hover transition-all">
            <div className="text-3xl sm:text-4xl font-bold text-gradient-gold mb-2">24h</div>
            <p className="text-gray-600 font-medium text-xs sm:text-sm md:text-base">Innovation Sprint</p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 card-shadow text-center hover:card-shadow-hover transition-all">
            <div className="text-3xl sm:text-4xl font-bold text-gradient-gold mb-2">National</div>
            <p className="text-gray-600 font-medium text-xs sm:text-sm md:text-base">Competition Level</p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 card-shadow text-center hover:card-shadow-hover transition-all">
            <div className="text-2xl sm:text-4xl font-bold text-gradient-gold mb-2">₹12,500</div>
            <p className="text-gray-600 font-medium text-xs sm:text-sm md:text-base">Prize Amount</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hackathon;
