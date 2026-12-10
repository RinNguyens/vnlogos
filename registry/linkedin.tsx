// LinkedIn logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iIzBhNjZjMiIgZD0iTTIxOC4xMjMgMjE4LjEyN2gtMzcuOTMxdi01OS40MDNjMC0xNC4xNjUtLjI1My0zMi40LTE5LjcyOC0zMi40LTE5Ljc1NiAwLTIyLjc3OSAxNS40MzQtMjIuNzc5IDMxLjM2OXY2MC40M2gtMzcuOTNWOTUuOTY3aDM2LjQxM3YxNi42OTRoLjUxYTM5LjkxIDM5LjkxIDAgMCAxIDM1LjkyOC0xOS43MzNjMzguNDQ1IDAgNDUuNTMzIDI1LjI4OCA0NS41MzMgNTguMTg2ek01Ni45NTUgNzkuMjdjLTEyLjE1Ny4wMDItMjIuMDE0LTkuODUyLTIyLjAxNi0yMi4wMDlzOS44NTEtMjIuMDE0IDIyLjAwOC0yMi4wMTZjMTIuMTU3LS4wMDMgMjIuMDE0IDkuODUxIDIyLjAxNiAyMi4wMDhBMjIuMDEzIDIyLjAxMyAwIDAgMSA1Ni45NTUgNzkuMjdtMTguOTY2IDEzOC44NThIMzcuOTVWOTUuOTY3aDM3Ljk3ek0yMzcuMDMzLjAxOEgxOC44OUM4LjU4LS4wOTguMTI1IDguMTYxLS4wMDEgMTguNDcxdjIxOS4wNTNjLjEyMiAxMC4zMTUgOC41NzYgMTguNTgyIDE4Ljg5IDE4LjQ3NGgyMTguMTQ0YzEwLjMzNi4xMjggMTguODIzLTguMTM5IDE4Ljk2Ni0xOC40NzRWMTguNDU0Yy0uMTQ3LTEwLjMzLTguNjM1LTE4LjU4OC0xOC45NjYtMTguNDUzIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMjE4LjEyMyAyMTguMTI3aC0zNy45MzF2LTU5LjQwM2MwLTE0LjE2NS0uMjUzLTMyLjQtMTkuNzI4LTMyLjQtMTkuNzU2IDAtMjIuNzc5IDE1LjQzNC0yMi43NzkgMzEuMzY5djYwLjQzaC0zNy45M1Y5NS45NjdoMzYuNDEzdjE2LjY5NGguNTFhMzkuOTEgMzkuOTEgMCAwIDEgMzUuOTI4LTE5LjczM2MzOC40NDUgMCA0NS41MzMgMjUuMjg4IDQ1LjUzMyA1OC4xODZ6TTU2Ljk1NSA3OS4yN2MtMTIuMTU3LjAwMi0yMi4wMTQtOS44NTItMjIuMDE2LTIyLjAwOXM5Ljg1MS0yMi4wMTQgMjIuMDA4LTIyLjAxNmMxMi4xNTctLjAwMyAyMi4wMTQgOS44NTEgMjIuMDE2IDIyLjAwOEEyMi4wMTMgMjIuMDEzIDAgMCAxIDU2Ljk1NSA3OS4yN20xOC45NjYgMTM4Ljg1OEgzNy45NVY5NS45NjdoMzcuOTd6TTIzNy4wMzMuMDE4SDE4Ljg5QzguNTgtLjA5OC4xMjUgOC4xNjEtLjAwMSAxOC40NzF2MjE5LjA1M2MuMTIyIDEwLjMxNSA4LjU3NiAxOC41ODIgMTguODkgMTguNDc0aDIxOC4xNDRjMTAuMzM2LjEyOCAxOC44MjMtOC4xMzkgMTguOTY2LTE4LjQ3NFYxOC40NTRjLS4xNDctMTAuMzMtOC42MzUtMTguNTg4LTE4Ljk2Ni0xOC40NTMiLz48L3N2Zz4K\") center / contain no-repeat";

export type LinkedinLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** LinkedIn, brand colour #0A66C2. */
export function LinkedinLogo({ size = 48, variant = "icon", color = "currentColor", alt = "LinkedIn", style, ...props }: LinkedinLogoProps) {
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

export default LinkedinLogo;
