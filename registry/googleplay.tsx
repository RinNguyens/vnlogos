// Google Play logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4MyI+PHRpdGxlPkdvb2dsZSBQbGF5PC90aXRsZT48cGF0aCBmaWxsPSIjZWE0MzM1IiBkPSJNMTE5LjU1MyAxMzQuOTE2IDEuMDYgMjU5LjA2MWEzMi4xNCAzMi4xNCAwIDAgMCA0Ny4wNjIgMTkuMDcxbDEzMy4zMjctNzUuOTM0eiIvPjxwYXRoIGZpbGw9IiNmYmJjMDQiIGQ9Ik0yMzkuMzcgMTEzLjgxNCAxODEuNzE1IDgwLjc5bC02NC44OTggNTYuOTUgNjUuMTYyIDY0LjI4IDU3LjIxNi0zMi42N2EzMS4zNDUgMzEuMzQ1IDAgMCAwIDAtNTUuNTM3eiIvPjxwYXRoIGZpbGw9IiM0Mjg1ZjQiIGQ9Ik0xLjA2IDIzLjQ4N0EzMC42IDMwLjYgMCAwIDAgMCAzMS42MXYyMTkuMzI3YTMyLjMgMzIuMyAwIDAgMCAxLjA2IDguMTI0bDEyMi41NTUtMTIwLjk2NnoiLz48cGF0aCBmaWxsPSIjMzRhODUzIiBkPSJtMTIwLjQzNiAxNDEuMjc0IDYxLjI3OC02MC40ODNMNDguNTY0IDQuNTAzQTMyLjg1IDMyLjg1IDAgMCAwIDMyLjA1MSAwQzE3LjY0NC0uMDI4IDQuOTc4IDkuNTM0IDEuMDYgMjMuMzk5eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtMjIuMDE4IDEzLjI5OC0zLjkxOSAyLjIxOC0zLjUxNS0zLjQ5MyAzLjU0My0zLjUyMSAzLjg5MSAyLjIwMmExLjQ5IDEuNDkgMCAwIDEgMCAyLjU5NE0xLjMzNy45MjRhMS41IDEuNSAwIDAgMC0uMTEyLjU2OHYyMS4wMTdjMCAuMjE3LjA0NS40MTkuMTI0LjZsMTEuMTU1LTExLjA4N3ptMTIuMjA3IDEwLjA2NSAzLjI1OC0zLjIzOEwzLjQ1LjE5NWExLjQ3IDEuNDcgMCAwIDAtLjk0Ni0uMTc5em0wIDIuMDY3LTExIDEwLjkzM2MuMjk4LjAzNi42MTItLjAxNi45MDYtLjE4M2wxMy4zMjQtNy41NHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type GoogleplayLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Play, brand colour #414141. */
export function GoogleplayLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Play", style, ...props }: GoogleplayLogoProps) {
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

export default GoogleplayLogo;
