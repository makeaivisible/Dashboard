import { readFile } from "node:fs/promises";

const aggregate = JSON.parse(await readFile("data/synthetic_aggregate.json", "utf8"));

if (aggregate.min_public_cohort < 5) {
  throw new Error("min_public_cohort must be at least 5 for the MVP demo");
}

if (aggregate.dimensions.some((dimension) => typeof dimension.count !== "number")) {
  throw new Error("all dimensions need numeric counts");
}

const html = await readFile("index.html", "utf8");
if (!html.includes("src/dashboard.js")) {
  throw new Error("dashboard script is not linked");
}

console.log("Dashboard prototype validation passed.");
