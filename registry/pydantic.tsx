// Pydantic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlOTIwNjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIzLjgyNiAxNy4zMTYtNC4yMy01Ljg2Ni02Ljg0Ny05LjQ5NmMtLjM0OC0uNDgtMS4xNTEtLjQ4LTEuNDk3IDBsLTYuODQ1IDkuNDk0LTQuMjMzIDUuODY4YS45MjUuOTI1IDAgMCAwIC40NiAxLjQxN2wxMS4wNzggMy42MjZoLjAwMmEuOTIuOTIgMCAwIDAgLjU3MiAwaC4wMDJsMTEuMDc3LTMuNjI2Yy4yOC0uMDkyLjUtLjMxLjU5LS41OTJhLjkyLjkyIDAgMCAwLS4xMy0uODI1aC4wMDJaTTEyLjAwMSA0LjA3bDQuNDQgNi4xNTgtNC4xNTItMS4zNmMtLjAzMi0uMDEtLjA2Ni0uMDA4LS4wOTgtLjAxNmExIDEgMCAwIDAtLjA5Ni0uMDE2Yy0uMDMyLS4wMDQtLjA2Mi0uMDE2LS4wOTQtLjAxNnMtLjA2Mi4wMTItLjA5NC4wMTZhMSAxIDAgMCAwLS4wOTYuMDE2Yy0uMDMyLjAwNi0uMDY2LjAwNi0uMDk2LjAxNkw3LjU5IDEwLjIyMWwtLjAyNi4wMDggNC40NC02LjE1OGgtLjAwMlptLTYuMjczIDguNyA0LjgzNC0xLjU4My41MTYtLjE2OHY5LjE5TDIuNDEgMTcuMzcybDMuMzE3LTQuNlptNy4xOTcgNy40MzdWMTEuMDJsNS4zNSAxLjc1MiAzLjMxNiA0LjU5OC04LjY2NiAyLjgzOFoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuODMgMTcuMzItNC4yMy01Ljg3LTYuODUtOS41YS45Ni45NiAwIDAgMC0xLjUgMGwtNi44NCA5LjUtNC4yNCA1Ljg3YS45My45MyAwIDAgMCAuNDYgMS40MWwxMS4wOCAzLjYzYTEgMSAwIDAgMCAuNTggMGwxMS4wOC0zLjYzcS40NC0uMTQuNTktLjU5YTEgMSAwIDAgMC0uMTMtLjgyTTEyIDQuMDdsNC40NCA2LjE2LTQuMTUtMS4zNi0uMS0uMDItLjEtLjAxLS4wOS0uMDItLjEuMDItLjA5LjAxLS4xLjAyLTQuMTEgMS4zNWgtLjAzem0tNi4yNyA4LjcgNC44My0xLjU4LjUyLS4xN3Y5LjE5TDIuNCAxNy4zN3ptNy4yIDcuNDR2LTkuMTlsNS4zNSAxLjc1IDMuMzEgNC42eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type PydanticLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Pydantic, brand colour #E92063. */
export function PydanticLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Pydantic", style, ...props }: PydanticLogoProps) {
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

export default PydanticLogo;
