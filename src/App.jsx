import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { SiMysql, SiExpress } from "react-icons/si";

function App() {
  const skills = [
    { icon: <FaReact size={46} />, name: "React" },
    { icon: <FaNodeJs size={46} />, name: "Node.js" },
    { icon: <SiExpress size={46} />, name: "Express" },
    { icon: <SiMysql size={46} />, name: "MySQL" },
    { icon: <FaDocker size={46} />, name: "Docker" },
    { icon: <FaAws size={46} />, name: "AWS" },
    { icon: <FaGithub size={46} />, name: "GitHub" },
  ];

 const projects = [
  {
    name: "Discipline Tracker PWA",
    image: "/assets/discipline.png",
    desc: "A productivity-focused Progressive Web App for tracking daily habits, streaks, levels, badges, punishment reminders, Firebase push notifications and Firestore cloud sync.",
    tech: "React • Firebase • Firestore • FCM • PWA • Vercel",
    github: "https://github.com/Saieswar667/discipline-tracker",
    live: "https://discipline-tracker-sooty.vercel.app",
  },
  {
    name: "TaskFlow",
    image: "/assets/taskflow.png",
    desc: "Real-time Kanban task management app with drag-and-drop cards, Socket.IO live updates, JWT authentication, role-based access and MySQL database.",
    tech: "React • Node.js • MySQL • Socket.IO • JWT",
    github: "https://github.com/Saieswar667/azentrix-fullstack-task2",
    live: "https://azentrix-fullstack-task2.vercel.app",
  },
  {
    name: "Haett Partner Portal",
    image: "/assets/haett.png",
    desc: "Affiliate partner platform with partner applications, admin review flow, JWT authentication, Docker containerization, AWS EC2 deployment and GitHub Actions CI/CD.",
    tech: "React • Express • SQLite • Docker • AWS EC2",
    github: "https://github.com/Saieswar667/haett-partner-app",
    live: "#",
  },
  {
    name: "Personal Budget Tracker",
    image: "/assets/budget.png",
    desc: "Budget tracking dashboard to manage income and expenses with category-wise breakdown, Chart.js visualization and localStorage persistence.",
    tech: "React • Tailwind • Chart.js • localStorage",
    github: "https://github.com/Saieswar667/azentrix-fullstack-task1",
    live: "https://azentrix-fullstack-task1.vercel.app",
  },
];

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white overflow-hidden">
      <nav className="fixed top-0 left-0 w-full z-50 px-8 md:px-16 py-5 flex justify-between items-center bg-black/70 backdrop-blur-md border-b border-white/10">
        <h1 className="text-2xl font-black text-[#f5c400]">Chaitanya.</h1>

        <div className="hidden md:flex gap-8 font-bold text-sm">
          <a href="#home" className="hover:text-[#f5c400]">Home</a>
          <a href="#about" className="hover:text-[#f5c400]">About</a>
          <a href="#projects" className="hover:text-[#f5c400]">Projects</a>
          <a href="#contact" className="hover:text-[#f5c400]">Contact</a>
        </div>
      </nav>

      <div className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-5">
        <a href="https://github.com/Saieswar667" target="_blank" className="bg-[#f5c400] text-black p-3 rounded-full"><FaGithub /></a>
        <a href="https://linkedin.com/in/chaitanya30667" target="_blank" className="bg-[#f5c400] text-black p-3 rounded-full"><FaLinkedin /></a>
        <a href="mailto:chaitur08@gmail.com" className="bg-[#f5c400] text-black p-3 rounded-full"><FaEnvelope /></a>
      </div>

      <section id="home" className="min-h-screen px-8 md:px-20 pt-28 flex items-center relative overflow-hidden">
        <motion.h1
          initial={{ x: "-120%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.1 }}
          className="absolute top-28 left-8 text-[13vw] font-black text-white/5 select-none"
        >
          PORTFOLIO
        </motion.h1>

        <motion.div className="absolute w-72 h-72 bg-[#f5c400]/20 blur-3xl rounded-full right-10 top-28" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 5, repeat: Infinity }} />
        <motion.div className="absolute w-72 h-72 bg-[#f5c400]/10 blur-3xl rounded-full left-20 bottom-20" animate={{ scale: [1.2, 1, 1.2] }} transition={{ duration: 6, repeat: Infinity }} />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -80 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
            <p className="text-[#f5c400] font-bold text-xl mb-3">Hello, I'm</p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              Karri Chaitanya <br /> Sai Eswar Reddy
            </h1>

            <h2 className="mt-5 text-2xl md:text-3xl font-black text-[#f5c400]">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  1200,
                  "AWS Certified",
                  1200,
                  "DevOps Enthusiast",
                  1200,
                ]}
                repeat={Infinity}
              />
            </h2>

            <p className="mt-6 text-gray-300 max-w-xl leading-8">
              I build full-stack web applications with React, Node.js, MySQL,
              Docker and AWS, with a focus on clean UI, secure APIs and
              deployment-ready solutions.
            </p>

            <div className="mt-8 flex gap-4 flex-wrap">
              <a href="/assets/resume.pdf" target="_blank" className="bg-[#f5c400] text-black px-7 py-3 rounded-full font-black">
                Download Resume
              </a>
              <a href="#projects" className="border border-[#f5c400] text-[#f5c400] px-7 py-3 rounded-full font-black">
                View Projects
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }} className="flex justify-center">
            <motion.img
              src="/assets/profile.png"
              alt="profile"
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-[330px] h-[330px] md:w-[420px] md:h-[420px] rounded-[40px] object-cover border-8 border-[#f5c400] shadow-[0_0_60px_rgba(245,196,0,0.4)]"
            />
          </motion.div>
        </div>
      </section>

      <section id="about" className="bg-black px-8 py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -80 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-5xl font-black text-[#f5c400] mb-6">About Me</h2>
            <p className="text-gray-300 text-lg leading-8">
              I am a Computer Science graduate from KL University with a CGPA of 9.2.
              During my internship at Azentrix Digital Services, I independently built
              full-stack applications using React, Node.js, Express.js, MySQL and SQLite.
              My work includes REST APIs, JWT authentication, Socket.IO real-time features,
              Docker-based deployment workflows and AWS cloud exposure.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-5">
            {[["9.2", "CGPA"], ["3+", "Projects"], ["AWS", "Certified"], ["DevOps", "Enthusiast"], ["React", "Frontend"], ["Node.js", "Backend"]].map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.07 }} className="bg-white/10 border border-white/20 rounded-3xl p-6 text-center">
                <h3 className="text-3xl font-black text-[#f5c400]">{item[0]}</h3>
                <p className="mt-2 text-gray-300 font-bold">{item[1]}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-[#f5c400] mb-12">Education</h2>
          {[["2022 - 2026", "KL University", "B.Tech Computer Science Engineering | CGPA: 9.2"], ["2020 - 2022", "Tirumala Junior College", "Intermediate | 91.2%"], ["School", "Sri Chaitanya High School", "High School | GPA: 10"]].map((edu, index) => (
            <motion.div key={index} initial={{ opacity: 0, x: -70 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.2 }} className="border-l-4 border-[#f5c400] pl-8 mb-10">
              <p className="text-[#f5c400] font-black">{edu[0]}</p>
              <h3 className="text-3xl font-black mt-2">{edu[1]}</h3>
              <p className="text-gray-300 mt-2">{edu[2]}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-black text-white py-24 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-[#f5c400] mb-12">Tech Stack</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} whileHover={{ y: -15, scale: 1.08 }} className="bg-white/10 border border-white/20 rounded-3xl p-8 text-center">
                <div className="flex justify-center text-[#f5c400]">{skill.icon}</div>
                <h3 className="mt-4 text-xl font-bold">{skill.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111] px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-[#f5c400] mb-10">Experience</h2>
          <div className="bg-black rounded-3xl p-10 border border-white/10">
            <h3 className="text-3xl font-black text-[#f5c400]">Full Stack Developer Intern</h3>
            <p className="mt-2 font-bold">Azentrix Digital Services | June 2026 - Present</p>
            <ul className="mt-6 space-y-3 text-gray-300">
              <li>• Designed and delivered 4 full-stack projects independently.</li>
              <li>• Built real-time Kanban board using Socket.IO.</li>
              <li>• Implemented JWT authentication and role-based access control.</li>
              <li>• Deployed frontend on Vercel and backend on Render.</li>
              <li>• Worked with MySQL, SQLite, REST APIs, Docker and AWS.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-black px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-[#f5c400] mb-10">DevOps Workflow</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {["GitHub", "GitHub Actions", "Docker Build", "AWS EC2 Deploy"].map((step, index) => (
              <motion.div key={step} whileHover={{ scale: 1.08 }} className="bg-white/10 border border-white/20 rounded-3xl p-8 text-center">
                <h3 className="text-3xl font-black text-[#f5c400]">0{index + 1}</h3>
                <p className="mt-4 font-bold">{step}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="bg-[#111] px-8 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-black text-[#f5c400] mb-10">Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div key={project.name} initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: index * 0.2 }} whileHover={{ y: -15, scale: 1.03 }} className="bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img src={project.image} alt={project.name} className="w-full h-52 object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-black text-[#f5c400]">{project.name}</h3>
                  <p className="text-gray-300 mt-4">{project.desc}</p>
                  <p className="text-[#f5c400] text-sm font-bold mt-4">{project.tech}</p>
                  <div className="flex gap-3 mt-6">
                    <a href={project.github} target="_blank" className="bg-[#f5c400] text-black px-4 py-2 rounded-full font-bold">GitHub</a>
                    <a href={project.live} target="_blank" className="bg-white text-black px-4 py-2 rounded-full font-bold">Live</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-black px-8 py-24 text-center">
        <h2 className="text-5xl font-black text-[#f5c400] mb-6">Let's Connect</h2>
        <p className="text-gray-300 mb-8">Open to Full Stack Developer, Software Engineer and DevOps opportunities.</p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a href="mailto:chaitur08@gmail.com" className="bg-[#f5c400] text-black px-6 py-3 rounded-full font-bold">Email</a>
          <a href="https://linkedin.com/in/chaitanya30667" target="_blank" className="bg-white text-black px-6 py-3 rounded-full font-bold">LinkedIn</a>
          <a href="/assets/resume.pdf" target="_blank" className="border border-[#f5c400] text-[#f5c400] px-6 py-3 rounded-full font-bold">Resume</a>
        </div>
      </section>

      <footer className="bg-[#f5c400] text-black text-center py-6 font-bold">
        © 2026 Karri Chaitanya Sai Eswar Reddy
      </footer>
    </div>
  );
}

export default App;