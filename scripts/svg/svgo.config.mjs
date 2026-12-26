// SVGO settings for logos/banks, logos/brands (the wordmarks), logos/dishes and logos/tech (scripts/svg/svg.mjs).
// Kept on purpose:
//   viewBox, width, height  the intrinsic size <img> and build.mjs read
//   <title>, role, aria-*   the accessible name (SVGO 4 no longer strips <title> by default)
//   ids as written          dishes prefix theirs with the dish id (pho-bo-bong) so two inlined
//                           SVGs on one page never share an id; minified ids (a, b) would clash
// logos/lines is not optimised here: those files are hand-written in premium/heritage/line
// and copied over by publish_pro.py, so they are only checked.
// floatPrecision is the finest rounding: svg.mjs tries 1 and 2 decimals first, file by file, and
// keeps the first that draws the same picture.
export default {
  multipass: true,
  floatPrecision: 3,
  js2svg: { finalNewline: true },
  plugins: [
    {
      name: "preset-default",
      params: {
        overrides: {
          cleanupIds: { minify: false },
          // uselessOverrides would drop fill="currentColor" a child repeats from <svg>: correct,
          // but AppKit (the native PNGs) then fills masked shapes wrongly (tech/vscode-mono)
          removeUnknownsAndDefaults: { keepRoleAttr: true, keepAriaAttrs: true, uselessOverrides: false },
          // width="282pt" stays in pt: converting only some lengths would mix units
          cleanupNumericValues: { convertToPx: false },
        },
      },
    },
    // Illustrator layer names
    { name: "removeAttrs", params: { attrs: "data-name" } },
  ],
};
