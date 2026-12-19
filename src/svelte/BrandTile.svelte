<!--
  Square brand tile: the brand's logo on its colour, or its short mark when there is no
  logo or it fails to load.
  <BrandTile brand="gs25" size={44} />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawBrand } from "../draw.js";
  import { css, darkColour, resolve, useBase } from "./shared.js";

  let { brand, size = 44, radius, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(brand, drawBrand));
  const url = $derived(entry ? src || logoUrl(entry, base()) : undefined);
  // The URL that failed to load; a new URL gets a fresh try.
  let failed = $state(null);
</script>

{#if entry}
  <span
    role="img"
    aria-label={entry.name}
    title={entry.name}
    {...rest}
    style={css(
      {
        width: size,
        height: size,
        borderRadius: radius ?? Math.round(size * 0.24),
        background: entry.background,
        color: entry.foreground,
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
        boxShadow: darkColour(entry.background) ? "inset 0 0 0 1px rgba(255,255,255,0.14)" : null,
        fontWeight: "700",
        fontSize: Math.round(size * (String(entry.mark || "").length > 2 ? 0.28 : 0.4)),
        fontFamily: "system-ui, -apple-system, sans-serif",
        letterSpacing: "-0.02em",
      },
      style,
    )}
  >
    {#if url && failed !== url}
      <img
        src={url}
        alt=""
        width={size}
        height={size}
        draggable="false"
        onerror={() => (failed = url)}
        style="width:100%;height:100%;object-fit:cover;display:block"
      />
    {:else}
      {entry.mark}
    {/if}
  </span>
{/if}
