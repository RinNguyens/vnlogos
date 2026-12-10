// Auth0 logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjg1Ij48dGl0bGU+YXV0aDA8L3RpdGxlPjxwYXRoIGQ9Ik0yMjAuNDEyIDBoLTkyLjQxNWwyOC41NjIgODkuMDA2aDkyLjQxNmwtNzQuNzcgNTMuMDc3IDI4LjU3IDg5LjUxMWM0OC4xMjgtMzUuMDYgNjMuODU0LTg4LjEyIDQ2LjIwOC0xNDIuNTg4ek03LjAxOCA4OS4wMDZoOTIuNDE2TDEyNy45OTcgMEgzNS41ODl6Yy0xNy42NTUgNTQuNDY4LTEuOTIgMTA3LjUyOSA0Ni4yMDcgMTQyLjU4OGwyOC41NjMtODkuNTF6bTQ2LjIwOCAxNDIuNTg4IDc0Ljc3IDUyLjk3IDc0Ljc3LTUyLjk3LTc0Ljc3LTUzLjg0N3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjg1Ij48dGl0bGU+YXV0aDA8L3RpdGxlPjxwYXRoIGQ9Ik0yMjAuNDEyIDBoLTkyLjQxNWwyOC41NjIgODkuMDA2aDkyLjQxNmwtNzQuNzcgNTMuMDc3IDI4LjU3IDg5LjUxMWM0OC4xMjgtMzUuMDYgNjMuODU0LTg4LjEyIDQ2LjIwOC0xNDIuNTg4ek03LjAxOCA4OS4wMDZoOTIuNDE2TDEyNy45OTcgMEgzNS41ODl6Yy0xNy42NTUgNTQuNDY4LTEuOTIgMTA3LjUyOSA0Ni4yMDcgMTQyLjU4OGwyOC41NjMtODkuNTF6bTQ2LjIwOCAxNDIuNTg4IDc0Ljc3IDUyLjk3IDc0Ljc3LTUyLjk3LTc0Ljc3LTUzLjg0N3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuOTggNy40NDggMTkuNjIgMEg0LjM0N0wyLjAyIDcuNDQ4Yy0xLjM1MiA0LjMxMi4wMyA5LjIwNiAzLjgxNSAxMi4wMTVMMTIuMDA3IDI0bDYuMTU3LTQuNTUyYzMuNzU1LTIuODEgNS4xODItNy42ODggMy44MTUtMTIuMDE1bC02LjE2IDQuNTggMi4zNDMgNy40NS02LjE1Ny00LjU5Ny02LjE1OCA0LjU4IDIuMzU4LTcuNDMzLTYuMTg4LTQuNTUgNy42My0uMDQ1TDEyLjAwOCAwbDIuMzU2IDcuNDA0IDcuNjE1LjA0NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type Auth0LogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Auth0, brand colour #EB5424. */
export function Auth0Logo({ size = 48, variant = "icon", color = "currentColor", alt = "Auth0", style, ...props }: Auth0LogoProps) {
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

export default Auth0Logo;
