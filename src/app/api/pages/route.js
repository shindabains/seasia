import fs from "fs";
import path from "path";

export async function GET() {
  const appDir = path.join(process.cwd(), "src", "app"); // <- important

  if (!fs.existsSync(appDir)) return new Response(JSON.stringify([]), { headers: { "Content-Type": "application/json" } });

  function getPages(dir, parent = "") {
    let pages = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (stat.isDirectory()) {
        pages = pages.concat(getPages(fullPath, path.join(parent, item)));
      } else {
        if (/^page\.(js|ts|tsx|jsx)$/.test(item)) {
          const url = "/" + parent.replace(/\\/g, "/").replace(/\/page\..+$/, "");
          pages.push({ slug: url === "/" ? "" : url.replace(/^\//, "") });
        }
      }
    }
    return pages;
  }

  const pages = getPages(appDir);

  return new Response(JSON.stringify(pages), {
    headers: { "Content-Type": "application/json" },
  });
}
