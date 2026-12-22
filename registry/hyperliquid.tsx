// Hyperliquid logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48Y2lyY2xlIGN4PSIxMjUiIGN5PSIxMjUiIHI9IjEyNSIgZmlsbD0iIzA3MjcyMiIvPjxjaXJjbGUgY3g9IjEyNSIgY3k9IjEyNSIgcj0iMTIzLjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzE2MzcyRiIgc3Ryb2tlLXdpZHRoPSIzIi8+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMjQuMjMgMjYuNDQpIHNjYWxlKDAuNjMxNzcpIj48cGF0aCBmaWxsPSIjOTdGQ0U0IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuMDAwMDAwLDMyMC4wMDAwMDApIHNjYWxlKDEuMDAwMDAwLC0xLjAwMDAwMCkiIGQ9Ik0yMjkgMjY1IGMtOSAtMiAtMTkgLTEwIC0yNyAtMjEgLTMgLTMgLTkgLTE0IC0xNCAtMjUgLTggLTE1IC0xMiAtMjAgLTE2IC0yNSAtMTEgLTEyIC0yNiAtMTggLTQxIC0xNSAtMTQgMiAtMjQgOSAtMzYgMjUgLTEyIDEzIC0xNiAxNyAtMjMgMjEgLTEyIDYgLTI0IDMgLTM0IC02IC0xMyAtMTMgLTE5IC0zNyAtMTYgLTY0IDMgLTMzIDEzIC01NyAyOCAtNjUgNSAtMyA3IC0zIDEzIC0zIDUgMCA4IDAgMTEgMiA1IDMgMTMgMTEgMjEgMjMgMTEgMTUgMTkgMjMgMzEgMjcgMjMgOCA0NSAtMiA1OSAtMjggMTggLTM0IDI3IC00NCA0NSAtNDggNiAtMSA4IC0xIDE0IDAgMzAgNyA1MSA0NyA1NCA5OSAxIDI5IC01IDU1IC0xNyA3NiAtMiAzIC03IDkgLTExIDEzIC0xMCAxMCAtMTkgMTQgLTMwIDE1IC00IDAgLTkgMCAtMTEgLTF6Ii8+PC9nPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgZD0iTTE2OSA2MS4yYTMzIDMzIDAgMCAwLTE3LjIgMTMuMyA3NyA3NyAwIDAgMC04LjggMTUuN2MtNSA5LjUtNy42IDEyLjctMTAuMSAxNS44YTI4IDI4IDAgMCAxLTI2IDkuNWMtOC44LTEuMi0xNS01LjctMjIuNy0xNS44YTU5IDU5IDAgMCAwLTE0LjUtMTMuMmMtNy42LTMuOC0xNS4xLTItMjEuNSAzLjctOC4yIDguMy0xMiAyMy40LTEwIDQwLjUgMS44IDIwLjggOC4xIDM2IDE3LjYgNDEgMy4yIDIgNC40IDIgOC4yIDIgMy4yIDAgNSAwIDctMS4zIDMuMS0yIDguMi03IDEzLjItMTQuNiA3LTkuNCAxMi0xNC41IDE5LjYtMTcgMTQuNi01IDI4LjUgMS4zIDM3LjMgMTcuNyAxMS40IDIxLjUgMTcgMjcuOCAyOC40IDMwLjMgMy44LjYgNSAuNiA4LjkgMCAxOS00LjQgMzIuMi0yOS43IDM0LjEtNjIuNWE5MCA5MCAwIDAgMC0xMC43LTQ4IDY5IDY5IDAgMCAwLTctOC4zYy02LjMtNi4zLTEyLTguOC0xOS05LjQtMi41IDAtNS42IDAtNi45LjYiLz48L3N2Zz4K\") center / contain no-repeat";

export type HyperliquidLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hyperliquid, brand colour #97FCE4. */
export function HyperliquidLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hyperliquid", style, ...props }: HyperliquidLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default HyperliquidLogo;
