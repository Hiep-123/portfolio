import { motion } from "motion/react";
import { Code2, FileCode, Box, Palette, Wind, Component, Database, GitBranch } from "lucide-react";

const skillsData = [
  { name: "ReactJS", icon: Component },
  { name: "JavaScript", icon: FileCode },
  { name: "TypeScript", icon: Code2 },
  { name: "HTML5", icon: Box },
  { name: "CSS3", icon: Palette },
  { name: "TailwindCSS", icon: Wind },
  { name: "Bootstrap", icon: Component },
  { name: "REST API", icon: Database },
  { name: "Git", icon: GitBranch },
];

export function InfiniteSkillsScroll() {
  const duplicatedSkills = [...skillsData, ...skillsData, ...skillsData];

  return (
    <div className="relative overflow-hidden py-12">
      <motion.div
        className="flex gap-8"
        animate={{
          x: [0, -33.333 + "%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 20,
            ease: "linear",
          },
        }}
        whileHover={{ animationPlayState: "paused" }}
      >
        {duplicatedSkills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={index}
              className="flex items-center gap-3 px-6 py-4 bg-white rounded-xl shadow-md border border-gray-200 whitespace-nowrap"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <Icon className="w-6 h-6 text-indigo-600" />
              <span className="text-lg font-semibold text-gray-800">{skill.name}</span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
