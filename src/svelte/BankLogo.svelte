<!--
  Bank wordmark at a fixed height. variant="mono" draws it in one colour (the text colour,
  or `color`) through the bank's mask file. Banks without a logo file show the name.
  <BankLogo bank="vcb" height={24} />  ·  <BankLogo bank="hsbc" variant="mono" color="#fff" />
-->
<script>
  import { logoUrl } from "../index.js";
  import { drawBank } from "../draw.js";
  import { css, cssUrl, resolve, useBase } from "./shared.js";

  let { bank, height = 24, width, variant = "color", color, alt, src, baseUrl, style, ...rest } = $props();
  const base = useBase(() => baseUrl);
  const entry = $derived(resolve(bank, drawBank));
  const mono = $derived(variant === "mono" && entry?.oneColour);
  const url = $derived(entry ? src || logoUrl(entry, base(), mono ? "mono" : "color") : undefined);
  let failed = $state(null);
</script>

{#if entry}
  {#if mono}
    {@const file = entry.logos.mono || entry.logos.color}
    {@const mask = `${cssUrl(url)} center / contain no-repeat`}
    <span
      role="img"
      aria-label={alt ?? entry.name}
      {...rest}
      style={css(
        {
          display: "inline-block",
          height,
          width: width ?? Math.round(height * (file.width && file.height ? file.width / file.height : 4)),
          backgroundColor: color || "currentColor",
          WebkitMask: mask,
          mask,
        },
        style,
      )}
    ></span>
  {:else if !url || failed === url}
    <span {...rest} style={css({ fontWeight: "700", fontSize: Math.round(height * 0.7), lineHeight: height, color: entry.color }, style)}>{entry.name}</span>
  {:else}
    <img
      src={url}
      alt={alt ?? entry.name}
      {height}
      draggable="false"
      onerror={() => (failed = url)}
      {...rest}
      style={css({ height, width: width ?? "auto", display: "inline-block" }, style)}
    />
  {/if}
{/if}
