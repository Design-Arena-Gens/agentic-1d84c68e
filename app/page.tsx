'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('about')

  const skills = {
    react: ['React Hooks', 'Redux', 'Context API', 'Next.js', 'React Router', 'Testing Library'],
    angular: ['Angular 15+', 'RxJS', 'NgRx', 'TypeScript', 'Dependency Injection', 'Angular Material'],
    other: ['JavaScript/TypeScript', 'HTML5/CSS3', 'Tailwind CSS', 'Git', 'REST APIs', 'Responsive Design']
  }

  const projects = [
    {
      title: 'E-Commerce Platform',
      tech: 'React, Redux, Node.js',
      description: 'Built a full-featured e-commerce platform with product catalog, shopping cart, and payment integration.',
      year: '2024'
    },
    {
      title: 'Task Management App',
      tech: 'Angular, NgRx, Firebase',
      description: 'Developed a real-time collaborative task management application with drag-and-drop functionality.',
      year: '2023'
    },
    {
      title: 'Dashboard Analytics',
      tech: 'React, Chart.js, TypeScript',
      description: 'Created an interactive dashboard with real-time data visualization and reporting features.',
      year: '2023'
    },
    {
      title: 'Social Media Clone',
      tech: 'Angular, RxJS, MongoDB',
      description: 'Built a social networking platform with posts, comments, likes, and user authentication.',
      year: '2022'
    }
  ]

  const experience = [
    {
      role: 'Frontend Developer',
      company: 'Tech Solutions Inc.',
      period: '2023 - Present',
      description: 'Leading development of enterprise web applications using React and Angular. Mentoring junior developers and establishing best practices.'
    },
    {
      role: 'Junior Frontend Developer',
      company: 'Digital Innovations Co.',
      period: '2022 - 2023',
      description: 'Developed responsive web applications and implemented new features for client projects using React and Angular frameworks.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/80 backdrop-blur-sm z-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold text-white"
            >
              &lt;Developer /&gt;
            </motion.h1>
            <div className="flex gap-6">
              {['about', 'skills', 'projects', 'experience', 'contact'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize transition-colors ${
                    activeTab === tab ? 'text-blue-400' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Frontend Developer
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              3 Years Experience | React & Angular Specialist
            </p>
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                View Projects
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-blue-600 text-blue-400 rounded-lg font-semibold hover:bg-blue-600 hover:text-white transition-colors"
              >
                Contact Me
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">

          {/* About */}
          {activeTab === 'about' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700"
            >
              <h3 className="text-3xl font-bold text-white mb-6">About Me</h3>
              <div className="text-gray-300 space-y-4">
                <p className="text-lg">
                  Passionate Frontend Developer with 3 years of professional experience building modern,
                  responsive web applications. Specialized in React and Angular frameworks with a strong
                  foundation in JavaScript/TypeScript.
                </p>
                <p className="text-lg">
                  I thrive on creating intuitive user interfaces and solving complex problems with clean,
                  maintainable code. My experience spans from startup environments to enterprise applications,
                  giving me a versatile skill set and adaptable approach to development.
                </p>
                <p className="text-lg">
                  Currently focused on performance optimization, accessibility, and modern web development
                  best practices. Always eager to learn new technologies and contribute to innovative projects.
                </p>
              </div>
            </motion.div>
          )}

          {/* Skills */}
          {activeTab === 'skills' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="text-blue-400">⚛️</span> React Ecosystem
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {skills.react.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="bg-slate-700/50 px-4 py-3 rounded-lg text-gray-200 text-center"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="text-red-400">🅰️</span> Angular Ecosystem
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {skills.angular.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="bg-slate-700/50 px-4 py-3 rounded-lg text-gray-200 text-center"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                  <span className="text-purple-400">💻</span> Additional Skills
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {skills.other.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="bg-slate-700/50 px-4 py-3 rounded-lg text-gray-200 text-center"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Projects */}
          {activeTab === 'projects' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {projects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-blue-500 transition-colors"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-2xl font-bold text-white">{project.title}</h4>
                    <span className="text-sm text-gray-400">{project.year}</span>
                  </div>
                  <p className="text-blue-400 mb-3 font-semibold">{project.tech}</p>
                  <p className="text-gray-300">{project.description}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Experience */}
          {activeTab === 'experience' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700"
                >
                  <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-1">{exp.role}</h4>
                      <p className="text-blue-400 font-semibold">{exp.company}</p>
                    </div>
                    <span className="text-gray-400 mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="text-gray-300">{exp.description}</p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Contact */}
          {activeTab === 'contact' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700"
            >
              <h3 className="text-3xl font-bold text-white mb-6">Get In Touch</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2">Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                    placeholder="Your message..."
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Send Message
                </motion.button>
              </div>
              <div className="mt-8 pt-8 border-t border-slate-700">
                <div className="flex justify-center gap-6">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Frontend Developer Portfolio. Built with React & Next.js</p>
        </div>
      </footer>
    </div>
  )
}
