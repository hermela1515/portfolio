import skills from "../data/skills";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-28 bg-slate-50 dark:bg-gray-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="text-teal-600 dark:text-teal-400 font-semibold uppercase tracking-[4px]">
            Skills
          </p>

          <h2 className="text-4xl font-bold mt-3 text-slate-900 dark:text-white">
            Technologies I Use
          </h2>

        </div>


        <div className="grid lg:grid-cols-3 gap-8">

          {skills.map((group) => (

            <div
              key={group.category}
              className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-3 transition-all duration-300"
            >

              <h3 className="text-2xl font-semibold mb-8 text-slate-900 dark:text-white">
                {group.category}
              </h3>


              <div className="space-y-6">

                {group.items.map((skill) => (

                  <div key={skill.name}>

                    <div className="flex justify-between mb-2">

                      <span className="font-medium text-slate-700 dark:text-gray-200">
                        {skill.name}
                      </span>

                      <span className="text-teal-600 dark:text-teal-400 font-semibold">
                        {skill.level}%
                      </span>

                    </div>


                    <div className="w-full bg-slate-200 dark:bg-gray-700 rounded-full h-3">

                      <div
                        style={{
                          width: `${skill.level}%`,
                        }}
                        className="bg-gradient-to-r from-teal-500 to-cyan-500 h-3 rounded-full transition-all duration-700"
                      ></div>

                    </div>


                  </div>

                ))}

              </div>


            </div>

          ))}

        </div>


      </div>
    </section>
  );
};

export default Skills;