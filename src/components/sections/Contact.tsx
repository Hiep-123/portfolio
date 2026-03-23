import { Card, CardContent } from "../ui/card";
import { Mail, Github, Phone, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function Contact() {
    return (
        <section id="contact" className="py-20 px-4 bg-white">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    className="text-4xl font-bold mb-12 text-center text-gray-900"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Get In Touch
                </motion.h2>
                <div className="grid md:grid-cols-3 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        whileHover={{ y: -4 }}
                    >
                        <Card className="bg-white border-indigo-200 hover:border-indigo-400 transition-all shadow-md hover:shadow-xl">
                            <CardContent className="p-6 text-center space-y-3">
                                <div className="inline-flex p-3 bg-indigo-100 rounded-xl">
                                    <Mail className="w-6 h-6 text-indigo-600" />
                                </div>
                                <h3 className="font-semibold text-lg text-gray-900">Email</h3>
                                <a
                                    href="#"
                                    className="text-gray-600 hover:text-indigo-600 transition-colors block"
                                >
                                    buithanhhiep28@gmail.com
                                </a>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        whileHover={{ y: -4 }}
                    >
                        <Card className="bg-white border-indigo-200 hover:border-indigo-400 transition-all shadow-md hover:shadow-xl">
                            <CardContent className="p-6 text-center space-y-3">
                                <div className="inline-flex p-3 bg-indigo-100 rounded-xl">
                                    <Github className="w-6 h-6 text-indigo-600" />
                                </div>
                                <h3 className="font-semibold text-lg text-gray-900">GitHub</h3>
                                <a
                                    href="https://github.com/Hiep-123"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 hover:text-indigo-600 transition-colors flex items-center justify-center gap-1"
                                >
                                    Hiep-123
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        whileHover={{ y: -4 }}
                    >
                        <Card className="bg-white border-indigo-200 hover:border-indigo-400 transition-all shadow-md hover:shadow-xl">
                            <CardContent className="p-6 text-center space-y-3">
                                <div className="inline-flex p-3 bg-indigo-100 rounded-xl">
                                    <Phone className="w-6 h-6 text-indigo-600" />
                                </div>
                                <h3 className="font-semibold text-lg text-gray-900">Phone</h3>
                                <a
                                    href="#"
                                    className="text-gray-600 hover:text-indigo-600 transition-colors block"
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