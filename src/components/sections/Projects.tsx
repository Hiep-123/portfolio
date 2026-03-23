import { motion } from "motion/react";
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
        <section id="projects" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-white mt-10">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    className="text-4xl font-bold mb-12 text-center text-gray-900"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Featured Projects
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project} />
                    ))}
                </div>
            </div>
        </section>

    );
}