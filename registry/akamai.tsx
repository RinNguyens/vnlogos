// Akamai logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDk2ZDYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEzLjA1NSAwQzYuMzg0IDAgLjk2IDUuMzguOTYgMTIuMDA4UzYuMzcgMjQgMTMuMDU1IDI0Yy42MTcgMCAuNjQ1LS4zNTcuMDg2LS41My00LjkzNS0xLjUwNi04LjUzNS02LjA2OC04LjUzNS0xMS40NjIgMC01LjQ2NiAzLjY3Mi0xMC4wNyA4LjY5My0xMS41Mi41MTYtLjE0My4zNzMtLjQ4OC0uMjQ0LS40ODhtMi4zMjQgMS44MjJhOS41MiA5LjUyIDAgMCAwLTkuNTI1IDkuNTI2YzAgMS4yMTkuMjI4IDIuMzgxLjY0NCAzLjQ0My4xNzIuNDU5LjQ0NS40NTguNDAyLjAxNGExMSAxMSAwIDAgMS0uMDU2LS45NzUgOS41MiA5LjUyIDAgMCAxIDkuNTI1LTkuNTI1YzQuOTc4IDAgNi40NyAyLjIyMyA2LjY1NiAyLjA4LjIwMS0uMTU4LTEuODA3LTQuNTYzLTcuNjQ2LTQuNTYzbS40NjkgNC4wN2E4LjczIDguNzMgMCAwIDAtNS4xMDQgMS44NTZjLS4yNTguMi0uMTU3LjMyOC4xNDUuMiAyLjQ2Ny0xLjA3NyA1LjU4LTEuMTA1IDguNjM3LS4wNDQgMi4wNS43MTggMy4yNCAxLjczNyAzLjM0MSAxLjY5NC4xNTgtLjA3Mi0xLjE5MS0yLjIyMy0zLjY0NC0zLjE0MWE4LjggOC44IDAgMCAwLTMuMzc1LS41NjQiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTMuMDYgMEM2LjM4IDAgLjk2IDUuMzguOTYgMTJzNS40MSAxMiAxMi4xIDEyYy42MSAwIC42NC0uMzYuMDgtLjUzYTEyIDEyIDAgMCAxLTguNTMtMTEuNDZBMTIgMTIgMCAwIDEgMTMuMy40OWMuNTEtLjE1LjM3LS40OS0uMjUtLjQ5bTIuMzMgMS44MmE5LjUgOS41IDAgMCAwLTkuNTMgOS41M3EuMDEgMS44NC42NSAzLjQ0Yy4xNy40Ni40NC40Ni40LjAxYTExIDExIDAgMCAxLS4wNi0uOTcgOS41IDkuNSAwIDAgMSA5LjUzLTkuNTNjNC45OCAwIDYuNDcgMi4yMyA2LjY1IDIuMDguMi0uMTUtMS44LTQuNTYtNy42NC00LjU2bS40NyA0LjA3YTguNyA4LjcgMCAwIDAtNS4xIDEuODZjLS4yNi4yLS4xNi4zMy4xNC4yIDIuNDctMS4wOCA1LjU4LTEuMSA4LjY0LS4wNSAyLjA1LjcyIDMuMjQgMS43NCAzLjM0IDEuNy4xNS0uMDctMS4yLTIuMjMtMy42NS0zLjE0YTkgOSAwIDAgMC0zLjM3LS41NyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AkamaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Akamai, brand colour #0096D6. */
export function AkamaiLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Akamai", style, ...props }: AkamaiLogoProps) {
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

export default AkamaiLogo;
