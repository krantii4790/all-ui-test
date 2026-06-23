import { motion } from "framer-motion";
import { projects } from "../../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-32 px-8"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold mb-20">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{
                y: -10,
                rotate: 1,
                scale: 1.03
              }}
              className="
              bg-gradient-to-br
              from-indigo-500/20
              to-cyan-500/20
              backdrop-blur-xl
              rounded-[40px]
              p-8
              border
              border-white/10
              shadow-[0_20px_60px_rgba(99,102,241,0.25)]
              "
            >
              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="text-cyan-400 mt-4">
                {project.tech}
              </p>

              <p className="text-slate-300 mt-6">
                {project.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}