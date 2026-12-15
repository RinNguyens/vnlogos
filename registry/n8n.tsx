// n8n logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEzNSI+PHRpdGxlPm44bjwvdGl0bGU+PHBhdGggZmlsbD0iI2VhNGI3MSIgZD0iTTIyOS4wNSA1My45YTI2Ljk2IDI2Ljk2IDAgMCAxLTI2LjEtMjAuMjFoLTMwLjg4YTEzLjUgMTMuNSAwIDAgMC0xMy4zIDExLjI1bC0xLjEgNi42NWEyNyAyNyAwIDAgMS04Ljc2IDE1Ljc4IDI3IDI3IDAgMCAxIDguNzYgMTUuNzhsMS4xIDYuNjRhMTMuNSAxMy41IDAgMCAwIDEzLjMgMTEuMjZIMTc2YTI2Ljk2IDI2Ljk2IDAgMSAxIDAgMTMuNDhoLTMuOTRBMjYuOTUgMjYuOTUgMCAwIDEgMTQ1LjQ5IDkybC0xLjExLTYuNjVhMTMuNSAxMy41IDAgMCAwLTEzLjI5LTExLjI2aC0xMC42OGEyNi45NiAyNi45NiAwIDAgMS01Mi4yIDBINTMuMDZhMjYuOTYgMjYuOTYgMCAxIDEgMC0xMy40N2gxNS4xN2EyNi45NiAyNi45NiAwIDAgMSA1Mi4yIDBoMTAuNjdhMTMuNSAxMy41IDAgMCAwIDEzLjI5LTExLjI2bDEuMS02LjY0YTI2Ljk1IDI2Ljk1IDAgMCAxIDI2LjU5LTIyLjUyaDMwLjg4YTI2Ljk2IDI2Ljk2IDAgMSAxIDI2LjEgMzMuNjhtMC0xMy40N2ExMy40NyAxMy40NyAwIDEgMCAwLTI2Ljk1IDEzLjQ3IDEzLjQ3IDAgMCAwIDAgMjYuOTVNMjYuOTUgODAuODRhMTMuNDcgMTMuNDcgMCAxIDAgMC0yNi45NCAxMy40NyAxMy40NyAwIDAgMCAwIDI2Ljk0bTgwLjg0LTEzLjQ3YTEzLjQ3IDEzLjQ3IDAgMSAxLTI2Ljk1IDAgMTMuNDcgMTMuNDcgMCAwIDEgMjYuOTUgMG0xMDcuNzkgNDAuNDJhMTMuNDcgMTMuNDcgMCAxIDEtMjYuOTUgMCAxMy40NyAxMy40NyAwIDAgMSAyNi45NSAwIi8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuNDcgNS42OGEyLjUgMi41IDAgMCAwLTIuNDQgMS45aC0yLjlhMi41IDIuNSAwIDAgMC0yLjUgMi4xbC0uMS42M2ExLjI2IDEuMjYgMCAwIDEtMS4yNCAxLjA2aC0xYTIuNTMgMi41MyAwIDAgMC00LjkgMEg0Ljk3YTIuNTMgMi41MyAwIDEgMCAwIDEuMjZINi40YTIuNTMgMi41MyAwIDAgMCA0Ljg5IDBoMWExLjI2IDEuMjYgMCAwIDEgMS4yNSAxLjA2bC4xLjYyYTIuNSAyLjUgMCAwIDAgMi41IDIuMTFoLjM2YTIuNTMgMi41MyAwIDEgMCAwLTEuMjZoLS4zN2ExLjI2IDEuMjYgMCAwIDEtMS4yNC0xLjA2bC0uMS0uNjJhMi41IDIuNSAwIDAgMC0uODMtMS40OCAyLjUgMi41IDAgMCAwIC44Mi0xLjQ4bC4xLS42MmExLjI2IDEuMjYgMCAwIDEgMS4yNS0xLjA2aDIuOWEyLjUzIDIuNTMgMCAxIDAgMi40NC0zLjE2bTAgMS4yN2ExLjI2IDEuMjYgMCAwIDEgMS4yNyAxLjI2IDEuMjYgMS4yNiAwIDAgMS0xLjI3IDEuMjYgMS4yNiAxLjI2IDAgMCAxLTEuMjYtMS4yNiAxLjI2IDEuMjYgMCAwIDEgMS4yNi0xLjI2TTIuNTMgMTAuNzRBMS4yNiAxLjI2IDAgMCAxIDMuNzkgMTJhMS4yNiAxLjI2IDAgMCAxLTEuMjYgMS4yNkExLjI2IDEuMjYgMCAwIDEgMS4yNiAxMmExLjI2IDEuMjYgMCAwIDEgMS4yNy0xLjI2bTYuMzEgMEExLjI2IDEuMjYgMCAwIDEgMTAuMTEgMTJhMS4yNiAxLjI2IDAgMCAxLTEuMjcgMS4yNkExLjI2IDEuMjYgMCAwIDEgNy41OCAxMmExLjI2IDEuMjYgMCAwIDEgMS4yNi0xLjI2bTEwLjEgMy43OWExLjI2IDEuMjYgMCAwIDEgMS4yNyAxLjI2IDEuMjYgMS4yNiAwIDAgMS0xLjI2IDEuMjYgMS4yNiAxLjI2IDAgMCAxLTEuMjctMS4yNiAxLjI2IDEuMjYgMCAwIDEgMS4yNy0xLjI2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type N8nLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** n8n, brand colour #EA4B71. */
export function N8nLogo({ size = 48, variant = "icon", color = "currentColor", alt = "n8n", style, ...props }: N8nLogoProps) {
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

export default N8nLogo;
