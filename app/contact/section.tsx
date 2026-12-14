import { profiles } from "../site";
import Image from "next/image";
import { Icon } from "../ui";
import CopyEmail from "./copy-email";

const email = "abinscaria222@gmail.com";

export default function Contact({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h2" : "h1";
  return (
    <section id="contact" aria-labelledby="contact-title" className={embedded ? "content home-section contact" : "content inner contact"}>
      <div className="panel">
        <Heading className="title" id="contact-title">Let’s work together</Heading>
        <p>I’m based in Bengaluru and open to full-time software development roles and internships.</p>
        <div className="flex flex-wrap items-center gap-5">
          <a className="button cream" href={"mailto:" + email}><Icon name="mail" /> Send a message</a>
          <CopyEmail email={email} />
        </div>
        <div className="socials flex flex-wrap gap-6">
          <a className="text-link" href={profiles.linkedIn} rel="me noreferrer">
            <Image src="/marks/linkedin-icon.png" width={24} height={24} alt="" unoptimized /> LinkedIn <Icon name="arrow-up-right" />
          </a>
          <a className="text-link" href={profiles.github} rel="me noreferrer">
            <Image src="/marks/github-icon.png" width={24} height={24} alt="" unoptimized /> GitHub <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
