import { Page } from "../ui";
import SkillGroups from "./skill-groups";

export default function Skills({ embedded = false }: { embedded?: boolean }) {
  return <Page id={embedded ? "skills" : undefined} title="Technical Skills" intro="The languages, tools and frameworks I use for web development and data analysis."><SkillGroups embedded={embedded} /></Page>;
}
