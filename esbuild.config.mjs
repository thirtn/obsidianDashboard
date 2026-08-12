import esbuild from "esbuild";
import process from "process";
import builtins from "builtin-modules";
 import { readdirSync, readFileSync, writeFileSync } from "fs";
 import { join } from "path";

const prod = process.argv[2] === "production";

const cssConcatPlugin = {
  name: "css-concat",
  setup(build) {
    build.onEnd(() => {
       try {
         const files = readdirSync("styles")
           .filter((f) => f.endsWith(".css"))
           .sort();
         const combined = files
           .map((f) => readFileSync(join("styles", f), "utf-8"))
           .join("\n");
         writeFileSync("styles.css", combined);
         console.log(`  CSS: concatenated ${files.length} file(s) → styles.css`);
       } catch (e) {
         console.error("  CSS concat failed:", e.message);
       }
    });
  },
};

const context = await esbuild.context({
  entryPoints: ["src/main.ts"],
  bundle: true,
  external: [
    "obsidian",
    "electron",
    "@codemirror/autocomplete",
    "@codemirror/collab",
    "@codemirror/commands",
    "@codemirror/language",
    "@codemirror/lint",
    "@codemirror/search",
    "@codemirror/state",
    "@codemirror/view",
    "@lezer/common",
    "@lezer/highlight",
    "@lezer/lr",
    ...builtins,
  ],
  format: "cjs",
  target: "es2018",
  logLevel: "info",
  sourcemap: prod ? false : "inline",
  treeShaking: true,
  outfile: "main.js",
  plugins: [cssConcatPlugin],
});

if (prod) {
  await context.rebuild();
  process.exit(0);
} else {
  await context.watch();
}
