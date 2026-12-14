import Link from "next/link";
import DocumentLink from "./document-link";

export function Icon({ name }: { name: string }) {
  return <svg className="icon" aria-hidden="true" width="24" height="24"><use href={"/icons.svg#" + name} /></svg>;
}

export function Page({ title, intro, id, children }: {
  title: string; intro?: string; id?: string; children: React.ReactNode;
}) {
  if (!id) {
    return <div className="content inner">
      <h1 className="title">{title}</h1>
      {intro && <p className="subtitle">{intro}</p>}
      {children}
    </div>;
  }

  return (
    <section id={id} className="content home-section" aria-labelledby={id + "-title"}>
      <div className="section-heading">
        <h2 className="title" id={id + "-title"}>{title}</h2>
        <Link prefetch={false} className="text-link" href={"/" + id} aria-label={id === "work" ? undefined : "View details for " + title}>
          {id === "work" ? "View all projects" : "View details"} <Icon name="arrow-right" />
        </Link>
      </div>
      {intro && <p className="subtitle">{intro}</p>}
      {children}
    </section>
  );
}

export function Tags({ values }: { values: readonly string[] }) {
  return <ul className="tags flex flex-wrap gap-2">{values.map(value => <li key={value}>{value}</li>)}</ul>;
}

const resume = "/documents/abin-scaria-resume.pdf";

export function Resume() {
  return <a className="button glass" href={resume} download="Abin Scaria Resume.pdf">
    Download résumé <Icon name="download" />
  </a>;
}

export function ResumeLinks() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
      <DocumentLink title="Abin Scaria · Résumé" file="abin-scaria-resume" href={resume}>
        View résumé <Icon name="file-text" />
      </DocumentLink>
      <Resume />
    </div>
  );
}
