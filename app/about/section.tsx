import Image from "next/image";
import { Icon, Page, ResumeLinks } from "../ui";

export default function About({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h3" : "h2";
  return (
    <Page id={embedded ? "about" : undefined} title="About me">
      <article className="bio grid items-center">
        <div className="portrait">
          <Image src="/portrait.jpeg" alt="Abin Scaria" width={827} height={1063} sizes="(max-width: 700px) 180px, (max-width: 900px) 200px, (max-width: 1364px) 22vw, 300px" preload={!embedded} />
        </div>
        <div>
          <Heading>I’m Abin Scaria</Heading>
          <p>I’m pursuing a Master of Computer Applications at Kristu Jayanti in Bengaluru. I came to software development through a bachelor’s degree in mathematics.</p>
          <p>I enjoy working on both sides of a web application, from the screen a customer uses to book a time slot to the database that keeps track of reservations. I also use SQL, Python and Power BI to explore data and build reports.</p>
          <ul className="interests flex flex-wrap gap-3">
            <li><Icon name="code-xml" />Web development</li>
            <li><Icon name="database" />Databases</li>
            <li><Icon name="chart-no-axes-column" />Data analytics</li>
          </ul>
          <ResumeLinks />
        </div>
      </article>
    </Page>
  );
}
