<!--
  Tech logo: a programming language, framework, cloud or dev tool. variant="icon" (default) is
  the colour SVG, "dark" the version for dark backgrounds, "mono" one colour (the text colour, or
  `color`) through a CSS mask. A logo with no one-colour file (javascript, php, zod…) shows its
  colour icon instead: masking that would fill its whole outline.
  <TechLogo tech="python" size={32} />  ·  <TechLogo tech="github" variant="mono" color="#fff" />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawTech } from "../draw.js";
  import { css, cssUrl, resolve, useBase } from "./shared.js";

  let { tech, size = 48, variant = "icon", color, alt, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(tech, drawTech));
  const url = $derived(entry ? src || logoUrl(entry, base(), variant) : "");
  const mask = $derived(`${cssUrl(url)} center / contain no-repeat`);
</script>

{#if entry && variant === "mono" && (src || entry.logos.mono)}
  <span
    role="img"
    aria-label={alt ?? entry.name}
    {...rest}
    style={css(
      { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color || "currentColor", WebkitMask: mask, mask },
      style,
    )}
  ></span>
{:else if entry}
  <img
    src={url}
    alt={alt ?? entry.name}
    width={size}
    height={size}
    draggable="false"
    {...rest}
    style={css({ width: size, height: size, display: "inline-block", objectFit: "contain" }, style)}
  />
{/if}
