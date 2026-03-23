import { motion } from "motion/react";
import { InfiniteSkillsScroll } from "../InfiniteSkillsScroll";

export default function Skills() {
    return (
        <section id="skills" className="py-20 px-4 bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    className="text-4xl font-bold mb-8 text-center text-gray-900"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Technical Skills
                </motion.h2>
                <InfiniteSkillsScroll />
            </div>
        </section>
    );
}