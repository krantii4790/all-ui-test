import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-32 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-5xl font-bold mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          {[
            "AI & Data Science Engineer",
            "Java Full Stack Developer",
            "SAP ABAP Learner",
            "Future AI Automation Engineer"
          ].map((item)=>(
            <motion.div
              whileHover={{ scale:1.05 }}
              key={item}
              className="neo rounded-3xl p-8"
            >
              {item}
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}