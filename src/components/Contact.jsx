import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { Loader2 } from "lucide-react";

export default function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_vg1o4bb",
        "template_ruwslvb",
        formRef.current,
        "gmg2f83ZTgmp9i17L"
      )
      .then(
        () => {
          setStatus("success");
          formRef.current.reset();
        },
        () => {
          setStatus("error");
        }
      )
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section className="py-20 px-6 bg-gray-950 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
        {/* LEFT SIDE - INFO */}
        <div>
          <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
          <p className="text-gray-400 mb-6">
            I'm open to full-time roles, internships, and AI collaborations.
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
              rel="noopener noreferrer"
              className="underline text-blue-400"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/akash-bargoti/"
              target="_blank"
              rel="noopener noreferrer"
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
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />

          <input
            type="text"
            name="company"
            placeholder="Company / Organization"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Your Message"
            required
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed py-3 rounded font-semibold transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Sending…
              </>
            ) : (
              "Send Message"
            )}
          </button>

          {status === "success" && (
            <p className="text-sm text-green-400 text-center mt-2">
              ✅ Message sent successfully!
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-red-400 text-center mt-2">
              ❌ Something went wrong. Try again.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
