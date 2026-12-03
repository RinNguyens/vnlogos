// Airtable logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNSI+PHBhdGggZmlsbD0iI2ZmYmYwMCIgZD0iTTExNC4yNTkgMi43MDEgMTguODYgNDIuMTc2Yy01LjMwNSAyLjE5NS01LjI1IDkuNzMuMDg5IDExLjg0N2w5NS43OTcgMzcuOTg5YTM1LjU0IDM1LjU0IDAgMCAwIDI2LjIwOCAwbDk1Ljc5OS0zNy45OWM1LjMzNy0yLjExNSA1LjM5My05LjY1LjA4Ni0xMS44NDZMMTQxLjQ0MiAyLjdhMzUuNTUgMzUuNTUgMCAwIDAtMjcuMTgzIDAiLz48cGF0aCBmaWxsPSIjMjZiNWY4IiBkPSJNMTM2LjM1IDExMi43NTd2OTQuOTAyYzAgNC41MTQgNC41NSA3LjYwNSA4Ljc0NiA1Ljk0MmwxMDYuNzQ4LTQxLjQzNWE2LjM5IDYuMzkgMCAwIDAgNC4wMzUtNS45NDFWNzEuMzIyYzAtNC41MTQtNC41NTEtNy42MDQtOC43NDctNS45NDFsLTEwNi43NDggNDEuNDM0YTYuMzkgNi4zOSAwIDAgMC00LjAzNSA1Ljk0MiIvPjxwYXRoIGZpbGw9IiNlZDMwNDkiIGQ9Im0xMTEuNDIzIDExNy42NTQtMzEuNjggMTUuMjk2LTMuMjE3IDEuNTU1TDkuNjUgMTY2LjU0OEM1LjQxMSAxNjguNTkzIDAgMTY1LjUwNCAwIDE2MC43OTVWNzEuNzJjMC0xLjcwNC44NzQtMy4xNzUgMi4wNDYtNC4yODNhNy4zIDcuMyAwIDAgMSAxLjYxOC0xLjIxM2MxLjU5OC0uOTU5IDMuODc4LTEuMjE1IDUuODE2LS40NDhsMTAxLjQxIDQwLjE4YzUuMTU1IDIuMDQ1IDUuNTYgOS4yNjguNTMzIDExLjY5NyIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjI1IiBkPSJtMTExLjQyMyAxMTcuNjU0LTMxLjY4IDE1LjI5NkwyLjA0NSA2Ny40MzhhNy4zIDcuMyAwIDAgMSAxLjYxOC0xLjIxM2MxLjU5OC0uOTU5IDMuODc4LTEuMjE1IDUuODE2LS40NDhsMTAxLjQxIDQwLjE4YzUuMTU1IDIuMDQ1IDUuNTYgOS4yNjguNTMzIDExLjY5NyIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIxNSI+PHBhdGggZmlsbD0iI2ZmYmYwMCIgZD0iTTExNC4yNTkgMi43MDEgMTguODYgNDIuMTc2Yy01LjMwNSAyLjE5NS01LjI1IDkuNzMuMDg5IDExLjg0N2w5NS43OTcgMzcuOTg5YTM1LjU0IDM1LjU0IDAgMCAwIDI2LjIwOCAwbDk1Ljc5OS0zNy45OWM1LjMzNy0yLjExNSA1LjM5My05LjY1LjA4Ni0xMS44NDZMMTQxLjQ0MiAyLjdhMzUuNTUgMzUuNTUgMCAwIDAtMjcuMTgzIDAiLz48cGF0aCBmaWxsPSIjMjZiNWY4IiBkPSJNMTM2LjM1IDExMi43NTd2OTQuOTAyYzAgNC41MTQgNC41NSA3LjYwNSA4Ljc0NiA1Ljk0MmwxMDYuNzQ4LTQxLjQzNWE2LjM5IDYuMzkgMCAwIDAgNC4wMzUtNS45NDFWNzEuMzIyYzAtNC41MTQtNC41NTEtNy42MDQtOC43NDctNS45NDFsLTEwNi43NDggNDEuNDM0YTYuMzkgNi4zOSAwIDAgMC00LjAzNSA1Ljk0MiIvPjxwYXRoIGZpbGw9IiNlZDMwNDkiIGQ9Im0xMTEuNDIzIDExNy42NTQtMzEuNjggMTUuMjk2LTMuMjE3IDEuNTU1TDkuNjUgMTY2LjU0OEM1LjQxMSAxNjguNTkzIDAgMTY1LjUwNCAwIDE2MC43OTVWNzEuNzJjMC0xLjcwNC44NzQtMy4xNzUgMi4wNDYtNC4yODNhNy4zIDcuMyAwIDAgMSAxLjYxOC0xLjIxM2MxLjU5OC0uOTU5IDMuODc4LTEuMjE1IDUuODE2LS40NDhsMTAxLjQxIDQwLjE4YzUuMTU1IDIuMDQ1IDUuNTYgOS4yNjguNTMzIDExLjY5NyIvPjxwYXRoIGZpbGwtb3BhY2l0eT0iLjI1IiBkPSJtMTExLjQyMyAxMTcuNjU0LTMxLjY4IDE1LjI5NkwyLjA0NSA2Ny40MzhhNy4zIDcuMyAwIDAgMSAxLjYxOC0xLjIxM2MxLjU5OC0uOTU5IDMuODc4LTEuMjE1IDUuODE2LS40NDhsMTAxLjQxIDQwLjE4YzUuMTU1IDIuMDQ1IDUuNTYgOS4yNjguNTMzIDExLjY5NyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOTkyIDEuOTY2Yy0uNDM0IDAtLjg3LjA4Ni0xLjI4LjI1N0wxLjc3OSA1LjkxN2MtLjUwMy4yMDgtLjQ5LjkwOC4wMTIgMS4xMTZsOC45ODIgMy41NThhMy4yNyAzLjI3IDAgMCAwIDIuNDU0IDBsOC45ODItMy41NThjLjUwMy0uMTk2LjUwMy0uOTA4LjAxMi0xLjExNmwtOC45NTctMy42OTRhMy4zIDMuMyAwIDAgMC0xLjI3Mi0uMjU3TTIzLjQgOC4wNTZhLjYuNiAwIDAgMC0uMjIyLjA0NWwtMTAuMDEyIDMuODc3YS42MS42MSAwIDAgMC0uMzguNTY0djguODk2YS42LjYgMCAwIDAgLjgyMS41NTJMMjMuNjIgMTguMWEuNTguNTggMCAwIDAgLjM4LS41NTFWOC42NTNhLjYuNiAwIDAgMC0uNi0uNTk2ek0uNjc2IDguMDk1YS42NC42NCAwIDAgMC0uNDguMTlDLjA4NiA4LjM5NiAwIDguNTMgMCA4LjY5djguMzU1YzAgLjQ0Mi41MTUuNzM3LjkwOC41NGw2LjI3LTMuMDA2LjMwNy0uMTQ3IDIuOTY5LTEuNDM2Yy40NjYtLjIyLjQzLS45MDgtLjA2MS0xLjA5MkwuODgzIDguMTM4YS42LjYgMCAwIDAtLjIwNy0uMDQ0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AirtableLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Airtable, brand colour #18BFFF. */
export function AirtableLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Airtable", style, ...props }: AirtableLogoProps) {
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

export default AirtableLogo;
