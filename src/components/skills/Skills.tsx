import { motion } from "framer-motion";

export default function Skills() {

  const skills = [
    "Java",
    "Spring Boot",
    "React",
    "Python",
    "SQL",
    "AI/ML",
    "SAP ABAP"
  ];

  return (
    <section
      id="skills"
      className="py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold mb-16">
          Skills
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          <motion.div
            whileHover={{ scale:1.03 }}
            className="col-span-2 row-span-2 glass rounded-3xl p-10"
          >
            <h3 className="text-3xl font-bold">
              AI & Machine Learning
            </h3>

            <p className="mt-6 text-slate-300">
              Python, ML Models,
              Automation, Prompt Engineering
            </p>
          </motion.div>

          {skills.map((skill)=>(
            <motion.div
              key={skill}
              whileHover={{
                y:-8
              }}
              className="glass rounded-3xl p-8"
            >
              <h4 className="text-xl">
                {skill}
              </h4>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}