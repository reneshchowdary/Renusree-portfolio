import React from "react";
import {
    SiSpringboot,
    SiSpring,
    SiMysql,
    SiMongodb,
    SiPostman,
    SiGit,
    SiGithub,
    SiIntellijidea,
    SiHibernate
} from "react-icons/si";
import { FaDatabase, FaServer, FaCode, FaLock, FaCog, FaJava } from "react-icons/fa";

const techGroups = [
    {
        category: "Languages",
        items: [
            { name: "Java", icon: FaJava, color: "#007396" },
            { name: "SQL", icon: FaDatabase, color: "#4479A1" },
            { name: "C++", icon: FaCode, color: "#00599C" },
            { name: "Python", icon: FaCode, color: "#3776AB" },
        ],
    },
    {
        category: "Backend",
        items: [
            { name: "Spring Boot", icon: SiSpringboot, color: "#6DB33F" },
            { name: "Spring MVC", icon: SiSpring, color: "#6DB33F" },
            { name: "Hibernate", icon: SiHibernate, color: "#59666C" },
            { name: "JDBC", icon: FaDatabase, color: "#007396" },
            { name: "REST APIs", icon: FaServer, color: "#FF6B6B" },
            { name: "JWT Auth", icon: FaLock, color: "#000000" },
        ],
    },
    {
        category: "Databases",
        items: [
            { name: "MySQL", icon: SiMysql, color: "#4479A1" },
            { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
            { name: "JPA", icon: FaDatabase, color: "#59666C" },
        ],
    },
    {
        category: "Tools",
        items: [
            { name: "Git", icon: SiGit, color: "#F05032" },
            { name: "GitHub", icon: SiGithub, color: "#181717" },
            { name: "Postman", icon: SiPostman, color: "#FF6C37" },
            { name: "IntelliJ", icon: SiIntellijidea, color: "#000000" },
        ],
    },
];

const Skills = () => {
    return (
        <section
            id="skills"
            style={{
                padding: "120px 0",
                position: "relative",
                background: "radial-gradient(ellipse at center, rgba(168, 124, 255, 0.08) 0%, transparent 70%)",
            }}
        >
            <div className="section-container">
                {/* Section heading */}
                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "80px",
                    }}
                >
                    <p
                        style={{
                            fontSize: "12px",
                            letterSpacing: "3px",
                            color: "var(--accent)",
                            textTransform: "uppercase",
                            marginBottom: "16px",
                            fontWeight: 500,
                        }}
                    >
                        Technical Stack
                    </p>
                    <h2
                        style={{
                            fontSize: "clamp(36px, 6vw, 72px)",
                            fontWeight: 800,
                            textTransform: "uppercase",
                            letterSpacing: "-2px",
                            lineHeight: 1,
                        }}
                    >
                        TOOLS & TECH
                    </h2>
                </div>

                {/* Tech groups */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "48px",
                    }}
                    className="skills-grid"
                >
                    {techGroups.map((group, gIdx) => (
                        <div key={gIdx}>
                            <h4
                                style={{
                                    fontSize: "11px",
                                    letterSpacing: "2px",
                                    textTransform: "uppercase",
                                    color: "var(--accent)",
                                    marginBottom: "24px",
                                    fontWeight: 600,
                                }}
                            >
                                {group.category}
                            </h4>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "repeat(2, 1fr)",
                                    gap: "12px",
                                }}
                            >
                                {group.items.map((item, iIdx) => (
                                    <div
                                        key={iIdx}
                                        style={{
                                            padding: "16px 12px",
                                            borderRadius: "10px",
                                            border: "1px solid var(--border)",
                                            background: "rgba(194, 164, 255, 0.03)",
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "center",
                                            gap: "8px",
                                            transition: "all 0.3s ease",
                                            cursor: "default",
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.background = "rgba(194, 164, 255, 0.1)";
                                            e.currentTarget.style.borderColor = "rgba(194, 164, 255, 0.3)";
                                            e.currentTarget.style.transform = "translateY(-8px) scale(1.05)";
                                            e.currentTarget.style.boxShadow = "0 12px 24px rgba(194, 164, 255, 0.2)";
                                            const icon = e.currentTarget.querySelector('span:first-child') as HTMLElement;
                                            if (icon) {
                                                icon.style.transform = "scale(1.2) rotate(5deg)";
                                            }
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.background = "rgba(194, 164, 255, 0.03)";
                                            e.currentTarget.style.borderColor = "var(--border)";
                                            e.currentTarget.style.transform = "translateY(0) scale(1)";
                                            e.currentTarget.style.boxShadow = "none";
                                            const icon = e.currentTarget.querySelector('span:first-child') as HTMLElement;
                                            if (icon) {
                                                icon.style.transform = "scale(1) rotate(0deg)";
                                            }
                                        }}
                                    >
                                        <span
                                            style={{
                                                fontSize: "32px",
                                                color: item.color,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                transition: "all 0.3s ease",
                                            }}
                                        >
                                            <item.icon />
                                        </span>
                                        <span
                                            style={{
                                                fontSize: "11px",
                                                color: "var(--text-muted)",
                                                fontWeight: 500,
                                                letterSpacing: "0.3px",
                                                textAlign: "center",
                                            }}
                                        >
                                            {item.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Skills marquee */}
                <div
                    style={{
                        marginTop: "80px",
                        overflow: "hidden",
                        position: "relative",
                    }}
                >
                    <div style={{ display: "flex", gap: "0" }}>
                        <div
                            className="animate-marquee"
                            style={{
                                display: "flex",
                                gap: "0",
                                flexShrink: 0,
                                whiteSpace: "nowrap",
                            }}
                        >
                            {[
                                "Java",
                                "Spring Boot",
                                "REST APIs",
                                "MySQL",
                                "Hibernate",
                                "JPA",
                                "JDBC",
                                "JWT Auth",
                                "Spring Security",
                                "Git",
                                "Postman",
                                "OOP",
                                "Data Structures",
                                "Algorithms",
                                "DB Design",
                                "Java",
                                "Spring Boot",
                                "REST APIs",
                                "MySQL",
                                "Hibernate",
                                "JPA",
                                "JDBC",
                                "JWT Auth",
                                "Spring Security",
                                "Git",
                                "Postman",
                                "OOP",
                                "Data Structures",
                                "Algorithms",
                                "DB Design",
                            ].map((item, i) => (
                                <span
                                    key={i}
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        padding: "0 32px",
                                        fontSize: "13px",
                                        fontWeight: 500,
                                        color: i % 3 === 0 ? "var(--accent)" : "var(--text-muted)",
                                        letterSpacing: "1px",
                                        textTransform: "uppercase",
                                        borderRight: "1px solid var(--border)",
                                        height: "48px",
                                    }}
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 900px) {
                    .skills-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
                @media (max-width: 500px) {
                    .skills-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Skills;
