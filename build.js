const fs = require("fs");
const path = require("path");

const pages = {
  "index.html": require("./src/pages/home"),
  "product.html": require("./src/pages/product"),
  "pricing.html": require("./src/pages/pricing"),
  "contact.html": require("./src/pages/contact"),
};

const outDir = path.join(__dirname, "dist");
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

for (const [filename, render] of Object.entries(pages)) {
  const html = render();
  fs.writeFileSync(path.join(outDir, filename), html);
  console.log(`built ${filename}`);
}

console.log("Build complete. Static output in /dist — deploy that folder as-is.");
