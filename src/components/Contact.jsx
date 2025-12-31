import { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_vg1o4bb",
        "template_ruwslvb",
        formRef.current,
        "gmg2f83ZTgmp9i17L"
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          formRef.current.reset();
        },
        () => {
          setStatus("❌ Something went wrong. Try again.");
        }
      );
  };

  return (
    <section className="py-20 px-6 bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* LEFT SIDE - INFO */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Let’s Connect</h2>
          <p className="text-gray-400 mb-6">
            I’m open to full-time roles, internships, and AI collaborations.
            Feel free to reach out — I usually respond within 24 hours.
          </p>

          <div className="space-y-3 text-gray-300">
            <p>
              <strong>Name:</strong> Akash Kumar
            </p>
            <p>
              <strong>Role:</strong> AI / ML Engineer
            </p>
            <p>
              <strong>Email:</strong> akashkum71@gmail.com
            </p>
            <p>
              <strong>Location:</strong> India
            </p>
          </div>

          <div className="mt-6 flex gap-4">
            <a
              href="https://github.com/AkashKumar2000"
              target="_blank"
              className="underline text-blue-400"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/akash-bargoti/"
              target="_blank"
              className="underline text-blue-400"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="bg-gray-900 p-8 rounded-xl space-y-4"
        >
          <h3 className="text-2xl font-semibold mb-2">Contact Me</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
          />

          <input
            type="text"
            name="company"
            placeholder="Company / Organization"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded bg-gray-800 border border-gray-700"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded font-semibold transition"
          >
            Send Message
          </button>

          {status && (
            <p className="text-sm text-green-400 text-center mt-2">{status}</p>
          )}
        </form>
      </div>
    </section>
  );
}
