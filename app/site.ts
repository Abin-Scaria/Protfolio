import type { Metadata } from "next";

const pages = {
  "/": ["Abin Scaria · Software Developer", "Explore Abin Scaria’s web applications, database work, software development experience and MCA studies in Bengaluru, India."],
  "/work": ["Web Development Projects", "Explore Cafe-Q, a campus ordering app, and Washify, a car wash booking app. See the features, technology stacks and GitHub repositories."],
  "/experience": ["Software Development Experience", "Read about Abin Scaria’s internship at NanoStream Technologies and contributions to Nellore Explorer using React, TypeScript and REST APIs."],
  "/about": ["About Abin Scaria", "Learn how Abin Scaria’s mathematics background and MCA studies inform his work on web applications, databases and data analysis."],
  "/skills": ["Technical Skills", "Browse Abin Scaria’s frontend, backend, database and analytics skills, including React, Django, SQL, Python and Power BI."],
  "/education": ["Education", "Explore Abin Scaria’s Master of Computer Applications studies at Kristu Jayanti and mathematics degree from St. Thomas College, Pala."],
  "/certifications": ["Certifications", "View Abin Scaria’s eight certificates in cloud computing, analytics, development and machine learning, with issuer verification links where available."],
  "/contact": ["Contact Abin Scaria", "Contact Abin Scaria in Bengaluru about software development roles and internships. Find email, LinkedIn and GitHub links."],
} as const;

export const paths = Object.keys(pages);
export const profiles = {
  linkedIn: "https://www.linkedin.com/in/abin-scaria-18a106297/",
  github: "https://github.com/Abin-Scaria",
};

function publicOrigin() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const value = process.env.SITE_URL || (host && "https://" + host);
  if (!value) return;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("Set SITE_URL to the public HTTPS origin without credentials, paths or query parameters.");
  }
  return url.origin;
}

export const origin = publicOrigin();
// Only the sitemap and social image need a fallback during local development.
export const base = origin ?? "http://localhost:3000";

export function pageMetadata(path: keyof typeof pages): Metadata {
  const [label, description] = pages[path];
  const title = label.includes("Abin Scaria") ? label : label + " · Abin Scaria";
  const url = origin && origin + path;
  const image = {
    url: base + "/midnight-social.png",
    width: 1200, height: 630,
    alt: "Abin Scaria, software developer building web applications and working with databases",
  };
  return {
    title, description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: { type: "website", siteName: "Abin Scaria", locale: "en_IN", title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Abin Scaria · Software Developer",
  url: origin,
  inLanguage: "en",
  author: {
    "@type": "Person",
    name: "Abin Scaria",
    jobTitle: "Software Developer",
    url: origin,
    sameAs: Object.values(profiles),
    homeLocation: { "@type": "City", name: "Bengaluru, India" },
    knowsAbout: ["Web development", "Databases", "Data analysis"],
  },
};
