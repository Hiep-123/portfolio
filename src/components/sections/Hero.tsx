import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { Github, Code2 } from "lucide-react";

export default function Hero() {
    return (
        <section className="min-h-[85dvh] flex items-center justify-center px-4 py-16 relative overflow-hidden">
            {/* Subtle radial glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,211,238,0.15),transparent_60%)] pointer-events-none" />

            <div className="max-w-5xl mx-auto text-center space-y-10 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src="https://images.unsplash.com/photo-1766021736538-3208f2ad05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBoZWFkc2hvdCUyMGFzaWFufGVufDF8fHx8MTc3NDI1MDk1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Bùi Thanh Hiệp"
                        className="w-44 h-44 md:w-56 md:h-56 mx-auto rounded-full object-cover border-4 border-cyan-500/60 shadow-2xl shadow-cyan-500/30 ring-2 ring-purple-500/40 transition-transform duration-500 hover:scale-105"
                    />
                </motion.div>

                <motion.h1
                    className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    Bùi Thanh Hiệp
                </motion.h1>

                <motion.p
                    className="text-2xl md:text-3xl font-medium text-cyan-400"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                >
                    ReactJS Front-End Developer Intern
                </motion.p>

                <motion.p
                    className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                >
                    Passionate developer crafting modern web experiences with React, TypeScript & Tailwind. Building clean, scalable, and user-focused applications.
                </motion.p>

                <motion.div
                    className="flex flex-nowrap gap-6 justify-center items-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                >
                    <Button
                        size="lg"
                        className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 min-w-[180px]"
                    >
                        <a href="#projects" className="flex items-center">
                            <Code2 className="w-5 h-5 mr-2" />
                            View Projects
                        </a>
                    </Button>

                    <Button
                        size="lg"
                        variant="outline"
                        className="border-2 border-cyan-500/50 hover:bg-cyan-500/10 text-cyan-400 hover:scale-105 transition-all duration-300 min-w-[180px]"
                    >
                        <a href="https://github.com/Hiep-123" target="_blank" rel="noopener noreferrer" className="flex items-center">
                            <Github className="w-5 h-5 mr-2" />
                            GitHub
                        </a>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}