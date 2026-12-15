// Angular logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkFuZ3VsYXI8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYW5ndWxhci1hIiB4MT0iMjUuMSUiIHgyPSI5Ni4xJSIgeTE9IjkwLjklIiB5Mj0iNTUuMiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNlNDAwMzUiLz48c3RvcCBvZmZzZXQ9IjI0JSIgc3RvcC1jb2xvcj0iI2Y2MGE0OCIvPjxzdG9wIG9mZnNldD0iMzUuMiUiIHN0b3AtY29sb3I9IiNmMjA3NTUiLz48c3RvcCBvZmZzZXQ9IjQ5LjQlIiBzdG9wLWNvbG9yPSIjZGMwODdkIi8+PHN0b3Agb2Zmc2V0PSI3NC41JSIgc3RvcC1jb2xvcj0iIzk3MTdlNyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzZjMDBmNSIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhbmd1bGFyLWIiIHgxPSIyMS45JSIgeDI9IjY4LjQlIiB5MT0iMTIuMSUiIHkyPSI2OC4yJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMzFkOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmNWJlMSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhbmd1bGFyLWEpIiBkPSJtMjU2IDQ1LjItOS4yIDE0NS4xTDE1OC40IDB6bS02MS4yIDE4Ny43LTY2LjggMzgtNjYuOC0zOCAxMy42LTMzaDEwNi40ek0xMjggNzIuMmwzNSA4NS4xSDkzek05LjEgMTkwLjMgMCA0NS4yIDk3LjYgMHoiLz48cGF0aCBmaWxsPSJ1cmwoI2FuZ3VsYXItYikiIGQ9Im0yNTYgNDUuMi05LjIgMTQ1LjFMMTU4LjQgMHptLTYxLjIgMTg3LjctNjYuOCAzOC02Ni44LTM4IDEzLjYtMzNoMTA2LjR6TTEyOCA3Mi4ybDM1IDg1LjFIOTN6TTkuMSAxOTAuMyAwIDQ1LjIgOTcuNiAweiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkFuZ3VsYXI8L3RpdGxlPjxkZWZzPjxsaW5lYXJHcmFkaWVudCBpZD0iYW5ndWxhci1hIiB4MT0iMjUuMSUiIHgyPSI5Ni4xJSIgeTE9IjkwLjklIiB5Mj0iNTUuMiUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNlNDAwMzUiLz48c3RvcCBvZmZzZXQ9IjI0JSIgc3RvcC1jb2xvcj0iI2Y2MGE0OCIvPjxzdG9wIG9mZnNldD0iMzUuMiUiIHN0b3AtY29sb3I9IiNmMjA3NTUiLz48c3RvcCBvZmZzZXQ9IjQ5LjQlIiBzdG9wLWNvbG9yPSIjZGMwODdkIi8+PHN0b3Agb2Zmc2V0PSI3NC41JSIgc3RvcC1jb2xvcj0iIzk3MTdlNyIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzczMDVmZiIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJhbmd1bGFyLWIiIHgxPSIyMS45JSIgeDI9IjY4LjQlIiB5MT0iMTIuMSUiIHkyPSI2OC4yJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmMzFkOSIvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI2ZmNWJlMSIgc3RvcC1vcGFjaXR5PSIwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNhbmd1bGFyLWEpIiBkPSJtMjU2IDQ1LjItOS4yIDE0NS4xTDE1OC40IDB6bS02MS4yIDE4Ny43LTY2LjggMzgtNjYuOC0zOCAxMy42LTMzaDEwNi40ek0xMjggNzIuMmwzNSA4NS4xSDkzek05LjEgMTkwLjMgMCA0NS4yIDk3LjYgMHoiLz48cGF0aCBmaWxsPSJ1cmwoI2FuZ3VsYXItYikiIGQ9Im0yNTYgNDUuMi05LjIgMTQ1LjFMMTU4LjQgMHptLTYxLjIgMTg3LjctNjYuOCAzOC02Ni44LTM4IDEzLjYtMzNoMTA2LjR6TTEyOCA3Mi4ybDM1IDg1LjFIOTN6TTkuMSAxOTAuMyAwIDQ1LjIgOTcuNiAweiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3MSI+PHRpdGxlPkFuZ3VsYXI8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTI1NiA0NS4yLTkuMiAxNDUuMUwxNTguNCAwem0tNjEuMiAxODcuNy02Ni44IDM4LTY2LjgtMzggMTMuNi0zM2gxMDYuNHpNMTI4IDcyLjJsMzUgODUuMUg5M3pNOS4xIDE5MC4zIDAgNDUuMiA5Ny42IDB6Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJtMjU2IDQ1LjItOS4yIDE0NS4xTDE1OC40IDB6bS02MS4yIDE4Ny43LTY2LjggMzgtNjYuOC0zOCAxMy42LTMzaDEwNi40ek0xMjggNzIuMmwzNSA4NS4xSDkzek05LjEgMTkwLjMgMCA0NS4yIDk3LjYgMHoiLz48L3N2Zz4K\") center / contain no-repeat";

export type AngularLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Angular, brand colour #E40035. */
export function AngularLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Angular", style, ...props }: AngularLogoProps) {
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

export default AngularLogo;
