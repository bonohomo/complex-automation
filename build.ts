import { articles } from "./src/data/articles.ts";
import { existsSync, copyFileSync, cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { build, context, type BuildOptions } from "esbuild";

const YANDEX_METRIKA_ENABLED = false;

const pages = [
  "about",
  "projects",
  "documents",
  "contacts",
  "blog",
  ...articles.map((article) => "blog/" + article.slug),
];
const mode = process.argv[2];
const development = mode === "start";
const directory = development ? "public" : "dist";

const options: BuildOptions = {
  entryPoints: ["src/main.tsx"],
  outdir: directory + "/assets",
  bundle: true,
  format: "esm",
  charset: "utf8",
  target: "es2022",
  jsx: "automatic",
  loader: { ".woff2": "file" },
  external: ["/plant.webp", "/regions.svg"],
  minify: !development,
  sourcemap: development,
  define: {
    "process.env.YANDEX_METRIKA_ENABLED": JSON.stringify(String(YANDEX_METRIKA_ENABLED)),
    "process.env.NODE_ENV": development ? '"development"' : '"production"',
  },
};

if (mode === "build") {
  for (const article of articles) {
    const files = [article.image];
    for (const block of article.content) {
      if (block.type === "pdf") files.push(block.href);
    }
    for (const file of files) {
      if (file && !existsSync("public" + file)) {
        throw new Error(article.slug + ": отсутствует файл public" + file);
      }
    }
  }
  rmSync("dist", { recursive: true, force: true });
  cpSync("public", "dist", { recursive: true });
  await build(options);

  // При смене режима браузер должен запросить новую сборку.
  const index = readFileSync("dist/index.html", "utf8");
  writeFileSync("dist/index.html", index.replace("/assets/main.js", "/assets/main.js?v=" + Date.now()));

  // При открытии вложенного адреса браузер также должен получить приложение.
  for (const page of pages) {
    mkdirSync("dist/" + page, { recursive: true });
    copyFileSync("dist/index.html", "dist/" + page + "/index.html");
  }
  console.log("Готовая сборка находится в dist");
} else {
  const { values } = parseArgs({
    args: process.argv.slice(3),
    options: {
      host: { type: "string", default: "127.0.0.1" },
      port: { type: "string", default: development ? "3000" : "4173" },
      strictPort: { type: "boolean" },
    },
  });

  // Во время разработки файлы собираются в памяти. Предпросмотр читает dist.
  const server = await context(
    development
      ? {
          ...options,
          banner: {
            js: 'new EventSource("/esbuild").addEventListener("change", () => location.reload());',
          },
        }
      : {},
  );
  if (development) await server.watch();
  const { port } = await server.serve({
    servedir: directory,
    fallback: directory + "/index.html",
    host: values.host,
    port: Number(values.port),
  });
  console.log("Сайт запущен на http://" + values.host + ":" + port);
}
