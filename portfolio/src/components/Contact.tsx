import { Mail, MapPin, Linkedin, Github, MessageCircle, Globe } from 'lucide-react';

const contactLinks = [
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Message Me',
    href: 'https://wa.me/919380095587?text=Hi%20Bhuvan!',
    color: 'from-[#25D366] to-[#128C7E]',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hkbhuvan49@gmail.com',
    href: 'mailto:hkbhuvan49@gmail.com',
    color: 'from-[#D4AF37] to-[#FFD700]',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://www.linkedin.com/in/bhuvan-gowda-h-k-4ba8b5318',
    color: 'from-[#0077B5] to-[#00A0DC]',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'View Repositories',
    href: 'https://github.com/bhuvanvokkaliga29',
    color: 'from-[#333] to-[#24292e]',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bengaluru, India',
    href: 'https://maps.app.goo.gl/sPxQrYRdtBqiXC1KA',
    color: 'from-[#EA4335] to-[#FBBC05]',
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-6 sm:mb-8 text-gradient-gold">
          Get In Touch
        </h2>

        <p className="text-center text-gray-600 text-base sm:text-lg mb-12 sm:mb-16 max-w-2xl mx-auto px-4">
          Let's collaborate on your next project or discuss opportunities. I'm always open to new challenges and innovations.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {contactLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl p-5 sm:p-6 card-shadow hover:card-shadow-hover transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={`p-3 sm:p-4 bg-gradient-to-br ${link.color} rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                  <link.icon className="text-white" size={24} />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800 text-base sm:text-lg mb-1">
                    {link.label}
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm break-words">
                    {link.value}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[#D4AF37] font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Connect Now</span>
                <Globe size={16} />
              </div>
            </a>
          ))}
        </div>

        <div className="bg-gradient-to-br from-white to-[#FFFBF0] rounded-3xl p-6 sm:p-12 card-shadow text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            Ready to Build Something Amazing?
          </h3>
          <p className="text-gray-600 text-sm sm:text-base mb-8 max-w-2xl mx-auto px-4">
            Whether it's a full-stack application, AI/ML solution, or innovative project, I'm here to bring your ideas to life with cutting-edge technology and creative problem-solving.
          </p>

          <a
            href="https://wa.me/919380095587?text=Hi%20Bhuvan!%20I'd%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-gold text-white rounded-full font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <MessageCircle size={20} />
            <span>Start a Conversation</span>
          </a>
        </div>

        <div className="mt-12 sm:mt-16 text-center px-4">
          <p className="text-gray-500 text-xs sm:text-sm">
            All certificates, credentials, and professional details are verified and available on{' '}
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
    </section>
  );
};

export default Contact;
