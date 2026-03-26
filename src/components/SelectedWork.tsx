"use client";

import React, { useState } from "react";
import ProjectModal from "./ProjectModal";
import { FaJava, FaDatabase } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";

const projects = [
    {
        num: "01",
        title: "Real Estate Property Listing System",
        category: "Backend Development",
        tools: "Java, Spring Boot, JPA, MySQL, JWT, Spring Security",
        icon: SiSpringboot,
        iconColor: "#6DB33F",
        description:
            "Designed a layered backend architecture (Controller-Service-Repository) ensuring separation of concerns and maintainability. Implemented JWT-based authentication with secure token generation and validation for protected REST APIs.",
        fullDescription:
            "CDAC Capstone Project - Designed a comprehensive backend system for real estate property listings using Spring Boot. The application features a clean layered architecture with proper separation of concerns, JWT-based authentication, and role-based authorization for buyer and seller operations. Implemented efficient search and filtering APIs with pagination to handle large datasets.",
        features: [
            "Layered architecture (Controller-Service-Repository pattern)",
            "JWT-based authentication with Spring Security",
            "Role-based authorization (RBAC) for buyer/seller operations",
            "JPA entity modeling with proper relationships and constraints",
            "Search and filtering APIs with pagination support",
            "Input validation and centralized exception handling",
        ],
        color: "#c2a4ff",
    },
    {
        num: "02",
        title: "Mini E-Commerce Backend System",
        category: "Backend Development",
        tools: "Java, Spring Boot, MySQL, REST APIs",
        icon: FaJava,
        iconColor: "#007396",
        description:
            "Developed backend services for product, cart, wishlist, and order workflows using REST APIs. Implemented server-side validation and business logic enforcement for order processing.",
        fullDescription:
            "Personal Project - Built a complete e-commerce backend system with REST APIs for product management, shopping cart, wishlist, and order processing. Designed efficient database schema for relational mapping and implemented modular services enabling easy extension of features like payment and inventory management.",
        features: [
            "REST APIs for product, cart, wishlist, and order management",
            "Server-side validation and business logic enforcement",
            "Efficient database schema design with MySQL",
            "Modular service architecture for easy feature extension",
            "Order processing workflow implementation",
            "Clean code practices with proper error handling",
        ],
        color: "#a87cff",
    },
];

const SelectedWork = () => {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <>
            <ProjectModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject || projects[0]}
            />
            <section
                id="work"
                style={{
                    padding: "120px 0",
                    position: "relative",
                }}
            >
            <div className="section-container">
                {/* Section heading */}
                <h2
                    style={{
                        fontSize: "clamp(48px, 8vw, 100px)",
                        fontWeight: 800,
                        lineHeight: 1,
                        marginBottom: "80px",
                        textTransform: "uppercase",
                        letterSpacing: "-2px",
                    }}
                >
                    My{" "}
                    <span style={{ color: "var(--accent)" }}>Work</span>
                </h2>

                {/* Projects - 3 column horizontal stacked */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "1px",
                        background: "var(--border)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        overflow: "hidden",
                    }}
                    className="work-grid"
                >
                    {projects.map((project, idx) => (
                        <div
                            key={idx}
                            style={{
                                padding: "36px 32px",
                                background: "linear-gradient(135deg, rgba(194, 164, 255, 0.03) 0%, rgba(168, 124, 255, 0.05) 100%)",
                                position: "relative",
                                transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                                cursor: "pointer",
                                borderRadius: "8px",
                                overflow: "hidden",
                            }}
                            onClick={() => setSelectedProject(project)}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "linear-gradient(135deg, rgba(194, 164, 255, 0.1) 0%, rgba(168, 124, 255, 0.15) 100%)";
                                e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                                e.currentTarget.style.boxShadow = "0 20px 40px rgba(194, 164, 255, 0.2)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "linear-gradient(135deg, rgba(194, 164, 255, 0.03) 0%, rgba(168, 124, 255, 0.05) 100%)";
                                e.currentTarget.style.transform = "translateY(0) scale(1)";
                                e.currentTarget.style.boxShadow = "none";
                            }}
                        >
                            {/* Gradient overlay on hover */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: "4px",
                                    background: `linear-gradient(90deg, ${project.color}, var(--accent))`,
                                    opacity: 0.6,
                                }}
                            />
                            {/* Number and Icon */}
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "flex-start",
                                    marginBottom: "24px",
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                                    <span
                                        style={{
                                            fontSize: "42px",
                                            fontWeight: 800,
                                            color: "rgba(194, 164, 255, 0.2)",
                                            lineHeight: 1,
                                        }}
                                    >
                                        {project.num}
                                    </span>
                                    <div
                                        style={{
                                            width: "48px",
                                            height: "48px",
                                            borderRadius: "12px",
                                            background: `linear-gradient(135deg, ${project.iconColor}15, ${project.iconColor}25)`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            border: `1px solid ${project.iconColor}30`,
                                            transition: "all 0.3s ease",
                                        }}
                                        className="project-icon"
                                    >
                                        <project.icon
                                            style={{
                                                fontSize: "24px",
                                                color: project.iconColor,
                                            }}
                                        />
                                    </div>
                                </div>
                                <span
                                    style={{
                                        fontSize: "11px",
                                        color: "var(--text-muted)",
                                        letterSpacing: "1.5px",
                                        textTransform: "uppercase",
                                        paddingTop: "8px",
                                    }}
                                >
                                    {project.category}
                                </span>
                            </div>

                            {/* Title */}
                            <h3
                                style={{
                                    fontSize: "18px",
                                    fontWeight: 700,
                                    color: "var(--text)",
                                    marginBottom: "12px",
                                    lineHeight: "1.3",
                                }}
                            >
                                {project.title}
                            </h3>

                            {/* Description */}
                            <p
                                style={{
                                    fontSize: "13px",
                                    color: "var(--text-muted)",
                                    lineHeight: "1.7",
                                    marginBottom: "20px",
                                }}
                            >
                                {project.description}
                            </p>

                            {/* Tools */}
                            <div
                                style={{
                                    borderTop: "1px solid var(--border)",
                                    paddingTop: "16px",
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: "11px",
                                        color: "var(--text-muted)",
                                        letterSpacing: "0.5px",
                                        display: "block",
                                        marginBottom: "6px",
                                        textTransform: "uppercase",
                                        fontWeight: 600,
                                    }}
                                >
                                    Tools and Features
                                </span>
                                <span
                                    style={{
                                        fontSize: "12px",
                                        color: "var(--text-muted)",
                                        opacity: 0.7,
                                    }}
                                >
                                    {project.tools}
                                </span>
                           </div>

                           {/* View Details indicator */}
                           <div
                               style={{
                                   marginTop: "20px",
                                   paddingTop: "16px",
                                   borderTop: "1px solid var(--border)",
                                   display: "flex",
                                   alignItems: "center",
                                   gap: "8px",
                                   fontSize: "12px",
                                   color: "var(--accent)",
                                   fontWeight: 600,
                                   letterSpacing: "0.5px",
                               }}
                           >
                               View Details →
                           </div>
                       </div>
                   ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .work-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 600px) {
                    .work-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
            </section>
        </>
    );
};

export default SelectedWork;
