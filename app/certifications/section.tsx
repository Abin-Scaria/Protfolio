import Image from "next/image";
import DocumentLink from "../document-link";
import { Icon, Page } from "../ui";

type Credential = {
  title: string;
  issuer: string;
  date: string;
  file: string;
  mark?: string;
  verification?: string;
  code?: string;
};

const certiport = "https://verify.certiport.com/";
const infosys = "https://verify.onwingspan.com/";
const certificates: Credential[] = [
  {
    title: "Power Platform Fundamentals", issuer: "Microsoft", date: "17 Mar 2026",
    file: "Microsoft-PL-900", mark: "microsoft-icon", verification: certiport, code: "y2Ys-DwKB",
  },
  {
    title: "Azure Fundamentals", issuer: "Microsoft", date: "29 Sep 2025",
    file: "Microsoft-AZ-900", mark: "microsoft-azure", verification: certiport, code: "LNQH-sF7K",
  },
  {
    title: "Qlik Data Analytics Certification", issuer: "Qlik", date: "20 Jan 2026",
    file: "Qlik-Data-Analytics", mark: "qlik", verification: "https://www.credly.com/go/Ec2DK4R8",
  },
  {
    title: "Introduction to Machine Learning", issuer: "NPTEL · IIT Madras", date: "Jan – Apr 2026",
    file: "NPTEL-Machine-Learning", verification: "https://nptel.ac.in/noc/E_Certificate/NOC26CS74S85020236204295071",
  },
  {
    title: "Python Full Stack Development", issuer: "C-Soft IT Solutions", date: "18 Jul 2025",
    file: "Python-Full-Stack-Development", mark: "python",
  },
  {
    title: "Java Programming Fundamentals", issuer: "Infosys Springboard", date: "26 Sep 2025",
    file: "Infosys-Java-Fundamentals", mark: "java", verification: infosys,
  },
  {
    title: "Professional DevOps", issuer: "Infosys Springboard", date: "10 Sep 2026",
    file: "Infosys-Professional-DevOps", verification: infosys,
  },
  {
    title: "Mobile Development with Android", issuer: "Infosys Springboard", date: "15 Oct 2026",
    file: "Infosys-Android-Development", verification: infosys,
  },
];

export default function Certifications({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? "h3" : "h2";
  return (
    <Page id={embedded ? "certifications" : undefined} title="Certifications">
      <div className="certificates grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {certificates.map(({ title, issuer, date, file, mark, verification, code }) => (
          <article className="panel interactive flex flex-col" key={file}>
            <div className="flex items-center gap-3">
              {mark ? <Image src={"/marks/" + mark + ".png"} width={36} height={36} alt="" unoptimized /> : <Icon name="award" />}
              <p>{issuer}</p>
            </div>
            <Heading>{title}</Heading>
            <p className="mt-auto">{date}</p>
            {code && <p>Verification code <code>{code}</code></p>}
            {verification === infosys && <p>Verify with the QR code on the PDF.</p>}
            <div className="certificate-actions flex flex-wrap items-center justify-between">
              <DocumentLink title={title} file={file} href={"/documents/" + file + ".pdf"}>
                View certificate
              </DocumentLink>
              {verification && (
                <a className="text-link" href={verification} target="_blank" rel="noopener noreferrer"
                  aria-label={"Verify " + title + " (new tab)"}>
                  Verify <Icon name="arrow-up-right" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Page>
  );
}
