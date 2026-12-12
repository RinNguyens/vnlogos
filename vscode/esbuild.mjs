// Bundles src/extension.ts into dist/extension.js (CommonJS, vscode left external), or with
// --tests the test files into out/test/ for node --test. Type checking is `tsc` in npm run compile.
import { build, context } from "esbuild";
import { readdirSync } from "node:fs";

const args = new Set(process.argv.slice(2));

if (args.has("--tests")) {
  await build({
    entryPoints: readdirSync("test")
      .filter((f) => f.endsWith(".test.ts"))
      .map((f) => `test/${f}`),
    outdir: "out/test",
    outExtension: { ".js": ".mjs" },
    bundle: true,
    format: "esm",
    platform: "node",
    target: "node20",
    packages: "external",
    logLevel: "warning",
  });
} else {
  const options = {
    entryPoints: ["src/extension.ts"],
    outfile: "dist/extension.js",
    bundle: true,
    format: "cjs",
    platform: "node",
    target: "node20",
    external: ["vscode"],
    minify: args.has("--production"),
    sourcemap: !args.has("--production"),
    logLevel: "info",
  };
  if (args.has("--watch")) await (await context(options)).watch();
  else await build(options);
}
