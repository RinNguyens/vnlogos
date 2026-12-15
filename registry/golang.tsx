// Go logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMGFkZDgiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEuODEgMTAuMjNxLS4wNyAwLS4wMy0uMDZsLjI0LS4zMXEuMDUtLjA2LjEzLS4wNmg0LjE3cS4wNyAwIC4wNC4wN2wtLjIuM3EtLjA0LjA2LS4xMi4wN3pNLjA1IDExLjMxcS0uMDcgMC0uMDQtLjA2bC4yNS0uMzJxLjA0LS4wNS4xMy0uMDZINS43cS4wOC4wMS4wNi4wN2wtLjEuMjhxLS4wMS4wNy0uMS4wN3ptMi44MyAxLjA3cS0uMDcgMC0uMDQtLjA3bC4xNi0uM3EuMDQtLjA1LjEyLS4wNmgyLjM0cS4wNiAwIC4wNy4wOGwtLjAzLjI4cS0uMDEuMDgtLjA4LjA4ek0xNSAxMC4wMmwtMS45Ni41MWMtLjE3LjA1LS4xOS4wNi0uMzQtLjExLS4xNy0uMi0uMy0uMzMtLjU1LS40NWEyIDIgMCAwIDAtMi4xMS4xOHEtMS4yLjc4LTEuMiAyLjIyYy4wMi45My42NiAxLjcgMS41OCAxLjgzcTEuMi4xNCAxLjk5LS43N2wuMzItLjQzaC0yLjI2Yy0uMjQgMC0uMy0uMTUtLjIyLS4zNS4xNS0uMzYuNDMtLjk3LjYtMS4yN2EuMy4zIDAgMCAxIC4yOS0uMmg0LjI1cS0uMDEuNDgtLjA3Ljk2YTUgNSAwIDAgMS0uOTYgMi4yOSA1IDUgMCAwIDEtMy4zMyAxLjk4IDQgNCAwIDAgMS0zLjE0LS43NyAzLjcgMy43IDAgMCAxLTEuNDktMi42IDQuNiA0LjYgMCAwIDEgMS0zLjQyIDUuMiA1LjIgMCAwIDEgMy4yNy0yLjAyYzEuMS0uMiAyLjE1LS4wNyAzLjEuNTdxLjkyLjYyIDEuMzUgMS42NS4xLjE1LS4xMi4ybTMuODcgNi40NmE0LjQgNC40IDAgMCAxLTIuODUtMS4wMyAzLjcgMy43IDAgMCAxLTEuMjYtMi4yNSA0LjUgNC41IDAgMCAxIC45NC0zLjUzIDUgNSAwIDAgMSAzLjI4LTEuOTUgNC4zIDQuMyAwIDAgMSAzLjMzLjZjLjkyLjYyIDEuNSAxLjQ4IDEuNjQgMi42YTQuNSA0LjUgMCAwIDEtMS4zNCAzLjk2IDUuNCA1LjQgMCAwIDEtMi44IDEuNXEtLjQ4LjA3LS45NC4xbTIuNzgtNC43MnEwLS4yMi0uMDMtLjM4YTEuOTMgMS45MyAwIDAgMC0yLjM5LTEuNTYgMi41NSAyLjU1IDAgMCAwLTIuMDQgMi4wNGMtLjIxLjkuMjMgMS44MyAxLjA3IDIuMnEuOTguNDIgMS45LS4wNmEyLjYgMi42IDAgMCAwIDEuNS0yLjI0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS44MSAxMC4yM3EtLjA3IDAtLjAzLS4wNmwuMjQtLjMxcS4wNS0uMDYuMTMtLjA2aDQuMTdxLjA3IDAgLjA0LjA3bC0uMi4zcS0uMDQuMDYtLjEyLjA3ek0uMDUgMTEuMzFxLS4wNyAwLS4wNC0uMDZsLjI1LS4zMnEuMDQtLjA1LjEzLS4wNkg1LjdxLjA4LjAxLjA2LjA3bC0uMS4yOHEtLjAxLjA3LS4xLjA3em0yLjgzIDEuMDdxLS4wNyAwLS4wNC0uMDdsLjE2LS4zcS4wNC0uMDUuMTItLjA2aDIuMzRxLjA2IDAgLjA3LjA4bC0uMDMuMjhxLS4wMS4wOC0uMDguMDh6TTE1IDEwLjAybC0xLjk2LjUxYy0uMTcuMDUtLjE5LjA2LS4zNC0uMTEtLjE3LS4yLS4zLS4zMy0uNTUtLjQ1YTIgMiAwIDAgMC0yLjExLjE4cS0xLjIuNzgtMS4yIDIuMjJjLjAyLjkzLjY2IDEuNyAxLjU4IDEuODNxMS4yLjE0IDEuOTktLjc3bC4zMi0uNDNoLTIuMjZjLS4yNCAwLS4zLS4xNS0uMjItLjM1LjE1LS4zNi40My0uOTcuNi0xLjI3YS4zLjMgMCAwIDEgLjI5LS4yaDQuMjVxLS4wMS40OC0uMDcuOTZhNSA1IDAgMCAxLS45NiAyLjI5IDUgNSAwIDAgMS0zLjMzIDEuOTggNCA0IDAgMCAxLTMuMTQtLjc3IDMuNyAzLjcgMCAwIDEtMS40OS0yLjYgNC42IDQuNiAwIDAgMSAxLTMuNDIgNS4yIDUuMiAwIDAgMSAzLjI3LTIuMDJjMS4xLS4yIDIuMTUtLjA3IDMuMS41N3EuOTIuNjIgMS4zNSAxLjY1LjEuMTUtLjEyLjJtMy44NyA2LjQ2YTQuNCA0LjQgMCAwIDEtMi44NS0xLjAzIDMuNyAzLjcgMCAwIDEtMS4yNi0yLjI1IDQuNSA0LjUgMCAwIDEgLjk0LTMuNTMgNSA1IDAgMCAxIDMuMjgtMS45NSA0LjMgNC4zIDAgMCAxIDMuMzMuNmMuOTIuNjIgMS41IDEuNDggMS42NCAyLjZhNC41IDQuNSAwIDAgMS0xLjM0IDMuOTYgNS40IDUuNCAwIDAgMS0yLjggMS41cS0uNDguMDctLjk0LjFtMi43OC00LjcycTAtLjIyLS4wMy0uMzhhMS45MyAxLjkzIDAgMCAwLTIuMzktMS41NiAyLjU1IDIuNTUgMCAwIDAtMi4wNCAyLjA0Yy0uMjEuOS4yMyAxLjgzIDEuMDcgMi4ycS45OC40MiAxLjktLjA2YTIuNiAyLjYgMCAwIDAgMS41LTIuMjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GolangLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Go, brand colour #00ADD8. */
export function GolangLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Go", style, ...props }: GolangLogoProps) {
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

export default GolangLogo;
