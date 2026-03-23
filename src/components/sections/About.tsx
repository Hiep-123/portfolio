import { motion } from "motion/react";
import { Card, CardContent } from "../ui/card";

export default function About() {
    return (
        <section id="about" className="py-15 px-4 bg-white">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    className="text-4xl font-bold mb-12 text-center text-gray-900"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    About Me
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <Card className="bg-gradient-to-br from-white to-indigo-50 border-indigo-200 shadow-xl">
                        <CardContent className="p-8 md:p-12">
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <motion.div
                                    whileHover={{ scale: 1.05, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className="flex-shrink-0"
                                >
                                    <img
                                        src="https://images.unsplash.com/photo-1766021736538-3208f2ad05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBoZWFkc2hvdCUyMGFzaWFufGVufDF8fHx8MTc3NDI1MDk1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                                        alt="Profile"
                                        className="w-40 h-40 rounded-2xl object-cover shadow-lg border-4 border-white"
                                    />
                                </motion.div>

                                <div className="space-y-6 text-gray-700 flex-1">
                                    <p className="text-lg leading-relaxed">
                                        I'm a final-year student at <span className="text-indigo-600 font-semibold">HUTECH University</span> with
                                        a GPA of <span className="text-indigo-600 font-semibold">3.24</span>, specializing in front-end development
                                        with a strong focus on modern JavaScript frameworks.
                                    </p>
                                    <p className="text-lg leading-relaxed">
                                        My expertise centers around <span className="text-indigo-600 font-semibold">ReactJS</span>, where I build
                                        scalable and performant web applications. I'm proficient in <span className="text-indigo-600 font-semibold">JavaScript</span> and <span className="text-indigo-600 font-semibold">TypeScript</span>,
                                        with hands-on experience in state management, component architecture, and modern development practices.
                                    </p>
                                    <p className="text-lg leading-relaxed">
                                        I'm passionate about writing clean, maintainable code and staying up-to-date with the latest
                                        web development trends and best practices.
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