<!--
  Vietnamese dish, square. variant="icon" is the drawing (add `tile` to set it on its
  region's colour); variant="seal" is the round stamp with the dish's name.
  <DishLogo dish="pho-bo" size={48} />  ·  <DishLogo dish="bun-bo-hue" variant="seal" size={96} />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawDish } from "../draw.js";
  import { css, resolve, useBase } from "./shared.js";

  let { dish, size = 48, variant = "icon", tile = false, alt, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(dish, drawDish));
  const onTile = $derived(tile && variant !== "seal");
</script>

{#if entry}
  <img
    src={src || logoUrl(entry, base(), variant)}
    alt={alt ?? entry.name}
    width={size}
    height={size}
    draggable="false"
    {...rest}
    style={css(
      {
        width: size,
        height: size,
        display: "inline-block",
        background: onTile ? entry.background : null,
        borderRadius: onTile ? Math.round(size * 0.24) : null,
      },
      style,
    )}
  />
{/if}
