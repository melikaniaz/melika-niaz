"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";

export const projects = [
  {
    id: "leadnow-buddy-matching",
    context: "T-Systems Internship · HR Automation",
    title: "LeadNow Buddy Matching Automation",
    description:
      "End-to-end automation of a buddy program for new leaders: bilingual (EN/DE) SharePoint registration forms feed 13 Power Automate flows that build masterlists and send branded confirmations. A Python script scores buddy–leader compatibility and assigns pairs; downstream flows read the results, update SharePoint and send match notifications. Also set up robot (RPA) execution on a VDI, troubleshot Excel COM and sync issues, and wrote the handover documentation.",
    tags: ["Power Automate", "Python", "Pandas", "SharePoint", "RPA", "Excel", "Process Automation"],
  },
  {
    id: "hr-compliance-sync",
    context: "T-Systems Internship · Power Automate",
    title: "HR Solution Roadmap & Compliance Sync",
    description:
      "Power Automate flows that keep an HR solution roadmap and a compliance assessment list in sync: new roadmap items automatically create a linked assessment (status Pending), and later status changes flow back to the roadmap. Fixed field mappings between test and production, debugged lookups and loops, and imported the managed solution into production.",
    tags: ["Power Automate", "SharePoint", "Power Platform", "Data Quality", "Governance"],
  },
  {
    id: "hr-ai-idea-hub",
    context: "T-Systems Internship · Power Apps",
    title: "HR AI Idea Hub",
    description:
      "Power Apps application for collecting and assessing AI ideas in HR. Built multi-screen workflows from idea details through strategy, scope, benefits, assessment and roadmap decision, connected to SharePoint with save/update logic, admin views and an improved UI.",
    tags: ["Power Apps", "SharePoint", "Low-Code", "AI Use Cases"],
  },
  {
    id: "adventureworks-bi",
    title: "AdventureWorks Sales & Customer Insights",
    description:
      "Complete Business Intelligence pipeline on the AdventureWorks sample database: SQL extraction and transformation, a Power BI data model with DAX measures, and sales and customer KPI dashboards.",
    image: "/projects/Aw.png",
    tags: ["SQL", "MySQL", "Power BI", "DAX", "ETL", "Data Modeling", "KPIs"],
    github: "https://github.com/melikaniaz/AdventureWorks-Sales-Insights",
  },
  {
    id: "air-travel-dashboard",
    title: "Air Travel Dashboard",
    description:
      "Identified airlines with the highest number of flights, compared average ticket prices, visualized market share, and highlighted flight networks.",
    image: "/projects/air_travel_dashboard.png",
    tags: ["MySQL", "SQL Views", "Power BI", "Data Visualization"],
    github: "https://github.com/melikaniaz/-Air-Travel-Dashboard",
  },
  {
    id: "pharma-atc-kpi",
    title: "Pharma ATC Portfolio & KPI Dashboard",
    description:
      "Power BI dashboard on a 6-year pharmaceutical sales dataset (2014–2019, ATC level), tracking total sales, YoY growth, portfolio coverage, and ATC market share to support portfolio decisions in a life-science context.",
    image: "/projects/pharma.png",
    tags: ["Power BI", "DAX", "KPIs", "Pharma Sales", "Data Visualization"],
    github: "https://github.com/melikaniaz/Pharma-ATC-Portfolio-KPI-Dashboard",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

function ProjectCard({ proj, index }) {
  const hasImage = !!proj.image;

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
      custom={index * 0.2}
      variants={fadeUp}
      className={`relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden shadow-xl`}
    >
      <div
        className={`flex flex-col md:flex-row ${
          index % 2 ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Media */}
        <div className="md:w-1/2 p-4">
          {hasImage ? (
            <div className="relative h-56 md:h-72 w-full overflow-hidden rounded-xl">
              <Image
                src={proj.image}
                alt={proj.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={index === 0}
              />
            </div>
          ) : (
            <div className="h-56 md:h-72 w-full rounded-xl bg-gradient-to-br from-fuchsia-600/30 via-purple-600/30 to-indigo-600/30 flex flex-col items-center justify-center text-center px-6">
              <span className="text-white/90 text-xl md:text-2xl font-semibold">
                {proj.title}
              </span>
              <span className="mt-2 text-sm text-gray-300">
                Internal project · code and data confidential
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="md:w-1/2 p-6 md:p-8 text-white">
          {proj.context && (
            <p className="text-sm uppercase tracking-wide text-pink-300 mb-2">
              {proj.context}
            </p>
          )}
          <h3 className="text-2xl md:text-3xl font-bold mb-3">
            {proj.title}
          </h3>
          <p className="text-gray-200/90 leading-relaxed mb-5">
            {proj.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {proj.tags?.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-full bg-white/10 border border-white/10"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            {proj.github && (
              <a
                href={proj.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition"
              >
                <FaGithub className="text-xl" />
                <span>Github</span>
              </a>
            )}
            {proj.demo && proj.demo !== "#" && (
              <a
                href={proj.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/90 hover:bg-pink-500 transition"
              >
                <HiOutlineExternalLink className="text-xl" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      className="relative w-full py-24 md:py-32 bg-gradient-to-b from-indigo-950 via-purple-950 to-black"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Recent Work
          </h2>
          <p className="mt-3 text-gray-300">
            A collection of projects I’ve worked on.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="space-y-10 md:space-y-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} proj={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
