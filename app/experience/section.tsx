import { Page, Tags } from "../ui";

export default function Experience({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h3" : "h2";
  const ProjectTitle = embedded ? "h4" : "h3";
  return (
    <Page id={embedded ? "experience" : undefined} title="Experience">
      <article className="panel timeline">
        <div className="timeline-row">
          <div className="row-heading">
            <Heading>NanoStream Technologies</Heading>
            <p>May 2026 – July 2026</p>
          </div>
          <p className="role">Software Development Intern</p>
          <div className="contributions">
            <ProjectTitle>Nellore Explorer</ProjectTitle>
            <ul className="list-disc">
              <li>Built and improved the shop, restaurant and event screens with React, TypeScript and Tailwind CSS.</li>
              <li>Connected the interface to REST APIs with Axios and updated component state as new data arrived.</li>
              <li>Contributed to admin tools for managing events, bookings and offers.</li>
              <li>Worked with the team to clarify requirements, test user flows and fix bugs.</li>
            </ul>
            <Tags values={["React", "TypeScript", "Tailwind CSS", "Axios", "REST APIs", "Git"]} />
          </div>
        </div>
      </article>
    </Page>
  );
}
