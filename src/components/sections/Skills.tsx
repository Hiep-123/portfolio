import { motion } from "framer-motion";
import { InfiniteSkillsScroll } from "../InfiniteSkillsScroll";

export default function Skills() {
    return (
        <section
            id="skills"
            className="py-20 px-4 bg-transparent"
        >
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-12 text-center text-white tracking-tight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    Technical Skills
                </motion.h2>

                {/* InfiniteSkillsScroll sẽ tự động hiển thị tốt hơn trên nền tối */}
                {/* Nếu component InfiniteSkillsScroll dùng icon/text, bạn có thể thêm class text-cyan-400 hoặc text-purple-400 cho icon */}
                <div className="backdrop-blur-xl bg-black/20 border border-white/10 rounded-3xl shadow-2xl p-6 md:p-10">
                    <InfiniteSkillsScroll />
                </div>
            </div>
        </section>
    );
}