import Link from "next/link";
import Image from "next/image";
import { Icon, Tags } from "./ui";

const projects = [
  {
    title: "Cafe-Q", slug: "cafe-q", repo: "Cafe-q",
    alt: "Cafe-Q mockup showing pickup windows and order capacity for campus canteens",
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL"],
    description: "A campus canteen app where students browse digital menus, order meals and reserve pickup slots.",
    features: [
      "Students can track their orders in real time.",
      "Canteen staff manage orders and pickup capacity from an admin dashboard.",
    ],
  },
  {
    title: "Washify", slug: "washify", repo: "Washify",
    alt: "Washify mockup with car wash packages and appointment slots",
    stack: ["Python", "Django", "SQLite"],
    description: "A car wash booking app where customers choose a service package, location and time.",
    features: [
      "The booking flow checks existing reservations before confirming a time slot.",
      "Staff can manage service packages, customer enquiries and reviews.",
    ],
  },
];

export default function Projects({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="projects grid md:grid-cols-2">
      {projects.map(project => (
        <article id={project.slug} key={project.slug} className="panel project interactive relative overflow-hidden">
          <div className={"showcase " + project.slug}>
            <div className="device">
              <Image loading={detailed ? "eager" : "lazy"} sizes="(max-width: 767px) 64vw, (max-width: 1364px) 30vw, 404px" src={"/" + project.slug + ".png"} alt={project.alt} width={568} height={274} />
            </div>
          </div>
          <span aria-hidden="true" className="spotlight" />
          <div className="project-body">
            <div className="flex items-center gap-4">
              {detailed ? <h2>{project.title}</h2> : (
                <h3>
                  <Link prefetch={false} href={"/work#" + project.slug} className="project-link">{project.title}</Link>
                </h3>
              )}
              <span className="badge">Web Application</span>
              {!detailed && <span className="ml-auto"><Icon name="external-link" /></span>}
            </div>
            <p>{project.description}</p>
            <Tags values={project.stack} />
            {detailed && (
              <>
                <ul className="features">
                  {project.features.map(feature => <li key={feature}><Icon name="check" />{feature}</li>)}
                </ul>
                <a className="text-link" href={"https://github.com/Abin-Scaria/" + project.repo} target="_blank" rel="noopener noreferrer">
                  View {project.title} on GitHub <Icon name="arrow-up-right" />
                </a>
              </>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
