
"use client";

import { motion } from "framer-motion";

const skills = [
  "HR Automation",
  "Process Automation",
  "Power BI",
  "Data Analysis",
  "Data Visualization",
  "Dashboard Development",
  "Process Optimization",
  "Digital Transformation",
  "Microsoft Power Platform",
  "Microsoft Office 365",
  "SharePoint",
  "Git/GitHub",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08 },
  }),
};

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full min-h-[80vh] bg-gradient-to-b from-indigo-950 via-purple-950 to-black text-white py-24 md:py-32"
      aria-label="About Me"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-extrabold text-center"
        >
          About Me
        </motion.h1>

        {/* Intro paragraphs */}
        <div className="mt-10 space-y-6 max-w-3xl mx-auto text-gray-200 leading-8">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0}
          >
            I am{" "}
            <span className="font-semibold text-white">Melika Niaz</span>, a
            Master’s student in{" "}
            <span className="font-semibold">
              Data and Discourse Studies at TU Darmstadt
            </span>
            , with a strong interest in the intersection of data, automation,
            and technology. My academic background in languages and
            communication has shaped my analytical thinking and
            problem-solving approach.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={1}
          >
            Through my experience in{" "}
            <span className="font-semibold">
              HR automation, data analysis, and digital solutions
            </span>
            , I have developed a passion for using technology to optimize
            processes, transform data into meaningful insights, and create
            smarter workflows. I enjoy working with tools such as{" "}
            <span className="font-semibold">Power BI</span> to support
            reporting, visualization, and data-driven decision-making.
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={2}
          >
            I am particularly interested in exploring innovative technologies,
            improving business processes, and developing practical solutions
            that connect data with real-world needs. I value continuous
            learning, creativity, and collaboration in building efficient and
            meaningful digital solutions.
          </motion.p>
        </div>

        {/* Skills */}
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-bold text-center mt-14"
        >
          Skills & Tools
        </motion.h2>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl mx-auto"
        >
          {skills.map((s, i) => (
            <motion.li
              key={s}
              variants={fadeUp}
              custom={i * 0.1}
              className="px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-center text-sm"
            >
              {s}
            </motion.li>
          ))}
        </motion.ul>

        {/* Quote */}
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          custom={skills.length * 0.03 + 0.6}
          className="mt-16 max-w-3xl mx-auto text-center text-gray-300 italic"
        >
          “Technology turns ideas into solutions, and data turns solutions
          into insights.”
        </motion.blockquote>
      </div>

      {/* Subtle grid overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(to_right,rgba(255,255,255,.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.15)_1px,transparent_1px)] [background-size:60px_60px]" />
    </section>
  );
}
