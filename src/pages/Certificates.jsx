import Footer from "../components/Footer";

const certificates = [
  {
    title: "🥇 1st Place – HerCommerce Hackathon",
    issuer: "ALX Africa",
    date: "December 2025",
    description:
      "Awarded First Place for developing an innovative solution during the HerCommerce Hackathon. Received an official Certificate of Participation from ALX Africa.",
    image: "/certificates/hercommerce.png",
    link: "/certificates/hercommerce.png",
  },

  {
    title: "🥉 3rd Place – Gibi Gubae Innovation Competition",
    issuer: "AGT-HUB, Adama Science and Technology University",
    date: "2025",
    description:
      "Recognized with Third Place for presenting an innovative technology solution during the Gibi Gubae Innovation Competition.",
    image: "/certificates/gibigubae.jpg",
    link: "#",
  },
];

const Certificates = () => {
  return (
    <>
      <section  id="certificates" className="py-20 min-h-screen bg-slate-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-14">
            <p className="text-teal-600 dark:text-teal-400 uppercase tracking-widest font-semibold">
              Achievements
            </p>

            <h1 className="text-4xl font-bold mt-3 text-gray-900 dark:text-white">
              Certificates & Awards
            </h1>

            <p className="mt-4 text-gray-600 dark:text-gray-300">
              A selection of certifications and achievements that reflect my
              learning journey, innovation, and teamwork.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {certificates.map((certificate) => (
              <div
                key={certificate.title}
                className="group bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {certificate.title}
                  </h3>

                  <p className="text-teal-600 dark:text-teal-400 mt-2 font-medium">
                    {certificate.issuer}
                  </p>

                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                    {certificate.date}
                  </p>

                  <p className="mt-4 text-gray-600 dark:text-gray-300">
                    {certificate.description}
                  </p>

                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-6 bg-teal-600 text-white px-5 py-3 rounded-xl hover:bg-teal-700 transition"
                  >
                    View Certificate
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

     
    </>
  );
};

export default Certificates;