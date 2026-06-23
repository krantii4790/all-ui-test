import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen gradient-bg flex items-center justify-center px-8">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">

        <div>

          <motion.h1
            initial={{ opacity:0,y:50 }}
            animate={{ opacity:1,y:0 }}
            transition={{ duration:.8 }}
            className="text-6xl font-bold leading-tight"
          >
            Engineering
            <span className="text-cyan-400">
              {" "}AI-Powered
            </span>
            <br />
            Digital Experiences
          </motion.h1>

          <motion.p
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:.4 }}
            className="mt-6 text-slate-300 text-xl"
          >
            AI Engineer • Full Stack Developer
            • SAP ABAP Learner
          </motion.p>

          <div className="flex gap-4 mt-10">

            <button className="px-8 py-4 rounded-full bg-indigo-500">
              View Projects
            </button>

            <button className="px-8 py-4 rounded-full glass">
              Resume
            </button>

          </div>
        </div>

        <motion.div
          animate={{
            y:[0,-15,0]
          }}
          transition={{
            repeat:Infinity,
            duration:4
          }}
          className="glass rounded-[40px] p-8"
        >
          <h2 className="text-2xl font-bold">
            Krantikumar Patil
          </h2>

          <p className="mt-4 text-slate-300">
            Building AI, Full Stack &
            Enterprise Applications.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="glass rounded-xl p-4">
              Java
            </div>

            <div className="glass rounded-xl p-4">
              React
            </div>

            <div className="glass rounded-xl p-4">
              AI/ML
            </div>

            <div className="glass rounded-xl p-4">
              SAP
            </div>

          </div>
        </motion.div>

      </div>

    </section>
  );
}