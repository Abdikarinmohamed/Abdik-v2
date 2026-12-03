"use client";

import { useState } from "react";

type ExperienceRole = {
  title: string;
  date: string;
  location?: string;
  techStack?: string;
  bullets: string[];
};

type ExperienceCompany = {
  id: string;
  company: string;
  roles: ExperienceRole[];
};

const experiences: ExperienceCompany[] = [
  {
    id: "american-express",
    company: "American Express",
    roles: [
      {
        title: "Software Engineer",
        date: "Jan 2025 - Present",
        location: "Phoenix, AZ",
        techStack:
          "Java · React · Python · Cassandra · REST APIs · AI Agents · Distributed Systems",
        bullets: [
          "Engineered Java Spring Boot REST APIs powering Amex Offers’ ChatGPT integration, enabling Card Members to discover and enroll in personalized offers through natural language, available to a U.S. portfolio of 48M+ cards.",
          "Developed Java Spring Boot APIs automating audience segmentation across internal targeting and campaign management platforms, enabling automated and semi-automated targeting for approximately 85% of offer flows and reducing average campaign setup time from 8 days to 3.",
          "Implemented complex segmentation business logic and CouchDB persistence to validate targeting criteria, manage audience configurations, and maintain campaign lifecycle states across automated and semi-automated workflows.",
          "Built Java Spring Boot orchestration services to generate and validate segmentation payloads for a downstream targeting engine, manage campaign state transitions, and enforce controlled resubmission to prevent duplicate processing and maintain data consistency across distributed services.",
          "Engineered scalable Java backend services and REST APIs for the Amex Offers Partner Layer (AOPL), enabling high-volume integrations with external partners including Rakuten, CDLX, and Krowd through payload validation, transformation, and routing.",
          "Built and enhanced a React-based internal portal that enables product and operations teams to create, configure, review, and publish Amex Offers through complex multi-stage approval workflows.",
          "Developed Python-based data pipelines supporting AI-powered agents that enable natural language interaction with offer data and automate portions of the offer review workflow.",
          "Built and optimized backend processing pipelines handling 500K+ monthly payloads, implementing validation, enrichment, logging, and error handling to improve platform reliability, observability, and data quality across distributed services.",
        ],
      },
      {
        title: "Software Engineering Intern",
        date: "Jun 2024 - Aug 2024",
        location: "Phoenix, AZ",
        bullets: [
          "Developed backend systems for high-volume transaction ingestion pipelines processing merchant payment data at scale.",
          "Built a data ingestion and transformation pipeline using Apache Camel to improve reliability and throughput.",
          "Implemented secure data handling and preprocessing utilities for sensitive financial data.",
        ],
      },
    ],
  },
  {
    id: "target",
    company: "Target",
    roles: [
      {
        title: "Software Engineer Intern",
        date: "Sep 2024 - Dec 2024",
        bullets: [
          "Worked on a large-scale video surveillance platform supporting 8,000+ users and over 180,000 connected cameras.",
          "Created automated regression tests for critical user workflows to improve software quality and release reliability.",
          "Built Cypress end-to-end test automation and integrated testing into CI/CD pipelines.",
          "Partnered with engineers across teams to validate new functionality and identify defects before production releases.",
          "Reduced manual testing effort by expanding automated test coverage across key application features.",
        ],
      },
    ],
  },
  {
    id: "microsoft",
    company: "Microsoft",
    roles: [
      {
        title: "Software Engineer Intern",
        date: "Jun 2023 - Aug 2023",
        location: "Redmond, WA",
        techStack:
          "React · TypeScript · Redux · Material-UI · NLP · Text-to-Speech",
        bullets: [
          "Built an AI-powered conversation simulator using NLP and text-to-speech technologies that enabled individuals with speech impairments to practice real-world conversations in a safe, interactive environment.",
          "Developed a responsive frontend using React, TypeScript, Redux, and Material-UI, enabling customizable AI-driven conversation scenarios such as job interviews, customer service interactions, and everyday conversations.",
          "Designed AI-driven conversation workflows that generated context-aware dialogue to help users improve communication fluency, build confidence, and rehearse real-world interactions before engaging with others.",
          "Presented the application and its technical implementation to Microsoft VP leadership, showcasing the product's accessibility impact, user experience, and AI capabilities.",
        ],
      },
    ],
  },
  {
    id: "sleep-number",
    company: "Sleep Number",
    roles: [
      {
        title: "Data Science Intern",
        date: "Sep 2022 - Apr 2023",
        bullets: [
          "Designed and developed Power BI dashboards analyzing damaged bed deliveries across warehouse and distribution networks.",
          "Built automated reporting pipelines from Excel datasets to provide real-time visibility into damage trends.",
          "Created visualizations identifying whether damages occurred before warehouse departure or after customer delivery.",
          "Delivered warehouse-level and location-level analytics to help operations teams identify root causes and reduce future damage rates.",
          "Developed KPI dashboards enabling leadership to track damage frequency, trends, and operational performance.",
        ],
      },
    ],
  },
];

export default function ExperienceSection() {
  const [activeId, setActiveId] = useState(experiences[0].id);
  const activeExperience =
    experiences.find((experience) => experience.id === activeId) ?? experiences[0];

  return (
    <section id="experience" className="section experience-section">
      <div className="section-heading experience-heading">
        <h2>/ experience</h2>
        <span />
      </div>

      <div className="experience-tabs">
        <div className="experience-tab-list" role="tablist" aria-label="Experience timeline">
          {experiences.map((experience) => (
            <button
              key={experience.id}
              id={`tab-${experience.id}`}
              className={`experience-tab ${
                experience.id === activeId ? "is-active" : ""
              }`}
              type="button"
              role="tab"
              aria-controls="experience-panel"
              aria-selected={experience.id === activeId}
              onClick={() => setActiveId(experience.id)}
            >
              {experience.company}
            </button>
          ))}
        </div>

        <article
          key={activeExperience.id}
          id="experience-panel"
          className="experience-panel"
          role="tabpanel"
          aria-labelledby={`tab-${activeExperience.id}`}
        >
          {activeExperience.roles.map((role) => (
            <div key={`${activeExperience.id}-${role.title}`} className="experience-role">
              <h3>
                {role.title}{" "}
                <span className="experience-company-unit">
                  <span className="experience-at">@</span>{" "}
                  <span className="experience-company">{activeExperience.company}</span>
                </span>
              </h3>
              <p className="experience-meta">
                {role.date}
                {role.location ? ` · ${role.location}` : ""}
              </p>
              {role.techStack ? (
                <p className="experience-tech">
                  <span>Tech:</span> {role.techStack}
                </p>
              ) : null}
              <ul className="experience-list">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
