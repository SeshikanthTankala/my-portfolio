export default function Portfolio() {
  const projects = [
    {
      title: "Network Scanner",
      desc:
        "A cybersecurity web application integrating Google Dorking and Nmap for reconnaissance and vulnerability assessment.",
      tech: "PHP, HTML, CSS, Apache, Nmap, cURL",
    },
    {
      title: "Event Hub",
      desc:
        "A full-stack event management platform with organizer, attendee, and admin modules.",
      tech: "Django, Python, MySQL, HTML, CSS, JavaScript",
    },
    {
      title: "Online Bidding System",
      desc:
        "A secure auction platform supporting real-time bidding and product listings.",
      tech: "PHP, MySQL, HTML, CSS, JavaScript",
    },
    {
      title: "Fitness Awareness Website",
      desc:
        "A responsive fitness website that generates personalized workout and diet plans.",
      tech: "Python, HTML, CSS, JavaScript",
    },
  ];

  const skills = [
    "UI/UX Design",
    "Wireframing",
    "Prototyping",
    "Design Thinking",
    "Responsive Design",
    "HTML5",
    "CSS3",
    "JavaScript",
    "Java",
    "SQL",
    "Git",
    "Figma (Learning)",
  ];

  const certifications = [
    "PCAP – Programming Essentials in Python",
    "CLA – Programming Essentials in C",
    "NPTEL – Cloud Computing",
    "NPTEL – Data Analytics with Python",
    "Complete Data Science Professional Certificate",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">Seshikanth Tankala</h1>
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-blue-600">About</a>
            <a href="#skills" className="hover:text-blue-600">Skills</a>
            <a href="#projects" className="hover:text-blue-600">Projects</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <p className="text-blue-600 font-semibold mb-3">Aspiring UI/UX Designer</p>
        <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
          Designing intuitive digital experiences with a strong technical foundation.
        </h2>
        <p className="mt-6 text-lg text-slate-600 max-w-3xl leading-8">
          I am an Information Technology graduate with a strong foundation in full-stack
          development and a growing passion for UI/UX design. I enjoy creating
          user-centered interfaces that combine clean visual design with functional,
          scalable solutions.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="/seshikanth_tankala_resume.pdf"
            className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-2xl border border-slate-300 font-medium hover:border-blue-600 hover:text-blue-600 transition"
          >
            Contact Me
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-6">About Me</h3>
        <div className="bg-slate-50 rounded-3xl p-8 shadow-sm">
          <p className="text-slate-700 leading-8">
            My background in Java, databases, and full-stack development helps me
            understand how products are built end-to-end. This technical perspective
            allows me to design interfaces that are not only visually appealing but
            also practical, scalable, and user-friendly.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-8">Skills</h3>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-8">Selected Projects</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="p-6 rounded-3xl border border-slate-200 hover:shadow-lg transition"
            >
              <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
              <p className="text-slate-600 leading-7">{project.desc}</p>
              <p className="mt-4 text-sm text-blue-600 font-medium">{project.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-8">Certifications</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {certifications.map((cert) => (
            <div key={cert} className="p-5 rounded-2xl bg-slate-50">
              {cert}
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold mb-8">Education</h3>
        <div className="p-8 rounded-3xl border border-slate-200">
          <h4 className="text-xl font-semibold">
            B.Tech in Information Technology
          </h4>
          <p className="text-slate-600 mt-2">
            Maharaj Vijayaram Gajapathi Raj College of Engineering
          </p>
          <p className="text-slate-500 mt-1">2021 – 2025 | Vizianagaram, Andhra Pradesh</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-blue-600 text-white rounded-3xl p-10">
          <h3 className="text-3xl font-bold mb-4">Let's Connect</h3>
          <p className="text-blue-100 mb-6 max-w-2xl">
            I am actively seeking UI/UX Designer opportunities where I can combine
            design thinking and technical skills to create impactful digital products.
          </p>
          <div className="space-y-2 text-blue-50">
            <p>Email: chanduseshi@gmail.com</p>
            <p>Phone: +91 6371547150</p>
            <p>Location: Vizianagaram, Andhra Pradesh, India</p>
            <p>
              LinkedIn: linkedin.com/in/seshikanth-tankala
            </p>
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-slate-500 text-sm">
        © 2026 Seshikanth Tankala. All rights reserved.
      </footer>
    </div>
  );
}
