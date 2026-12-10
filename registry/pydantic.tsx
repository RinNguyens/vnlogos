// Pydantic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlOTIwNjMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTIzLjgyNiAxNy4zMTYtNC4yMy01Ljg2Ni02Ljg0Ny05LjQ5NmMtLjM0OC0uNDgtMS4xNTEtLjQ4LTEuNDk3IDBsLTYuODQ1IDkuNDk0LTQuMjMzIDUuODY4YS45MjUuOTI1IDAgMCAwIC40NiAxLjQxN2wxMS4wNzggMy42MjZoLjAwMmEuOTIuOTIgMCAwIDAgLjU3MiAwaC4wMDJsMTEuMDc3LTMuNjI2Yy4yOC0uMDkyLjUtLjMxLjU5LS41OTJhLjkyLjkyIDAgMCAwLS4xMy0uODI1aC4wMDJaTTEyLjAwMSA0LjA3bDQuNDQgNi4xNTgtNC4xNTItMS4zNmMtLjAzMi0uMDEtLjA2Ni0uMDA4LS4wOTgtLjAxNmExIDEgMCAwIDAtLjA5Ni0uMDE2Yy0uMDMyLS4wMDQtLjA2Mi0uMDE2LS4wOTQtLjAxNnMtLjA2Mi4wMTItLjA5NC4wMTZhMSAxIDAgMCAwLS4wOTYuMDE2Yy0uMDMyLjAwNi0uMDY2LjAwNi0uMDk2LjAxNkw3LjU5IDEwLjIyMWwtLjAyNi4wMDggNC40NC02LjE1OGgtLjAwMlptLTYuMjczIDguNyA0LjgzNC0xLjU4My41MTYtLjE2OHY5LjE5TDIuNDEgMTcuMzcybDMuMzE3LTQuNlptNy4xOTcgNy40MzdWMTEuMDJsNS4zNSAxLjc1MiAzLjMxNiA0LjU5OC04LjY2NiAyLjgzOFoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjMuODI2IDE3LjMxNi00LjIzLTUuODY2LTYuODQ3LTkuNDk2Yy0uMzQ4LS40OC0xLjE1MS0uNDgtMS40OTcgMGwtNi44NDUgOS40OTQtNC4yMzMgNS44NjhhLjkyNS45MjUgMCAwIDAgLjQ2IDEuNDE3bDExLjA3OCAzLjYyNmguMDAyYS45Mi45MiAwIDAgMCAuNTcyIDBoLjAwMmwxMS4wNzctMy42MjZjLjI4LS4wOTIuNS0uMzEuNTktLjU5MmEuOTIuOTIgMCAwIDAtLjEzLS44MjVoLjAwMlpNMTIuMDAxIDQuMDdsNC40NCA2LjE1OC00LjE1Mi0xLjM2Yy0uMDMyLS4wMS0uMDY2LS4wMDgtLjA5OC0uMDE2YTEgMSAwIDAgMC0uMDk2LS4wMTZjLS4wMzItLjAwNC0uMDYyLS4wMTYtLjA5NC0uMDE2cy0uMDYyLjAxMi0uMDk0LjAxNmExIDEgMCAwIDAtLjA5Ni4wMTZjLS4wMzIuMDA2LS4wNjYuMDA2LS4wOTYuMDE2TDcuNTkgMTAuMjIxbC0uMDI2LjAwOCA0LjQ0LTYuMTU4aC0uMDAyWm0tNi4yNzMgOC43IDQuODM0LTEuNTgzLjUxNi0uMTY4djkuMTlMMi40MSAxNy4zNzJsMy4zMTctNC42Wm03LjE5NyA3LjQzN1YxMS4wMmw1LjM1IDEuNzUyIDMuMzE2IDQuNTk4LTguNjY2IDIuODM4WiIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
