import React from "react";
import SectionWrapper from "./SectionWrapper";
import GlassCard from "./GlassCard";

const Projects = () => {
    const projects = [
        {
            title: "Real Estate Property Listing System",
            tech: ["Java", "Spring Boot", "JPA", "MySQL", "JWT", "Spring Security"],
            description: "Designed a layered backend architecture with Controller-Service-Repository pattern. Implemented JWT-based authentication, role-based authorization for buyer/seller operations, and built search/filtering APIs with pagination for efficient data handling.",
            role: "CDAC Capstone Project",
        },
        {
            title: "Mini E-Commerce Backend System",
            tech: ["Java", "Spring Boot", "MySQL", "REST APIs"],
            description: "Developed backend services for product, cart, wishlist, and order workflows using REST APIs. Implemented server-side validation, business logic enforcement, and designed database schema for efficient relational mapping with modular services.",
            role: "Personal Project",
        },
    ];

    return (
        <SectionWrapper id="projects">
            <div className="space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        Backend projects showcasing REST API design, authentication, and database modeling with Spring Boot.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <GlassCard key={idx} className="flex flex-col h-full group hover:bg-white/5 border-zinc-800">
                            <div className="mb-4">
                                <span className="text-xs font-bold tracking-wider text-purple-400 uppercase">
                                    {project.role}
                                </span>
                                <h3 className="text-xl font-bold text-white mt-2 group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </h3>
                            </div>

                            <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tech.map((t) => (
                                    <span key={t} className="px-2 py-1 text-xs rounded bg-white/5 text-zinc-300 border border-white/5">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </GlassCard>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Projects;
