import React from "react";

export default function Portfolio() {
  return (
    <div className="bg-white text-slate-800">

      {/* NAVBAR */}
      <nav className="w-full fixed top-0 left-0 bg-white shadow-md z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-teal-700">NAFIA V</h1>
          <div className="flex gap-6 font-medium">
            <a href="#about" className="hover:text-teal-600">About</a>
            <a href="#skills" className="hover:text-teal-600">Skills</a>
            <a href="#projects" className="hover:text-teal-600">Projects</a>
            <a href="#education" className="hover:text-teal-600">Education</a>
            <a href="#contact" className="hover:text-teal-600">Contact</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-24 text-center bg-gradient-to-br from-teal-700 to-slate-900 text-white px-6">
        <h1 className="text-6xl font-extrabold">Nafia V</h1>
        <p className="text-xl mt-4 opacity-90">
          MCA Student • Full-Stack Developer • Data Analyst
        </p>
        <div className="flex justify-center gap-10 mt-10 text-4xl">
          
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-5xl mx-auto mt-20 px-6">
        <h2 className="text-4xl font-bold text-teal-700 mb-6">About Me</h2>

        <div className="bg-white border shadow-lg p-10 rounded-2xl">
          <p className="text-lg leading-8 text-slate-700">
            MCA student with strong foundations in Mathematics and modern web technologies.
            Skilled in Python, Java, JavaScript, MySQL, MongoDB and UI designing. Passionate
            about building clean, user-friendly applications and continuously learning new skills.
          </p>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto mt-20 px-6">
        <h2 className="text-4xl font-bold text-teal-700 mb-6">Skills</h2>

        <div className="bg-white border shadow-lg p-10 rounded-2xl">
          <ul className="grid md:grid-cols-2 gap-4 text-lg">
            <li>Python, Java, C</li>
            <li>HTML, CSS, JavaScript, PHP</li>
            <li>MySQL, MongoDB</li>
            <li>Android Development</li>
            <li>UI Design (Canva)</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-5xl mx-auto mt-20 px-6">
        <h2 className="text-4xl font-bold text-teal-700 mb-6">Projects</h2>

        <div className="space-y-6">

          <div className="bg-white border shadow-lg p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold text-slate-800">AI in Mathematics</h3>
            <p className="mt-2 text-lg text-slate-600">
              AI techniques for symbolic computation, theorem proving,
              and ML-based pattern recognition.
            </p>
          </div>

          <div className="bg-white border shadow-lg p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold text-slate-800">Wedding Planner App</h3>
            <p className="mt-2 text-lg text-slate-600">
              A wedding service app for vendor search, bookings, payments,
              and real-time updates.
            </p>
          </div>

        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="max-w-5xl mx-auto mt-20 px-6">
        <h2 className="text-4xl font-bold text-teal-700 mb-6">Education</h2>

        <div className="space-y-6">
          <div className="bg-white border shadow-lg p-8 rounded-2xl">
            <p className="text-xl font-semibold text-slate-800">MCA — RIT Kottayam</p>
            <p className="text-slate-600 text-sm">2024–2026 • CGPA: 6.57</p>
          </div>

          <div className="bg-white border shadow-lg p-8 rounded-2xl">
            <p className="text-xl font-semibold text-slate-800">
              BSc Mathematics — Ambedkar College
            </p>
            <p className="text-slate-600 text-sm">2021–2024 • CGPA: 6.23</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mt-20 p-16 bg-slate-900 text-white text-center">
        <h2 className="text-4xl font-bold">Contact</h2>
        <p className="mt-4 text-lg opacity-90">
          Feel free to reach out for collaborations or opportunities.
        </p>

        <div className="mt-6 text-lg">
          <p>📱 +91 8304854017</p>
          <p>✉️ nafiav1996@gmail.com</p>
        </div>
      </section>

    </div>
  );
}
