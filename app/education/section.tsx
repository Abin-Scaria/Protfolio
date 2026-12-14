import { Icon, Page } from "../ui";

export default function Education({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h3" : "h2";
  return (
    <Page id={embedded ? "education" : undefined} title="Education">
      <div className="panel studies">
        <article>
          <div className="tile"><Icon name="graduation-cap" /></div>
          <div className="row-heading">
            <div>
              <Heading>Master of Computer Applications (MCA)</Heading>
              <p>Kristu Jayanti (Deemed to be University), Bengaluru</p>
            </div>
            <p>2025 – Expected 2027</p>
          </div>
        </article>
        <article>
          <div className="tile"><Icon name="graduation-cap" /></div>
          <div className="row-heading">
            <div>
              <Heading>Bachelor of Science in Mathematics</Heading>
              <p>St. Thomas College, Pala, Autonomous</p>
            </div>
            <p>2021 – 2024</p>
          </div>
        </article>
      </div>
    </Page>
  );
}
