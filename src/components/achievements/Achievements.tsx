import { motion } from "framer-motion";

const stats = [
  {
    value: "10+",
    label: "Projects"
  },
  {
    value: "15+",
    label: "Technologies"
  },
  {
    value: "500+",
    label: "Learning Hours"
  },
  {
    value: "5+",
    label: "GitHub Repositories"
  }
];

export default function Achievements() {
  return (
    <section className="py-40 px-8">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-7xl font-bold mb-20">
          Achievements
        </h2>

        <div className="grid md:grid-cols-4 gap-10">

          {stats.map((item) => (

            <motion.div
              key={item.label}
              whileHover={{ y: -10 }}
            >
              <h3 className="text-6xl font-bold text-cyan-400">
                {item.value}
              </h3>

              <p className="mt-4 text-slate-400">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}