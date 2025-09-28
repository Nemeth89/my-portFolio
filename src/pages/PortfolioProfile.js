import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import Navbar from "../components/Navbar";

import { FaWhatsapp, FaGithub, FaLinkedinIn, FaTwitter, FaFacebook } from "react-icons/fa";
import { DownloadIcon, MessageCircle, Sun, Moon  } from "lucide-react";

export default function PortfolioProfile() {
  const [toSend, setToSend] = useState({
    from_name: "",
    reply_to: "",
    message: "",
  });

  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .send("service_9g02ebo", "template_s5h9eeh", toSend, "VUOAmZpMWSAUOqtXz")
      .then(() => {
        alert("Message sent successfully!");
        setToSend({ from_name: "", reply_to: "", message: "" });
      })
      .catch((err) => {
        console.error("FAILED...", err);
        alert("Failed to send the message.");
      })
      .finally(() => setIsSending(false));
  };

  const handleChange = (e) =>
    setToSend({ ...toSend, [e.target.name]: e.target.value });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white text-3xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="animate-pulse"
        >
          Loading Portfolio...
        </motion.div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      } transition-all duration-500 font-sans relative`}
    >
      {/* Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 left-6 z-50">
        <a
          href="https://wa.me/2347067998650"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-full shadow-xl flex items-center justify-center"
        >
          <FaWhatsapp size={20} />
        </a>
      </div>

      {/* Scroll-to-Contact Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() =>
            document.getElementById("contact")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-xl flex items-center justify-center"
        >
          <MessageCircle size={8} />
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto flex flex-col gap-12 pt-32 px-4 md:px-0">
        {/* Top Bar: Dark Mode Toggle + Download CV */}
<div className="flex justify-between items-center mb-10">
  {/* Dark/Light Mode Toggle */}
  <button
    onClick={() => setDarkMode(!darkMode)}
    className="bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-yellow-400 p-2 rounded-full shadow-md hover:scale-110 transition-transform"
  >
    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
  </button>

  {/* Download CV */}
  <a
    href="/NO.pdf"
    download="Nnaemeka-Onuoha-CV.pdf"
    className="relative group flex items-center justify-center w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-700 text-black dark:text-white shadow-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition"
  >
    <DownloadIcon size={20} />
    <span className="absolute left-full ml-2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity bg-gray-200 dark:bg-gray-800 text-black dark:text-white text-sm px-2 py-1 rounded shadow-lg">
      Download CV
    </span>
  </a>
</div>


        {/* Header */}
        <motion.header
  initial={{ opacity: 0, y: -50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className={`text-center mb-16 ${
    darkMode ? "text-white" : "text-blue-600"
  }`}
>
  <h1 className="text-5xl font-extrabold mb-3 text-orange-400 dark:text-orange-400">
    Hello, I'm Nnaemeka Onuoha
  </h1>
  <p className="text-lg font-light">
    Creative Developer | UI/UX Enthusiast | IT Personnel | Web-Flow Automation
  </p>
</motion.header>


        {/* About Section */}
        <motion.section
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: { opacity: 0, y: 50 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.8, type: "spring" } },
          }}
          className="flex flex-col gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Card className="bg-white/10 backdrop-blur p-6 rounded-2xl shadow-2xl">
              <h2 className="text-2xl font-bold mb-4 text-green-600">About Me</h2>
              <p className="text-base leading-relaxed">
                I craft beautiful and functional digital experiences needed to
                complement the very essence of your web imaginations.
              </p>
            </Card>
          </motion.div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Card className="bg-white/10 backdrop-blur p-6 rounded-2xl shadow-2xl">
              <h2 className="text-2xl font-bold mb-4 text-green-600">Skills</h2>
              <ul className="list-disc list-inside">
                <li>React.js & Next.js</li>
                <li>Framer Motion</li>
                <li>Figma & Adobe XD</li>
                <li>Node.js & Firebase</li>
                <li>Dart/Flutter</li>
                <li>Airtable</li>
                <li>Zapier</li>
                <li>Notion</li>
              </ul>
            </Card>
          </motion.div>
        </motion.section>

        {/* Projects Section */}
        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-orange-600">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div whileHover={{ rotate: -1, scale: 1.03 }} transition={{ type: "spring", stiffness: 150 }}>
              <Card className="bg-white/10 p-4 rounded-xl">
                <h3 className="text-xl font-semibold mb-2 text-green-600">Portfolio Website</h3>
                <p>
                  A responsive portfolio built with React and TailwindCSS showcasing animations
                  and EmailJS integration.
                </p>
              </Card>
            </motion.div>

            <motion.div whileHover={{ rotate: 1, scale: 1.03 }} transition={{ type: "spring", stiffness: 150 }}>
              <Card className="bg-white/10 p-4 rounded-xl">
                <h3 className="text-xl font-semibold mb-2 text-green-600">Expense Tracker App</h3>
                <p>
                  Mobile-friendly app for managing expenses using React Native, Firebase and
                  Recharts.
                </p>
              </Card>
            </motion.div>
          </div>
        </motion.section>

        {/* Contact Section */}
        <motion.section
          id="contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="bg-white/10 backdrop-blur p-8 rounded-2xl shadow-2xl"
        >
          <h2 className="text-3xl font-bold mb-6 text-center text-green-600">
            Contact Me
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              value={toSend.from_name}
              onChange={handleChange}
              className={`p-3 rounded-lg border ${
                darkMode
                  ? "bg-white/20 text-white placeholder-white/70 border-gray-500 focus:border-indigo-400"
                  : "bg-white text-black placeholder-gray-600 border-gray-400 focus:border-indigo-600"
              } transition`}
              required
            />
            <input
              type="email"
              name="reply_to"
              placeholder="Your Email"
              value={toSend.reply_to}
              onChange={handleChange}
              className={`p-3 rounded-lg border ${
                darkMode
                  ? "bg-white/20 text-white placeholder-white/70 border-gray-500 focus:border-indigo-400"
                  : "bg-white text-black placeholder-gray-600 border-gray-400 focus:border-indigo-600"
              } transition`}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={toSend.message}
              onChange={handleChange}
              rows="4"
              className={`p-3 rounded-lg border ${
                darkMode
                  ? "bg-white/20 text-white placeholder-white/70 border-gray-500 focus:border-indigo-400"
                  : "bg-white text-black placeholder-gray-600 border-gray-400 focus:border-indigo-600"
              } transition`}
              required
            />
            <Button
              type="submit"
              disabled={isSending}
              className={`rounded-xl mt-2 transition ${
                darkMode
                  ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                  : "bg-indigo-700 hover:bg-indigo-700 text-white"
              } ${isSending ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {isSending ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </motion.section>

        {/* Footer */}
<footer className={`w-full mt-16 relative py-10 px-6 ${
  darkMode ? "bg-gray-950" : "bg-gray-700"
}`}>
  <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
    
    {/* Social Icons */}
    <div className="flex gap-4">
      <a
        href="https://github.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-black dark:text-white p-3 rounded-full shadow-lg transition transform hover:-translate-y-1"
      >
        <FaGithub size={10} />
      </a>

      <a
        href="https://linkedin.com/in/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition transform hover:-translate-y-1"
      >
        <FaLinkedinIn size={10} />
      </a>
<a
        href="https://facebook.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-400 hover:bg-blue-500 text-white p-3 rounded-full shadow-lg transition transform hover:-translate-y-1"
      >
        <FaFacebook size={10} />
      </a>
      <a
        href="https://twitter.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-blue-400 hover:bg-blue-500 text-white p-3 rounded-full shadow-lg transition transform hover:-translate-y-1"
      >
        <FaTwitter size={10} />
      </a>
    </div>

    {/* Copyright */}
    <div className="text-sm text-gray-600 dark:text-gray-300 text-center md:text-right">
      &copy; {new Date().getFullYear()} Nnaemeka Onuoha. All rights reserved.
    </div>
  </div>
</footer>

      </div>
    </div>
  );
}
