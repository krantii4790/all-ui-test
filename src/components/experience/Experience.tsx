import { timeline } from "../../data/timeline";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-32 px-8"
    >
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold mb-20">
          Experience Journey
        </h2>

        <div className="relative">

          <div
            className="
            absolute
            left-5
            top-0
            w-1
            h-full
            bg-indigo-500
            "
          />

          {timeline.map((item) => (
            <motion.div
              key={item.title}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              initial={{
                opacity: 0,
                x: 100
              }}
              transition={{
                duration: .7
              }}
              className="
              ml-16
              mb-16
              glass
              rounded-3xl
              p-8
              "
            >
              <h3 className="text-cyan-400">
                {item.year}
              </h3>

              <h4 className="text-2xl font-bold mt-2">
                {item.title}
              </h4>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}