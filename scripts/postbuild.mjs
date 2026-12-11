// Turns the build into something a static host serves: GitHub Pages answers index.html at the
// site root and 404.html for every other path. Both are the app shell, so a deep link such as
// /locais/123 loads the app and the router takes over.
import { copyFileSync, writeFileSync } from "node:fs";

copyFileSync("dist/client/_shell.html", "dist/client/index.html");
copyFileSync("dist/client/_shell.html", "dist/client/404.html");
writeFileSync("dist/client/.nojekyll", "");
console.log("Static site ready in dist/client");
