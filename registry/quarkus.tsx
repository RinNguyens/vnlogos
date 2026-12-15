// Quarkus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzQ2OTVlYiIgZD0iTTIxMy41NSAwQTQyLjYgNDIuNiAwIDAgMSAyNTYgNDIuNDd2MTcxLjA4YTQyLjYgNDIuNiAwIDAgMS00Mi40NyA0Mi40N2gtMjUuNDRsLTExLjY2LTI4LjMxaDM3LjEyYTE0LjM0IDE0LjM0IDAgMCAwIDE0LjE2LTE0LjE2VjQyLjQ3YTE0LjM0IDE0LjM0IDAgMCAwLTE0LjE2LTE0LjE1SDQyLjQ3YTE0LjM0IDE0LjM0IDAgMCAwLTE0LjE1IDE0LjE1djE3MS4wOGExNC4zNCAxNC4zNCAwIDAgMCAxNC4xNSAxNC4xNmg2Mi42bDIyLjk0LTQ4LjUgMzEuNjMgNzYuODFINDIuNDdBNDIuNiA0Mi42IDAgMCAxIDAgMjEzLjU1VjQyLjQ3QTQyLjYgNDIuNiAwIDAgMSA0Mi40NyAwem0tNDMuOTggMTM5LjczdjQ1LjVsLTM5LjQyLTIyLjc0ek04Ni40NSA5NC4yMnY0NS41bC0zOS40MS0yMi43NXptODAuOTgtNDkuMjN2NDUuNUwxMjggNjcuNzV6Ii8+PHBhdGggZmlsbD0iI2ZmMDA0YSIgZD0ibTg2LjQ1IDEzOS43MyAzOS40MiAyMi43Ni0zOS40MiAyMi43NXptODMuMTItNDUuNTFMMjA5IDExNi45N2wtMzkuNDIgMjIuNzZ6TTg4LjYgNDQuOTkgMTI4IDY3Ljc0IDg4LjYgOTAuNXoiLz48cGF0aCBmaWxsPSIjMDkxMzEzIiBkPSJtODYuNDUgOTQuMjIgMzkuNDIgMjIuNzV2NDUuNTJsLTM5LjQyLTIyLjc2em04My4xMiAwdjQ1LjVsLTM5LjQyIDIyLjc3di00NS41MnptLTQxLjU2LTI2LjQ4IDM5LjQyIDIyLjc2TDEyOCAxMTMuMjYgODguNiA5MC41eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NyI+PHBhdGggZmlsbD0iIzQ2OTVlYiIgZD0iTTIxMy41NSAwQTQyLjYgNDIuNiAwIDAgMSAyNTYgNDIuNDd2MTcxLjA4YTQyLjYgNDIuNiAwIDAgMS00Mi40NyA0Mi40N2gtMjUuNDRsLTExLjY2LTI4LjMxaDM3LjEyYTE0LjM0IDE0LjM0IDAgMCAwIDE0LjE2LTE0LjE2VjQyLjQ3YTE0LjM0IDE0LjM0IDAgMCAwLTE0LjE2LTE0LjE1SDQyLjQ3YTE0LjM0IDE0LjM0IDAgMCAwLTE0LjE1IDE0LjE1djE3MS4wOGExNC4zNCAxNC4zNCAwIDAgMCAxNC4xNSAxNC4xNmg2Mi42bDIyLjk0LTQ4LjUgMzEuNjMgNzYuODFINDIuNDdBNDIuNiA0Mi42IDAgMCAxIDAgMjEzLjU1VjQyLjQ3QTQyLjYgNDIuNiAwIDAgMSA0Mi40NyAwem0tNDMuOTggMTM5LjczdjQ1LjVsLTM5LjQyLTIyLjc0ek04Ni40NSA5NC4yMnY0NS41bC0zOS40MS0yMi43NXptODAuOTgtNDkuMjN2NDUuNUwxMjggNjcuNzV6Ii8+PHBhdGggZmlsbD0iI2ZmMDA0YSIgZD0ibTg2LjQ1IDEzOS43MyAzOS40MiAyMi43Ni0zOS40MiAyMi43NXptODMuMTItNDUuNTFMMjA5IDExNi45N2wtMzkuNDIgMjIuNzZ6TTg4LjYgNDQuOTkgMTI4IDY3Ljc0IDg4LjYgOTAuNXoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtODYuNDUgOTQuMjIgMzkuNDIgMjIuNzV2NDUuNTJsLTM5LjQyLTIyLjc2em04My4xMiAwdjQ1LjVsLTM5LjQyIDIyLjc3di00NS41MnptLTQxLjU2LTI2LjQ4IDM5LjQyIDIyLjc2TDEyOCAxMTMuMjYgODguNiA5MC41eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMy45OCAwQTQgNCAwIDAgMCAwIDMuOTh2MTYuMDRBNCA0IDAgMCAwIDMuOTggMjRoMTAuOThMMTIgMTYuOGwtMi4xNSA0LjU1SDMuOThjLS43MiAwLTEuMzMtLjYxLTEuMzMtMS4zM1YzLjk4YzAtLjcyLjYxLTEuMzMgMS4zMy0xLjMzaDE2LjA0Yy43MiAwIDEuMzMuNjEgMS4zMyAxLjMzdjE2LjA0YzAgLjcyLS42MSAxLjMzLTEuMzMgMS4zM2gtMy40OEwxNy42MyAyNGgyLjM5QTQgNCAwIDAgMCAyNCAyMC4wMlYzLjk4QTQgNCAwIDAgMCAyMC4wMiAwek04LjMgNC4yMnYzLjg2bDMuMzUtMS45NHptNy40IDAtMy4zNSAxLjkzIDMuMzQgMS45MnpNMTIgNi4zNSA4LjMgOC40OGwzLjcgMi4xNCAzLjctMi4xNHpNOC4xIDguODN2NC4yN2wzLjcgMi4xM3YtNC4yNnptNy44IDAtMy43IDIuMTN2NC4yN2wzLjctMi4xM3ptLTguMTUuMi0zLjM0IDEuOTQgMy4zNCAxLjkyem04LjUgMHYzLjg2bDMuMzQtMS45MnpNOC4xIDEzLjUydjMuODZsMy4zNS0xLjkzem03LjggMC0zLjM1IDEuOTMgMy4zNCAxLjkzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type QuarkusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Quarkus, brand colour #4695EB. */
export function QuarkusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Quarkus", style, ...props }: QuarkusLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default QuarkusLogo;
