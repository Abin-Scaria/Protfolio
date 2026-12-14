"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "../ui";

const groups = [
  ["Frontend", "monitor", ["React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]],
  ["Backend", "server", ["Django", "Node.js", "REST APIs", "Axios", "JSON"]],
  ["Databases", "database", ["SQL", "PostgreSQL", "MySQL", "SQLite", "Supabase"]],
  ["Languages", "code-xml", ["Python", "Java", "C", "JavaScript", "TypeScript"]],
  ["Tools", "wrench", ["Git", "GitHub", "Azure", "AWS", "Power Platform", "Functional testing"]],
  ["Analytics", "chart-no-axes-column", ["Power BI", "Qlik", "Excel", "Machine learning fundamentals"]],
] as const;

const marks: Record<string, string> = {
  React: "react", TypeScript: "typescript-icon", JavaScript: "javascript", HTML5: "html-5",
  "Tailwind CSS": "tailwindcss-icon", Django: "django-icon", "Node.js": "nodejs-icon",
  PostgreSQL: "postgresql", MySQL: "mysql-icon", SQLite: "sqlite", Supabase: "supabase-icon",
  Python: "python", Java: "java", C: "c", Git: "git-icon", GitHub: "github-icon",
  Azure: "microsoft-azure", AWS: "aws", "Power Platform": "microsoft-icon", "Power BI": "microsoft-power-bi", Qlik: "qlik",
};

export default function SkillGroups({ embedded }: { embedded: boolean }) {
  const Heading = embedded ? "h3" : "h2";
  const [selected, setSelected] = useState("All");
  return (
    <>
      <fieldset className="filters flex flex-wrap">
        <legend className="sr-only">Filter skills</legend>
        {["All", ...groups.map(([name]) => name)].map(label => (
          <button type="button" key={label} aria-pressed={selected === label} aria-controls="skill-results"
            onClick={() => setSelected(label)}>{label}</button>
        ))}
      </fieldset>
      <output className="sr-only">{selected === "All" ? "All skill categories" : selected + " skills"}</output>
      <div id="skill-results" className="skill-grid grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {groups.filter(([name]) => selected === "All" || selected === name).map(([name, icon, values]) => (
          <section key={selected + name} className="panel">
            <Heading className="flex items-center gap-3"><Icon name={icon} />{name}</Heading>
            <ul className="flex flex-wrap gap-3">
              {values.map(skill => (
                <li key={skill}>
                  {marks[skill] && <Image unoptimized src={"/marks/" + marks[skill] + ".png"} width={22} height={22} alt="" />}
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
