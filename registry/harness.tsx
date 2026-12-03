// Harness logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPkhhcm5lc3M8L3RpdGxlPjxwYXRoIGZpbGw9IiMwMGFkZTUiIGQ9Ik0yMTcuNzg3IDEzMS45OTdhMzcgMzcgMCAwIDEtNy40NTMgMTMuMDM1TDE5MS4yIDE2NC4wNmwtMzcuMDAxLTM2Ljc5NEwxOTEuMiA5MC40NzJsMTkuMTM0IDE4LjY2YTIxLjg2IDIxLjg2IDAgMCAxIDcuMTcgMTAuMzIyIDIxLjc1IDIxLjc1IDAgMCAxIC4yODMgMTIuNTQzbS05NS4xNDUgODQuNTc0YTM2LjcgMzYuNyAwIDAgMS0xMi43MzktNy41MTdsLTE5LjA4MS0xOC45NzYgMzctMzYuNzkzIDM3LjAwMiAzNi43OTMtMTkuMTg4IDE5LjA4YTIyIDIyIDAgMCAxLTEwLjM4IDcuMTMgMjIuMSAyMi4xIDAgMCAxLTEyLjYxNC4yODNtLTg1LjEwMS05NC42MTRhMzYuNyAzNi43IDAgMCAxIDcuNTU5LTEzLjAzNWwxOS4xMzQtMTguOTc2IDM3LjAwMSAzNi43OTQtMzcuMDAxIDM2Ljc5NS0xOS4xODctMTkuMDhhMjIuMDMgMjIuMDMgMCAwIDEtNy4xODYtMTAuMzQ4IDIxLjkgMjEuOSAwIDAgMS0uMzItMTIuNTd6bTk1LjE0NS04NC45OTRhMzYuNyAzNi43IDAgMCAxIDEzLjE2MSA3LjUxNmwxOS4wODIgMTguOTc2LTM3IDM2Ljc5NC0zNy4wMDEtMzYuNzk0TDEwOS45MDMgNDQuOWEyMiAyMiAwIDAgMSAxMC4zODEtNy4xMyAyMi4xIDIyLjEgMCAwIDEgMTIuNjEzLS4yODJ6bTEwNC4wNzggNDYuMTUtNjQuODA1LTY0LjIzMkE3My41NSA3My41NSAwIDAgMCAxNDUuNTMgMy4xMTNjLTIyLjA0Mi03LjMwNy00My45MjUtMS42My02MS42ODYgMTUuNzY4TDE4Ljk4OCA4My4xMTNBNzMuMSA3My4xIDAgMCAwIDMuMTMgMTA5LjM5NGMtNy4zNDcgMjEuOTItMS42MzkgNDMuNzMzIDE1Ljg1OCA2MS4zOTRsNjQuNDg3IDY0LjM5YTczLjMgNzMuMyAwIDAgMCAyNi40MjggMTYuMDg0IDU5LjYgNTkuNiAwIDAgMCAxOC42NiAzLjEgNjAuNiA2MC42IDAgMCAwIDIzLjQ3NS01LjI0MSA2MC40IDYwLjQgMCAwIDAgMTkuNTUyLTEzLjk0M2w2NS4xNzQtNjQuMThhNzMgNzMgMCAwIDAgMTYuMTIxLTI2LjI4MWM3LjM0OC0yMS45MiAxLjU4Ni00My43MzItMTYuMTIxLTYxLjM0MSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NSI+PHRpdGxlPkhhcm5lc3M8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTIxNy43ODcgMTMxLjk5N2EzNyAzNyAwIDAgMS03LjQ1MyAxMy4wMzVMMTkxLjIgMTY0LjA2bC0zNy4wMDEtMzYuNzk0TDE5MS4yIDkwLjQ3MmwxOS4xMzQgMTguNjZhMjEuODYgMjEuODYgMCAwIDEgNy4xNyAxMC4zMjIgMjEuNzUgMjEuNzUgMCAwIDEgLjI4MyAxMi41NDNtLTk1LjE0NSA4NC41NzRhMzYuNyAzNi43IDAgMCAxLTEyLjczOS03LjUxN2wtMTkuMDgxLTE4Ljk3NiAzNy0zNi43OTMgMzcuMDAyIDM2Ljc5My0xOS4xODggMTkuMDhhMjIgMjIgMCAwIDEtMTAuMzggNy4xMyAyMi4xIDIyLjEgMCAwIDEtMTIuNjE0LjI4M20tODUuMTAxLTk0LjYxNGEzNi43IDM2LjcgMCAwIDEgNy41NTktMTMuMDM1bDE5LjEzNC0xOC45NzYgMzcuMDAxIDM2Ljc5NC0zNy4wMDEgMzYuNzk1LTE5LjE4Ny0xOS4wOGEyMi4wMyAyMi4wMyAwIDAgMS03LjE4Ni0xMC4zNDggMjEuOSAyMS45IDAgMCAxLS4zMi0xMi41N3ptOTUuMTQ1LTg0Ljk5NGEzNi43IDM2LjcgMCAwIDEgMTMuMTYxIDcuNTE2bDE5LjA4MiAxOC45NzYtMzcgMzYuNzk0LTM3LjAwMS0zNi43OTRMMTA5LjkwMyA0NC45YTIyIDIyIDAgMCAxIDEwLjM4MS03LjEzIDIyLjEgMjIuMSAwIDAgMSAxMi42MTMtLjI4MnptMTA0LjA3OCA0Ni4xNS02NC44MDUtNjQuMjMyQTczLjU1IDczLjU1IDAgMCAwIDE0NS41MyAzLjExM2MtMjIuMDQyLTcuMzA3LTQzLjkyNS0xLjYzLTYxLjY4NiAxNS43NjhMMTguOTg4IDgzLjExM0E3My4xIDczLjEgMCAwIDAgMy4xMyAxMDkuMzk0Yy03LjM0NyAyMS45Mi0xLjYzOSA0My43MzMgMTUuODU4IDYxLjM5NGw2NC40ODcgNjQuMzlhNzMuMyA3My4zIDAgMCAwIDI2LjQyOCAxNi4wODQgNTkuNiA1OS42IDAgMCAwIDE4LjY2IDMuMSA2MC42IDYwLjYgMCAwIDAgMjMuNDc1LTUuMjQxIDYwLjQgNjAuNCAwIDAgMCAxOS41NTItMTMuOTQzbDY1LjE3NC02NC4xOGE3MyA3MyAwIDAgMCAxNi4xMjEtMjYuMjgxYzcuMzQ4LTIxLjkyIDEuNTg2LTQzLjczMi0xNi4xMjEtNjEuMzQxIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HarnessLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Harness, brand colour #00ADE5. */
export function HarnessLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Harness", style, ...props }: HarnessLogoProps) {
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

export default HarnessLogo;
