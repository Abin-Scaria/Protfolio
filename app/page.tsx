import { preload } from "react-dom";
import { pageMetadata, structuredData } from "./site";
import About from "./about/section";
import Skills from "./skills/section";
import Education from "./education/section";
import Experience from "./experience/section";
import Certifications from "./certifications/section";
import Contact from "./contact/section";
import { Icon, Page, Resume } from "./ui";
import MotionToggle from "./motion-toggle";
import Projects from "./projects";

export const metadata = pageMetadata("/");

export default function Home() {
  preload("/midnight.webp", { as: "image", fetchPriority: "high" });
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }} />
      <section id="home" className="hero relative" aria-labelledby="name">
        <div className="hero-light" aria-hidden="true" />
        <div className="content">
          <p className="eyebrow">SOFTWARE DEVELOPER<span className="rim" aria-hidden="true" /></p>
          <h1 id="name">Abin Scaria</h1>
          <p className="intro">
            I build responsive web applications, work with databases,{" "}
            <span>and create practical digital solutions.</span>
          </p>
          <div className="availability flex">
            <span><Icon name="map-pin" />Bengaluru, India</span>
            <span className="separator" aria-hidden="true">/</span>
            <span><Icon name="briefcase-business" />Open to full-time roles and internships</span>
          </div>
          <div className="actions flex">
            <a className="button cream" href="#work">View work <Icon name="arrow-up-right" /></a>
            <Resume />
          </div>
        </div>
        <MotionToggle />
      </section>
      <Page id="work" title="Selected Work" intro="Two web applications for ordering food and booking services.">
        <Projects />
      </Page>
      <Experience embedded />
      <About embedded />
      <Skills embedded />
      <Education embedded />
      <Certifications embedded />
      <Contact embedded />
    </>
  );
}
