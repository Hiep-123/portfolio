import { motion } from "motion/react";
import { Button } from "../ui/button";
import { Github, Code2 } from "lucide-react";

export default function Hero() {
    return (
        <section className="min-h-[80vh] flex items-center justify-center px-4 py-10">
            <div className="max-w-4xl mx-auto text-center space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-4"
                >
                    <motion.div
                        className="inline-block"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        <img
                            src="https://images.unsplash.com/photo-1766021736538-3208f2ad05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBoZWFkc2hvdCUyMGFzaWFufGVufDF8fHx8MTc3NDI1MDk1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                            alt="Developer Avatar"
                            className="w-32 h-32 rounded-full object-cover border-4 border-indigo-600 shadow-2xl mb-6 mx-auto"
                        />
                    </motion.div>

                    <motion.h1
                        className="text-6xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent pb-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        Bùi Thanh Hiệp
                    </motion.h1>

                    <motion.p
                        className="text-2xl text-indigo-600 font-semibold"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                    >
                        ReactJS Front End Developer Intern
                    </motion.p>
                </motion.div>

                <motion.p
                    className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    Passionate developer crafting modern web experiences with React.
                    Building clean, efficient, and user-focused applications.
                </motion.p>

                <motion.div
                    className="flex gap-4 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                >
                    <Button
                        size="lg"
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 shadow-lg hover:shadow-xl transition-all"
                        asChild
                    >
                        <a href="#projects">
                            <Code2 className="w-5 h-5 mr-2" />
                            View Projects
                        </a>
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="border-indigo-300 hover:bg-indigo-50 text-indigo-700 px-9 shadow-md hover:shadow-lg transition-all"
                        asChild
                    >
                        <a href="#contact">
                            <Github className="w-5 h-5 mr-2" />
                            GitHub
                        </a>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}