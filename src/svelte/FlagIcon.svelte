<!--
  Flag of a country, a territory or a region: 4:3, variant="square" or variant="round".
  `flag` is the ISO code in lower case or the id.
  <FlagIcon flag="vn" height={20} />  ·  <FlagIcon flag="jp" variant="round" height={32} />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawFlag } from "../draw.js";
  import { css, resolve, useBase } from "./shared.js";

  let { flag, height = 24, variant = "icon", alt, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(flag, drawFlag));
  const width = $derived(variant === "icon" ? Math.round((height * 4) / 3) : height);
</script>

{#if entry}
  <img
    src={src || logoUrl(entry, base(), variant)}
    alt={alt ?? entry.name}
    {width}
    {height}
    draggable="false"
    {...rest}
    style={css({ width, height, display: "inline-block" }, style)}
  />
{/if}
