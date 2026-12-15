// Vuetify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPlZ1ZXRpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMxNjk3ZjYiIGQ9Im0xMzAuNyA0OS42LTUxIDg4LjQgNDguMyA4My44IDY0LTExMUwyNTYgMGgtOTYuN3oiLz48cGF0aCBmaWxsPSIjYWVkZGZmIiBkPSJtNjQgMTEwLjkgMy40IDUuOEwxMTUgMzRsMTkuNi0zNEgweiIvPjxwYXRoIGZpbGw9IiMxODY3YzAiIGQ9Ik0xNTkuMyAwQzE4My41IDc5LjYgMTI4IDIyMS44IDEyOCAyMjEuOEw3OS43IDEzOHoiLz48cGF0aCBmaWxsPSIjN2JjNmZmIiBkPSJNMTM0LjcgMGMtMTAyIDAtNjcuMyAxMTYuNy02Ny4zIDExNi43eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPlZ1ZXRpZnk8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTEzMC43IDQ5LjYtNTEgODguNCA0OC4zIDgzLjggNjQtMTExTDI1NiAwaC05Ni43ek02NCAxMTAuOWwzLjQgNS44TDExNSAzNGwxOS42LTM0SDB6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTU5LjMgMEMxODMuNSA3OS42IDEyOCAyMjEuOCAxMjggMjIxLjhMNzkuNyAxMzh6bS0yNC42IDBjLTEwMiAwLTY3LjMgMTE2LjctNjcuMyAxMTYuN3oiLz48L3N2Zz4K\") center / contain no-repeat";

export type VuetifyjsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Vuetify, brand colour #1697F6. */
export function VuetifyjsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Vuetify", style, ...props }: VuetifyjsLogoProps) {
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

export default VuetifyjsLogo;
