import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/card";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12 text-center text-white tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Card className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-10 items-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="flex-shrink-0"
                >
                  <img
                    src="https://images.unsplash.com/photo-1766021736538-3208f2ad05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBoZWFkc2hvdCUyMGFzaWFufGVufDF8fHx8MTc3NDI1MDk1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Profile"
                    className="w-56 h-56 rounded-3xl object-cover shadow-2xl ring-4 ring-cyan-500/30"
                  />
                </motion.div>

                <div className="space-y-6 text-lg leading-relaxed text-gray-300 flex-1">
                  <p>
                    I'm a final-year student at <span className="text-cyan-400 font-semibold">HUTECH University</span> with
                    a GPA of <span className="text-cyan-400 font-semibold">3.24</span>, specializing in front-end development
                    with a strong focus on modern JavaScript frameworks.
                  </p>
                  <p>
                    My expertise centers around <span className="text-cyan-400 font-semibold">ReactJS</span>, where I build
                    scalable and performant web applications. I'm proficient in <span className="text-cyan-400 font-semibold">JavaScript</span> and <span className="text-cyan-400 font-semibold">TypeScript</span>,
                    with hands-on experience in state management, component architecture, and modern development practices.
                  </p>
                  <p>
                    I'm passionate about writing clean, maintainable code and staying up-to-date with the latest web development trends and best practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}