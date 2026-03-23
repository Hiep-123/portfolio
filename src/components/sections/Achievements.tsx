import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/card";
import { Trophy } from "lucide-react";

export default function Achievements() {
    return (
        <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-transparent">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-4xl sm:text-5xl font-bold mb-12 text-center text-white tracking-tight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    Achievements
                </motion.h2>

                <motion.div
                    className="mb-12"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                >
                    <img
                        src="/chungchi.png"
                        alt="Chứng chỉ lọt vòng Bán kết IT Got Talent 2025 - Bùi Thanh Hiệp"
                        className="w-full h-auto object-contain rounded-3xl shadow-2xl transition-transform duration-500 hover:scale-[1.02] mx-auto border border-white/10"
                    />
                    <p className="mt-6 text-center text-white italic text-base sm:text-lg">
                        Chứng chỉ lọt vòng Bán kết – HUTECH IT Got Talent 2025 (AI Track)
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                >
                    <Card className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-3xl shadow-2xl">
                        <CardContent className="p-6 sm:p-8 md:p-10">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                                <motion.div
                                    className="p-4 bg-gradient-to-br from-cyan-600 to-purple-600 rounded-2xl shadow-lg flex-shrink-0 shadow-cyan-500/30"
                                    whileHover={{ scale: 1.15, rotate: 8 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                >
                                    <Trophy className="w-12 h-12 text-white" />
                                </motion.div>

                                <div className="flex-1 space-y-3">
                                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                                        Lọt vòng Bán kết – IT Got Talent 2025
                                    </h3>
                                    <p className="text-cyan-400 font-medium text-lg">
                                        AI Track | HUTECH University
                                    </p>
                                    <p className="leading-relaxed text-gray-300">
                                        Dự án:{" "}
                                        <span className="font-semibold text-white">
                                            Hệ thống gợi ý thực phẩm nhận thức sức khỏe (Health-Aware Food Recommendation System)
                                        </span>{" "}
                                        – Mã D31
                                    </p>
                                    <p className="text-gray-300">
                                        Thành viên: Bùi Thanh Hiệp (2280600925 – 22DTHD6), Lê Hữu Lộc, Nguyễn Tấn Mạnh
                                    </p>
                                    <div className="pt-2 flex flex-wrap gap-3">
                                        <span className="inline-flex items-center px-4 py-1.5 bg-green-900/50 text-green-300 rounded-full text-sm backdrop-blur-sm border border-green-500/30">
                                            Vào vòng Bán kết (Semifinal)
                                        </span>
                                        <span className="inline-flex items-center px-4 py-1.5 bg-cyan-900/50 text-cyan-300 rounded-full text-sm backdrop-blur-sm border border-cyan-500/30">
                                            Top Semifinalist
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </section>
    );
}