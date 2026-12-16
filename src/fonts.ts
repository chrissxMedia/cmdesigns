import type { AstroUserConfig, FontProvider } from "astro";

type FontFamily = NonNullable<AstroUserConfig["fonts"]>[number];
type FontFaces = NonNullable<
    Awaited<ReturnType<FontProvider["resolveFont"]>>
>["fonts"];

// Astro catches provider initialization errors and continues without fonts.
const url = "https://fonts.chrissx.de/fonts.json";
const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
}
const manifest: Record<string, FontFaces> = await response.json();

const provider: FontProvider = {
    name: "cmdesigns",
    resolveFont({ familyName }) {
        const fonts = manifest[familyName];
        return fonts ? { fonts } : undefined;
    },
};

function font(name: string): FontFamily {
    return {
        name,
        // Only check families that Astro reads from the site's config.
        get provider() {
            if (!manifest[name]?.length) {
                throw new Error(`No font faces for "${name}" in ${url}`);
            }
            return provider;
        },
        cssVariable: `--cm-font-${name.toLowerCase()}`,
        fallbacks: [],
    };
}

export const cmFonts = {
    unifont: font("Unifont"),
    minecraft: font("Minecraft"),
    inter: font("Inter"),
    ubuntu: font("Ubuntu"),
    impact: font("Impact"),
    woodcut: font("Woodcut"),
};

export const fonts = Object.values(cmFonts);
