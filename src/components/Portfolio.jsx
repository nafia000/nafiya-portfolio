
import React from "react";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/" },
  { name: "LinkedIn", url: "https://linkedin.com/" },
  { name: "Instagram", url: "https://instagram.com/" },
];

const projects = [
  {
    id: 1,
    title: "Student Management System",
    description: "A full-stack student management app built using React, Node, and MongoDB.",
    github: "#",
    demo: "#",
    tags: ["React", "Node", "MongoDB"],
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "A beautifully designed personal portfolio website with Tailwind CSS.",
    github: "#",
    demo: "#",
    tags: ["React", "Tailwind"],
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-300 via-pink-200 to-blue-200 text-slate-900">
      
      {/* HEADER */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-purple-800 tracking-wide drop-shadow">
          NAFIA <span className="text-pink-600">V</span>
        </h1>

        <nav className="hidden md:flex gap-6 text-[15px] font-medium">
          <a href="#about" className="hover:text-purple-700">About</a>
          <a href="#projects" className="hover:text-purple-700">Projects</a>
          <a href="#skills" className="hover:text-purple-700">Skills</a>
          <a href="#contact" className="hover:text-purple-700">Contact</a>
        </nav>

        <a
          href="#contact"
          className="px-4 py-2 bg-purple-700 text-white rounded-xl shadow hover:bg-purple-800"
        >
          Contact
        </a>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">

        {/* HERO */}
        <section className="mt-6 bg-white/40 backdrop-blur-lg p-12 rounded-3xl shadow-xl border border-white/40 text-center">
          <div className="flex justify-center">
            <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 shadow-xl text-white flex items-center justify-center text-xl font-bold">
              Photo
            </div>
          </div>

          <h2 className="text-4xl font-extrabold mt-6 text-purple-800">
            Hi, I’m <span className="text-pink-600">Nafia</span> 👋
          </h2>

          <p className="mt-4 text-slate-700 text-lg max-w-2xl mx-auto">
            MCA student passionate about creating beautiful, modern, and responsive websites.
            I love building visually appealing interfaces and clean user experiences.
          </p>

          <div className="flex justify-center gap-4 mt-6">
            <a
              href="#projects"
              className="px-5 py-3 bg-purple-700 text-white rounded-xl shadow hover:bg-purple-800"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-3 border border-purple-400 rounded-xl hover:bg-white/60"
            >
              Contact Me
            </a>
          </div>

          <div className="flex justify-center gap-5 mt-6 text-purple-700 font-medium">
            {socialLinks.map(s => (
              <a key={s.name} href={s.url} target="_blank" className="hover:underline">
                {s.name}
              </a>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mt-14 p-8 bg-white/60 rounded-3xl shadow-md border border-white/60">
          <h3 className="text-2xl font-bold text-purple-800">About Me</h3>

          <p className="mt-3 text-slate-700 text-[15px] leading-relaxed">
            I’m currently pursuing MCA (2024–2026) and have strong interest in web
            development, UI/UX, and modern JavaScript frameworks.  
            I love learning new technologies and creating clean, visually pleasing designs.
          </p>

          <div className="mt-6 grid sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl shadow border border-purple-200">
              <h4 className="font-semibold text-purple-700">Education</h4>
              <p className="text-sm text-slate-600 mt-1">MCA • 2024–2026</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow border border-pink-200">
              <h4 className="font-semibold text-pink-600">Location</h4>
              <p className="text-sm text-slate-600 mt-1">Kerala, India</p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow border border-blue-200">
              <h4 className="font-semibold text-blue-600">Available For</h4>
              <p className="text-sm text-slate-600 mt-1">Internships • Freelance • Projects</p>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mt-14">
          <h3 className="text-2xl font-bold text-purple-800">Projects</h3>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(p => (
              <div
                key={p.id}
                className="bg-white/70 p-6 rounded-2xl shadow-lg border border-white hover:shadow-xl transition"
              >
                <h4 className="text-lg font-bold text-purple-800">{p.title}</h4>
                <p className="text-sm text-slate-600 mt-2">{p.description}</p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {p.tags.map(t => (
                    <span
                      key={t}
                      className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-5">
                  <a className="px-3 py-1 border rounded text-sm" href={p.github}>Code</a>
                  <a className="px-3 py-1 bg-purple-700 text-white rounded text-sm" href={p.demo}>
                    Live
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mt-14 p-8 bg-white/70 rounded-3xl shadow-lg border">
          <h3 className="text-2xl font-bold text-purple-800">Skills</h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
            {[
              "React",
              "JavaScript",
              "Tailwind CSS",
              "HTML & CSS",
              "Node.js",
              "MongoDB",
              "Python",
              "Git",
            ].map(skill => (
              <div
                key={skill}
                className="p-3 bg-white rounded-xl shadow text-center border hover:shadow-md transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-14 p-8 bg-white/70 rounded-3xl shadow-md border">
          <h3 className="text-2xl font-bold text-purple-800">Contact Me</h3>

          <div className="grid md:grid-cols-2 gap-10 mt-6">
            <div>
              <p className="text-slate-700">
                Feel free to get in touch for collaborations, internships, or project ideas!
              </p>

              <ul className="mt-4 text-sm text-slate-700 space-y-2">
                <li><strong>Email:</strong> <span className="text-purple-700">your@email.com</span></li>
                <li><strong>Phone:</strong> +91 98765 43210</li>
              </ul>

              <div className="flex gap-4 mt-4">
                {socialLinks.map(s => (
                  <a
                    key={s.name}
                    href={s.url}
                    className="px-4 py-2 border rounded-xl hover:bg-white"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            <form
              className="space-y-3 bg-white p-6 rounded-xl shadow"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Demo form — add backend to enable submission.");
              }}
            >
              <input className="w-full p-3 border rounded-xl" placeholder="Your Name" />
              <input className="w-full p-3 border rounded-xl" placeholder="Your Email" />
              <textarea className="w-full p-3 border rounded-xl" rows={4} placeholder="Message..." />
              <button className="px-4 py-2 bg-purple-700 text-white rounded-xl shadow">
                Send Message
              </button>
            </form>
          </div>
        </section>

      </main>

      <footer className="text-center py-6 text-sm text-slate-600 mt-10 bg-white/40">
        © {new Date().getFullYear()} Nafia V — Crafted with ❤️ using React & Tailwind
      </footer>

    </div>
  );
}
