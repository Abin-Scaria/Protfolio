import Link from "next/link";
import localFont from "next/font/local";
import "./globals.css";
import "./home.css";
import "./pages.css";
import "./interactions.css";
import Navigation from "./navigation";
import SectionReveals from "./section-reveals";

const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-body",
});
const headingFont = localFont({
  src: "../node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-heading",
});

export const viewport = { themeColor: "#060d15" };
const copyrightYear = new Date().getFullYear();

export const metadata = { robots: process.env.VERCEL_ENV === "preview" ? { index: false } : undefined };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={bodyFont.variable + " " + headingFont.variable}>
      <body id="top" className="flex min-h-svh flex-col">
        <a href="#main" className="skip">Skip to content</a>
        <Navigation />
        <SectionReveals />
        <main tabIndex={-1} id="main" className="grow">{children}</main>
        <footer className="shell flex flex-wrap items-center justify-between gap-4">
          <Link href="/">Abin Scaria</Link>
          <p>Software Developer <span>·</span> Bengaluru, India</p>
          <small>© {copyrightYear} Abin Scaria. All rights reserved.</small>
          <a href="#top" className="text-link">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
