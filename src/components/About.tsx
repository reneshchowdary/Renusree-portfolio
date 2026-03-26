"use client";

import React, { useState } from "react";

const roles = [
    {
        title: "BACKEND DEVELOPER",
        subtitle: "REST APIs & Spring Boot applications",
        description:
            "Building scalable backend services using Java and Spring Boot. Focused on designing clean REST APIs, implementing secure authentication, and creating maintainable layered architectures for real-world applications.",
        bullets: [
            "REST API design with Spring Boot",
            "JWT-based authentication & authorization",
            "Layered architecture (Controller-Service-Repository)",
            "JPA/Hibernate for data modeling",
        ],
    },
    {
        title: "DATABASE DESIGNER",
        subtitle: "Relational data modeling & optimization",
        description:
            "Designing efficient database schemas for MySQL with proper relationships and constraints. Experience in writing optimized queries, implementing pagination, and ensuring data integrity through validation.",
        bullets: [
            "MySQL database design & normalization",
            "Entity relationships with JPA mappings",
            "Query optimization & indexing",
            "Data validation & business logic",
        ],
    },
    {
        title: "API ARCHITECT",
        subtitle: "Secure & scalable service design",
        description:
            "Creating robust backend APIs with role-based access control, input validation, and centralized exception handling. Building modular services that enable easy feature extension and maintenance.",
        bullets: [
            "Role-based authorization (RBAC)",
            "Input validation & error handling",
            "Pagination & filtering for large datasets",
            "Modular service architecture",
        ],
    },
];

const About = () => {
    const [expanded, setExpanded] = useState<number | null>(0);

    return (
        <section
            id="about"
            style={{
                padding: "120px 0",
                position: "relative",
            }}
        >
            <div className="section-container">
                {/* Large section heading */}
                <h2
                    style={{
                        fontSize: "clamp(48px, 8vw, 100px)",
                        fontWeight: 800,
                        textTransform: "uppercase",
                        letterSpacing: "-2px",
                        lineHeight: 1,
                        color: "var(--text)",
                        marginBottom: "80px",
                    }}
                >
                    WHAT I DO
                </h2>

                {/* Expandable Role Cards */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                    {roles.map((role, idx) => (
                        <div
                            key={idx}
                            style={{
                                borderTop: "1px solid var(--border)",
                                cursor: "pointer",
                            }}
                            onClick={() => setExpanded(expanded === idx ? null : idx)}
                        >
                            {/* Role Header */}
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    padding: "32px 0",
                                    transition: "all 0.3s ease",
                                }}
                                onMouseEnter={(e) => {
                                    const title = e.currentTarget.querySelector(".role-title") as HTMLElement;
                                    if (title) title.style.color = "var(--accent)";
                                }}
                                onMouseLeave={(e) => {
                                    const title = e.currentTarget.querySelector(".role-title") as HTMLElement;
                                    if (title) title.style.color = expanded === idx ? "var(--accent)" : "var(--text)";
                                }}
                            >
                                <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                                    <span
                                        style={{
                                            fontSize: "13px",
                                            color: "var(--text-muted)",
                                            fontWeight: 500,
                                            minWidth: "30px",
                                        }}
                                    >
                                        0{idx + 1}
                                    </span>
                                    <div>
                                        <h3
                                            className="role-title"
                                            style={{
                                                fontSize: "clamp(20px, 3vw, 32px)",
                                                fontWeight: 700,
                                                letterSpacing: "1px",
                                                color: expanded === idx ? "var(--accent)" : "var(--text)",
                                                transition: "color 0.3s ease",
                                                textTransform: "uppercase",
                                            }}
                                        >
                                            {role.title}
                                        </h3>
                                        <p
                                            style={{
                                                fontSize: "13px",
                                                color: "var(--text-muted)",
                                                marginTop: "4px",
                                                letterSpacing: "0.5px",
                                            }}
                                        >
                                            {role.subtitle}
                                        </p>
                                    </div>
                                </div>

                                {/* Toggle Icon */}
                                <div
                                    style={{
                                        width: "36px",
                                        height: "36px",
                                        border: "1px solid var(--border)",
                                        borderRadius: "4px",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "var(--text-muted)",
                                        fontSize: "20px",
                                        flexShrink: 0,
                                        transition: "all 0.3s ease",
                                        background: expanded === idx ? "rgba(194, 164, 255, 0.1)" : "transparent",
                                        borderColor: expanded === idx ? "rgba(194, 164, 255, 0.3)" : "var(--border)",
                                    }}
                                >
                                    {expanded === idx ? "−" : "∨"}
                                </div>
                            </div>

                            {/* Expanded Content */}
                            <div
                                style={{
                                    overflow: "hidden",
                                    maxHeight: expanded === idx ? "500px" : "0px",
                                    transition: "max-height 0.5s ease",
                                    paddingBottom: expanded === idx ? "40px" : "0px",
                                }}
                            >
                                <div
                                    style={{
                                        display: "grid",
                                        gridTemplateColumns: "1fr 1fr",
                                        gap: "40px",
                                        paddingLeft: "54px",
                                    }}
                                    className="about-grid"
                                >
                                    <div>
                                        <p
                                            style={{
                                                color: "var(--text-muted)",
                                                lineHeight: "1.8",
                                                fontSize: "15px",
                                            }}
                                        >
                                            {role.description}
                                        </p>
                                    </div>
                                    <div>
                                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                                            {role.bullets.map((b, i) => (
                                                <li
                                                    key={i}
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "12px",
                                                        fontSize: "14px",
                                                        color: "var(--text)",
                                                    }}
                                                >
                                                    <span
                                                        style={{
                                                            width: "6px",
                                                            height: "6px",
                                                            borderRadius: "50%",
                                                            background: "var(--accent)",
                                                            flexShrink: 0,
                                                        }}
                                                    />
                                                    {b}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Bottom border */}
                    <div style={{ height: "1px", background: "var(--border)" }} />
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .about-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;
