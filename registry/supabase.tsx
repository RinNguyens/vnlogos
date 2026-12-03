// Supabase logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI2MyI+PHRpdGxlPnN1cGFiYXNlPC90aXRsZT48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InN1cGFiYXNlLWEiIHgxPSIyMC44NjIlIiB4Mj0iNjMuNDI2JSIgeTE9IjIwLjY4NyUiIHkyPSI0NC4wNzElIj48c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjQ5MzYxIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjM2VjZjhlIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9InN1cGFiYXNlLWIiIHgxPSIxLjk5MSUiIHgyPSIyMS40MDMlIiB5MT0iLTEzLjE1OCUiIHkyPSIzNC43MDglIj48c3RvcCBvZmZzZXQ9IjAlIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLW9wYWNpdHk9IjAiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cGF0aCBmaWxsPSJ1cmwoI3N1cGFiYXNlLWEpIiBkPSJNMTQ5LjYwMiAyNTguNTc5Yy02LjcxOCA4LjQ2LTIwLjMzOCAzLjgyNC0yMC41LTYuOTc3bC0yLjM2Ny0xNTcuOTg0aDEwNi4yMjljMTkuMjQgMCAyOS45NzEgMjIuMjIzIDE4LjAwNyAzNy4yOTJ6Ii8+PHBhdGggZmlsbD0idXJsKCNzdXBhYmFzZS1iKSIgZmlsbC1vcGFjaXR5PSIuMiIgZD0iTTE0OS42MDIgMjU4LjU3OWMtNi43MTggOC40Ni0yMC4zMzggMy44MjQtMjAuNS02Ljk3N2wtMi4zNjctMTU3Ljk4NGgxMDYuMjI5YzE5LjI0IDAgMjkuOTcxIDIyLjIyMyAxOC4wMDcgMzcuMjkyeiIvPjxwYXRoIGZpbGw9IiMzZWNmOGUiIGQ9Ik0xMDYuMzk5IDQuMzdjNi43MTctOC40NjEgMjAuMzM4LTMuODI2IDIwLjUgNi45NzZsMS4wMzcgMTU3Ljk4NEgyMy4wMzdjLTE5LjI0MSAwLTI5Ljk3My0yMi4yMjMtMTguMDA4LTM3LjI5MnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuOSAxLjAzNmMtLjAxNS0uOTg2LTEuMjYtMS40MS0xLjg3NC0uNjM3TC43NjQgMTIuMDVDLS4zMyAxMy40MjcuNjUgMTUuNDU1IDIuNDA5IDE1LjQ1NWg5LjU3OWwuMTEzIDcuNTFjLjAxNC45ODUgMS4yNTkgMS40MDggMS44NzMuNjM2bDkuMjYyLTExLjY1M2MxLjA5My0xLjM3NS4xMTMtMy40MDMtMS42NDUtMy40MDNoLTkuNjQyeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type SupabaseLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Supabase, brand colour #3FCF8E. */
export function SupabaseLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Supabase", style, ...props }: SupabaseLogoProps) {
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

export default SupabaseLogo;
