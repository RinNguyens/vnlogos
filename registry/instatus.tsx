// Instatus logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0ZWUzYzIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE3IDIxLjAzYTkuNjUgOS42NSAwIDAgMCA1LjA1LTkuNTcgMzcgMzcgMCAwIDAtMy44NyAzLjcgMzUgMzUgMCAwIDAtNSA2Ljk4QTEwIDEwIDAgMCAwIDE3IDIxLjAzTTMuNiAxOC40NmMtMS4zNCAxLjgyLTIuMzggNC41LTEuMyA1LjMxIDEuNTEgMS4xNCA4LjQtMi4wMSAxMy45LTguOFMyMy41MyAxLjE3IDIxLjA4LjA5Yy0xLjEyLS41LTMuNDggMS4wOS00Ljg0IDIuNGwuNTkuMzFjMS4zMy0uODUgMy41NS0xLjczIDEuNSAxLjk4bC0uMDMuMDVBOS43IDkuNyAwIDAgMCA3LjkyIDRhOS42NSA5LjY1IDAgMCAwLTMuOTggMTMuMDUgMTAgMTAgMCAwIDAgMi4yNyAyLjgyYy0zLjU2IDIuNzUtMi43LjM2LTIuMi0uODJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcgMjEuMDNhOS42NSA5LjY1IDAgMCAwIDUuMDUtOS41NyAzNyAzNyAwIDAgMC0zLjg3IDMuNyAzNSAzNSAwIDAgMC01IDYuOThBMTAgMTAgMCAwIDAgMTcgMjEuMDNNMy42IDE4LjQ2Yy0xLjM0IDEuODItMi4zOCA0LjUtMS4zIDUuMzEgMS41MSAxLjE0IDguNC0yLjAxIDEzLjktOC44UzIzLjUzIDEuMTcgMjEuMDguMDljLTEuMTItLjUtMy40OCAxLjA5LTQuODQgMi40bC41OS4zMWMxLjMzLS44NSAzLjU1LTEuNzMgMS41IDEuOThsLS4wMy4wNUE5LjcgOS43IDAgMCAwIDcuOTIgNGE5LjY1IDkuNjUgMCAwIDAtMy45OCAxMy4wNSAxMCAxMCAwIDAgMCAyLjI3IDIuODJjLTMuNTYgMi43NS0yLjcuMzYtMi4yLS44MnoiLz48L3N2Zz4K\") center / contain no-repeat";

export type InstatusLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Instatus, brand colour #4EE3C2. */
export function InstatusLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Instatus", style, ...props }: InstatusLogoProps) {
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

export default InstatusLogo;
