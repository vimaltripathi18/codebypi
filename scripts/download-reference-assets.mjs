import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public/assets");
const projectDir = path.join(root, "projects");

const files = [
  { path: "/logo2.png", target: "codebypii-logo.png" },
  { path: "/images/projects/design1.jpeg", target: "filmykart-art-teaser.jpeg" },
  { path: "/images/projects/design2.jpeg", target: "filmykart-dance-campaign.jpeg" },
  { path: "/images/projects/design3.png", target: "piiwear-winter-campaign.png" },
  { path: "/images/projects/design4.png", target: "cadd-summer-campaign.png" },
  { path: "/images/projects/design5.jpeg", target: "filmykart-app-campaign.jpeg" },
  { path: "/images/projects/design6.jpeg", target: "filmykart-coming-soon.jpeg" },
  { path: "/images/projects/desgn7.jpeg", target: "genaceskill-campaign.jpeg" },
  { path: "/images/projects/design8.png", target: "piiwear-apparel.png" },
  { path: "/images/projects/united.png", target: "united-institute.png" },
  { path: "/images/projects/Skillmatchr.png", target: "skillmatcher.png" },
  { path: "/images/projects/NGO Website.png", target: "sangamlal-pandey.png" },
  { path: "/images/projects/CorporateMajdoor.png", target: "corporatemajdoor.png" },
  { path: "/images/projects/mrcoffeeshop.png", target: "mr-coffee-shop.png" },
  { path: "/images/projects/listenTogather.png", target: "listen-together.png" },
  { path: "/images/projects/HIT-Hotel.png", target: "hit-hotels.png" },
  { path: "/images/projects/hit-salon.png", target: "hit-men-salon.png" },
  { path: "/images/projects/Hit-Films.png", target: "hit-films.png" },
];

await mkdir(projectDir, { recursive: true });

const results = await Promise.all(
  files.map(async ({ path: sourcePath, target }) => {
    const response = await fetch(new URL(sourcePath, "https://codebypii.vercel.app"));
    if (!response.ok) throw new Error(`Could not fetch ${sourcePath}: HTTP ${response.status}`);
    const folder = target.includes("logo") ? root : projectDir;
    const destination = path.join(folder, target);
    await writeFile(destination, Buffer.from(await response.arrayBuffer()));
    return `${target} (${response.headers.get("content-type") ?? "unknown type"})`;
  }),
);

console.log(`Copied ${results.length} original assets from CodeByPii:\n${results.join("\n")}`);
