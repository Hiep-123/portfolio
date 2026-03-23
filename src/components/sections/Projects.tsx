import { motion } from "framer-motion";
import { ProjectCard } from "../ProjectCard";

type Project = {
    title: string;
    description: string;
    techStack: string[];
    imageUrl: string;
    demoUrl: string;
    githubUrl: string;
};

export default function Projects({ projects }: { projects: Project[] }) {
    return (
        <section id="projects" className="py-20 px-4 bg-transparent">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-4xl md:text-5xl font-bold mb-12 text-center text-white tracking-tight"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    Featured Projects
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: index * 0.2 }}
                        >
                            <ProjectCard {...project} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}