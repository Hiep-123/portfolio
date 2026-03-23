import { motion } from "framer-motion";
import { Card, CardContent } from "../ui/card";
import { Trophy } from "lucide-react";

export default function Achievements() {
    return (
        <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
            <div className="max-w-6xl mx-auto"> {/* Giữ max-w-6xl để rộng rãi */}
                <motion.h2
                    className="text-4xl sm:text-5xl font-bold mb-12 text-center text-gray-900 tracking-tight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    Achievements
                </motion.h2>

                {/* Ảnh chứng chỉ - bỏ khung chứa, để full width tự nhiên */}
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
                        className="w-full h-auto object-contain rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.02] mx-auto"
                    />

                    {/* Caption vẫn giữ để rõ ràng */}
                    <p className="mt-13 text-center text-gray-600 italic text-base sm:text-lg">
                        Chứng chỉ lọt vòng Bán kết – HUTECH IT Got Talent 2025 (AI Track)
                    </p>
                </motion.div>

                {/* Card chi tiết - giữ nguyên */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                >
                    <Card className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border border-indigo-200 shadow-xl hover:shadow-2xl transition-all duration-300">
                        <CardContent className="p-6 sm:p-8 md:p-10">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                                <motion.div
                                    className="p-4 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-lg flex-shrink-0"
                                    whileHover={{ scale: 1.15, rotate: 8 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                                >
                                    <Trophy className="w-12 h-12 text-white" />
                                </motion.div>

                                <div className="flex-1 space-y-3">
                                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                        Lọt vòng Bán kết – IT Got Talent 2025
                                    </h3>
                                    <p className="text-indigo-700 font-medium text-lg">
                                        AI Track | HUTECH University
                                    </p>
                                    <p className="text-gray-700 leading-relaxed">
                                        Dự án:{" "}
                                        <span className="font-semibold text-gray-900">
                                            Hệ thống gợi ý thực phẩm nhận thức sức khỏe (Health-Aware Food Recommendation System)
                                        </span>{" "}
                                        – Mã D31
                                    </p>
                                    <p className="text-gray-600">
                                        Thành viên: Bùi Thanh Hiệp (2280600925 – 22DTHD6), Lê Hữu Lộc, Nguyễn Tấn Mạnh
                                    </p>
                                    <div className="pt-2 flex flex-wrap gap-3">
                                        <span className="inline-flex items-center px-4 py-1.5 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                            Vào vòng Bán kết (Semifinal)
                                        </span>
                                        <span className="inline-flex items-center px-4 py-1.5 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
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