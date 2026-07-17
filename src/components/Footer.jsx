import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaFigma,
  FaTelegramPlane,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
  id="contact"
  className="bg-white dark:bg-gray-950 text-gray-900 dark:text-white border-t border-gray-200 dark:border-gray-800 transition-colors duration-300"
>
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          {/* About */}
          <div>
            <h3 className="text-2xl font-bold">
              Hermela Kassahun
            </h3>

            <p className="mt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              Frontend Developer & UI/UX Designer passionate about
              building modern, responsive, and user-friendly web
              applications and digital experiences.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Contact
            </h4>

            <div className="space-y-3">

              <p className="flex items-center gap-3">
                <FaEnvelope className="text-teal-500" />
                <a
                  href="mailto:youremail@example.com"
                  className="hover:text-teal-500 transition"
                >
                  hermelakasahun07@gmail.com
                </a>
              </p>

              <p className="flex items-center gap-3">
                <FaPhone className="text-teal-500" />
                +251 952803119
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-teal-500" />
                Ethiopia
              </p>

            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-xl font-semibold mb-4">
              Connect
            </h4>

            <div className="flex gap-5 text-2xl">

              <a
                href="https://github.com/hermela1515"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-500 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition"
              >
                <FaLinkedin />
              </a>
            <a
               href="https://t.me/hermela_k15"
               target="_blank"
               rel="noopener noreferrer"
               className="hover:text-sky-500 transition"
             >
  <FaTelegramPlane />
</a>
             

            </div>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} Hermela Kassahun. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;