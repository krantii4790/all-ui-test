import { motion } from "framer-motion";

const reviews = [
  {
    name: "Mentor",
    text: "Strong learning mindset and consistency."
  },
  {
    name: "Trainer",
    text: "Excellent Java and problem solving skills."
  },
  {
    name: "Team Member",
    text: "Great collaboration and ownership."
  }
];

export default function Testimonials() {

  return (

    <section className="py-32 px-8">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold mb-16">
          Testimonials
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {reviews.map((review) => (

            <motion.div
              key={review.name}
              whileHover={{
                y: -10
              }}
              className="
                glass
                rounded-3xl
                p-8
              "
            >

              <h3 className="font-bold text-xl">
                {review.name}
              </h3>

              <p className="mt-4 text-slate-300">
                {review.text}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}
