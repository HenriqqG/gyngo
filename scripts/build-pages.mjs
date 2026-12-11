// Builds the app as a static, client-rendered site for GitHub Pages (output: dist/client).
// The Base44 backend stays where it is; the browser calls it directly.
import { spawnSync } from "node:child_process";
import { copyFileSync, writeFileSync } from "node:fs";

// On GitHub Actions the site lives under /<repository name>/, so a renamed or transferred repository keeps working.
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath = process.env.PAGES_BASE_PATH || (repoName ? `/${repoName}/` : "/gyngo/");

const env = {
  ...process.env,
  GITHUB_PAGES: "true",
  PAGES_BASE_PATH: basePath,
  VITE_BASE44_APP_ID: process.env.VITE_BASE44_APP_ID || "6afceeb54121de3702dfec14",
  VITE_BASE44_SERVER_URL: process.env.VITE_BASE44_SERVER_URL || "https://gyngo-goiania-guide.base44.app",
};

const build = spawnSync("npx vite build", { stdio: "inherit", env, shell: true });
if (build.status !== 0) process.exit(build.status ?? 1);

// Pages serves index.html at the site root and 404.html for every other path: both are the SPA shell,
// so a deep link such as /locais/123 loads the app and the router takes over.
copyFileSync("dist/client/_shell.html", "dist/client/index.html");
copyFileSync("dist/client/_shell.html", "dist/client/404.html");
writeFileSync("dist/client/.nojekyll", "");
console.log(`\nGitHub Pages build ready in dist/client (base path ${basePath})`);
