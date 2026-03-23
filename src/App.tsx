import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import Achievements from "./components/sections/Achievements";
import Contact from "./components/sections/Contact";

function App() {
  const projects = [
    {
      title: "Car Rental Management System",
      description:
        "A comprehensive web application for managing car rental operations, including booking, inventory, and user management.",
      techStack: ["ReactJS", "TypeScript", "TailwindCSS", "REST API"],
      imageUrl: "https://images.unsplash.com/photo-1699423957878-bff709d3dd4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjByZW50YWwlMjBkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc0MjUwOTUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
      demoUrl: "#",
      githubUrl: "https://github.com/Hiep-123/DoAn",
    },
    {
      title: "Realtime Tracking Web Application",
      description:
        "Real-time location tracking system with live map updates, WebSocket integration, and user notifications.",
      techStack: ["ReactJS", "JavaScript", "Bootstrap", "REST API", "WebSocket"],
      imageUrl: "https://images.unsplash.com/photo-1586449480584-34302e933441?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsLXRpbWUlMjB0cmFja2luZyUyMG1hcCUyMGFwcGxpY2F0aW9ufGVufDF8fHx8MTc3NDI1MDk1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      demoUrl: "#",
      githubUrl: "https://github.com/Hiep-123/chat-real-time",
    },
  ];

  return (
    <div className="
      min-h-screen 
      bg-gradient-to-br from-gray-950 via-gray-900 to-indigo-950/60 
      text-gray-100 
      transition-colors duration-300
    ">
      <Hero />
      <About />
      <Projects projects={projects} />
      <Skills />
      <Achievements />
      <Contact />
    </div>
  );
}

export default App;