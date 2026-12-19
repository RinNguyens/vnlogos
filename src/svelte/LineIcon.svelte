<!--
  Line icon of a place or a piece of culture, 24 × 24, in one colour (the text colour, or
  `color`) through a CSS mask.
  <LineIcon icon="khue-van-cac" />  ·  <LineIcon icon="cho-noi-cai-rang" size={32} color="#A8541F" />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawLine } from "../draw.js";
  import { css, cssUrl, resolve, useBase } from "./shared.js";

  let { icon, size = 24, color, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(icon, drawLine));
  const mask = $derived(entry ? `${cssUrl(src || logoUrl(entry, base()))} center / contain no-repeat` : "");
</script>

{#if entry}
  <span
    role="img"
    aria-label={entry.name}
    {...rest}
    style={css(
      { display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color || "currentColor", WebkitMask: mask, mask },
      style,
    )}
  ></span>
{/if}
