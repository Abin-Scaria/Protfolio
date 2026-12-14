import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const credentials = readFileSync("app/certifications/section.tsx", "utf8");
const names = Array.from(credentials.matchAll(/file:\s*"([^"]+)"/g), match => match[1]);
if (names.length !== 8 || names.length !== new Set(names).size) {
  throw new Error("Expected eight unique certificate file names.");
}

const reviewed = JSON.parse(readFileSync("scripts/public-assets.json", "utf8"));
const documents = ["abin-scaria-resume", ...names].flatMap(name => [
  "documents/" + name + ".pdf",
  "documents/previews/" + name + ".png",
]);
const personal = ["portrait.jpeg", ...documents];
const required = [...personal, "midnight.webp", "midnight-social.png", "icons.svg", "cafe-q.png", "washify.png"];
const issues = new Set();

for (const file of required) {
  const path = "public/" + file;
  if (!existsSync(path)) {
    issues.add(file);
    continue;
  }
  const bytes = readFileSync(path);
  if (!bytes.length ||
      (file.endsWith(".pdf") && bytes.toString("ascii", 0, 5) !== "%PDF-") ||
      (file.endsWith(".png") && bytes.toString("ascii", 1, 4) !== "PNG") ||
      (personal.includes(file) && createHash("sha256").update(bytes).digest("hex") !== reviewed[file])) {
    issues.add(file);
  }
}

// Git exclusions do not keep files out of Next.js's public directory.
for (const item of readdirSync("public", { recursive: true })) {
  const file = item.replaceAll("\\", "/");
  if (file === "documents/previews") continue;
  if ((/\.pdf$/i.test(file) || /^(documents|previews|certificates)\//i.test(file)) && !documents.includes(file)) {
    issues.add(file);
  }
}

if (issues.size) {
  console.error("Missing, changed or unexpected public files", [...issues]);
  process.exitCode = 1;
} else {
  console.log("Checked %d files, including %d reviewed portrait, document and preview hashes.", required.length, personal.length);
}
