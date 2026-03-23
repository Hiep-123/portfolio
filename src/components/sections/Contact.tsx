import { Card, CardContent } from "../ui/card";
import { Mail, Github, Phone, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-20 px-4 bg-transparent">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-12 text-center text-white tracking-tight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    Get In Touch
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Email Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        whileHover={{ y: -6, scale: 1.03 }}
                    >
                        <Card className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-3xl shadow-2xl hover:shadow-cyan-500/20 hover:border-cyan-500/30 transition-all duration-300">
                            <CardContent className="p-6 text-center space-y-4">
                                <div className="inline-flex p-4 bg-cyan-900/40 rounded-2xl shadow-lg shadow-cyan-500/20">
                                    <Mail className="w-8 h-8 text-cyan-400" />
                                </div>
                                <h3 className="font-semibold text-xl text-white">Email</h3>
                                <a
                                    href="mailto:buithanhhiep28@gmail.com"
                                    className="text-gray-300 hover:text-cyan-400 transition-colors block text-lg font-medium"
                                >
                                    buithanhhiep28@gmail.com
                                </a>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* GitHub Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        whileHover={{ y: -6, scale: 1.03 }}
                    >
                        <Card className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-3xl shadow-2xl hover:shadow-purple-500/20 hover:border-purple-500/30 transition-all duration-300">
                            <CardContent className="p-6 text-center space-y-4">
                                <div className="inline-flex p-4 bg-purple-900/40 rounded-2xl shadow-lg shadow-purple-500/20">
                                    <Github className="w-8 h-8 text-purple-400" />
                                </div>
                                <h3 className="font-semibold text-xl text-white">GitHub</h3>
                                <a
                                    href="https://github.com/Hiep-123"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-purple-400 transition-colors flex items-center justify-center gap-2 text-lg font-medium"
                                >
                                    Hiep-123
                                    <ExternalLink className="w-5 h-5" />
                                </a>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Phone Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        whileHover={{ y: -6, scale: 1.03 }}
                    >
                        <Card className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-3xl shadow-2xl hover:shadow-cyan-500/20 hover:border-cyan-500/30 transition-all duration-300">
                            <CardContent className="p-6 text-center space-y-4">
                                <div className="inline-flex p-4 bg-cyan-900/40 rounded-2xl shadow-lg shadow-cyan-500/20">
                                    <Phone className="w-8 h-8 text-cyan-400" />
                                </div>
                                <h3 className="font-semibold text-xl text-white">Phone</h3>
                                <a
                                    href="tel:0347706335"
                                    className="text-gray-300 hover:text-cyan-400 transition-colors block text-lg font-medium"
                                >
                                    0347706335
                                </a>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}