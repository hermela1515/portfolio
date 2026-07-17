const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-slate-50 dark:bg-gray-950 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-24">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <span className="inline-block bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full font-medium mb-6">
              UI/UX Designer & Frontend Developer
            </span>


            <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-slate-900 dark:text-white">
              Hi, I'm <br />

              <span className="text-teal-600 dark:text-teal-400">
                Hermela Kassahun
              </span>
            </h1>


            <p className="mt-8 text-lg text-slate-600 dark:text-gray-300 max-w-xl leading-8">
              I design clean, user-friendly digital experiences and
              build responsive websites using React, Tailwind CSS,
              JavaScript, and Figma.
            </p>


            <div className="mt-10 flex gap-5">

              <a
                href="#projects"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-medium transition"
              >
                View Projects
              </a>


              <a
                href="#contact"
                className="border border-slate-300 dark:border-gray-700 hover:border-teal-600 hover:text-teal-600 dark:text-gray-200 px-8 py-4 rounded-xl font-medium transition"
              >
                Contact Me
              </a>

            </div>

          </div>


          {/* Right Side */}

          <div className="flex justify-center">

            <div className="relative">

              <div className="w-[420px] h-[420px] rounded-full bg-teal-100 dark:bg-teal-900/40 absolute -z-10 top-5 left-5"></div>


              

            </div>

          </div>


        </div>

      </div>
    </section>
  );
};

export default Hero;