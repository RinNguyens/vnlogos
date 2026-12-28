<!--
  A brand's full logo with its name (`brand.wordmark`) at a fixed height. A brand without one
  shows its square tile; when the file fails to load, its name.
  <BrandLogo brand="honda" height={24} />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawBrand } from "../draw.js";
  import { css, resolve, useBase } from "./shared.js";

  let { brand, height = 24, width, alt, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(brand, drawBrand));
  const url = $derived(entry ? src || logoUrl(entry, base(), "wordmark") : undefined);
  const tile = $derived(!src && !entry?.wordmark);
  // The URL that failed to load; a new URL gets a fresh try.
  let failed = $state(null);
</script>

{#if entry}
  {#if !url || failed === url}
    <span {...rest} style={css({ fontWeight: "700", fontSize: Math.round(height * 0.7), lineHeight: height }, style)}>{entry.name}</span>
  {:else}
    <img
      src={url}
      alt={alt ?? entry.name}
      {height}
      draggable="false"
      onerror={() => (failed = url)}
      {...rest}
      style={css({ height, width: width ?? (tile ? height : "auto"), display: "inline-block" }, style)}
    />
  {/if}
{/if}
