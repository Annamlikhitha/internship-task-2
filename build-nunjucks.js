import nunjucks from "nunjucks";
import fs from "fs";
import path from "path";

const env = nunjucks.configure("src/templates", {
  autoescape: true,
});

const html = env.render("index.njk", {
  title: "Internship Task 2",
});

fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", html);

console.log("✅ Nunjucks templates rendered successfully");
