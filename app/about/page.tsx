import { pageMetadata } from "../site";
import About from "./section";

export const metadata = pageMetadata("/about");

export default function AboutPage() {
  return <About />;
}
