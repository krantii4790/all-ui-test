export default function Contact() {

  return (

    <section
      id="contact"
      className="py-32 px-8 bg-white text-black"
    >

      <div className="max-w-5xl mx-auto">

        <h2
          className="
          text-7xl
          font-black
          uppercase
          border-b-8
          border-black
          pb-6
          "
        >
          Contact Me
        </h2>

        <form className="mt-12 space-y-6">

          <input
            placeholder="Name"
            className="
            w-full
            border-4
            border-black
            p-5
            "
          />

          <input
            placeholder="Email"
            className="
            w-full
            border-4
            border-black
            p-5
            "
          />

          <textarea
            rows={5}
            placeholder="Message"
            className="
            w-full
            border-4
            border-black
            p-5
            "
          />

          <button
            className="
            border-4
            border-black
            px-10
            py-4
            font-bold
            hover:translate-x-2
            transition
            "
          >
            SEND MESSAGE
          </button>

        </form>

      </div>

    </section>
  );
}