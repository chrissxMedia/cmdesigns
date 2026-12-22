import { defineConfig } from "astro/config";
import buildCommit from "cmdesigns/build-commit";
import { fonts } from "cmdesigns/fonts";

export default defineConfig({
    srcDir: "./demo",
    publicDir: "./demo/public",
    outDir: "./dist",
    site: "https://chrissxmedia.github.io",
    base: "/cmdesigns",
    fonts,
    integrations: [
        buildCommit("github:chrissxMedia/cmdesigns", { build: true }),
    ],
});
