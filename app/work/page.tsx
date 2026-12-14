import { pageMetadata } from "../site";
import Projects from "../projects";
import { Page } from "../ui";

export const metadata = pageMetadata("/work");

export default function Work() {
  return (
    <Page title="Selected Work" intro="Two web applications I built for campus ordering and car wash bookings.">
      <Projects detailed />
    </Page>
  );
}
