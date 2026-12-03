// Vuetify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPlZ1ZXRpZnk8L3RpdGxlPjxwYXRoIGZpbGw9IiMxNjk3ZjYiIGQ9Im0xMzAuNzExIDQ5LjU2NC01MS4wNDMgODguNDI4TDEyOCAyMjEuNzU0bDY0LjAxNS0xMTAuODc3TDI1NiAwaC05Ni42OTJ6Ii8+PHBhdGggZmlsbD0iI2FlZGRmZiIgZD0ibTY0LjAxNSAxMTAuODc3IDMuMzUyIDUuODMxIDQ3Ljc0OC04Mi43NDJMMTM0LjczNCAwSDB6Ii8+PHBhdGggZmlsbD0iIzE4NjdjMCIgZD0iTTE1OS4zMDggMEMxODMuNTAzIDc5LjYyMyAxMjggMjIxLjc1NCAxMjggMjIxLjc1NGwtNDguMzMyLTgzLjc2MnoiLz48cGF0aCBmaWxsPSIjN2JjNmZmIiBkPSJNMTM0LjczNCAwQzMyLjc5NCAwIDY3LjM2NyAxMTYuNzA4IDY3LjM2NyAxMTYuNzA4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIyMiI+PHRpdGxlPlZ1ZXRpZnk8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTEzMC43MTEgNDkuNTY0LTUxLjA0MyA4OC40MjhMMTI4IDIyMS43NTRsNjQuMDE1LTExMC44NzdMMjU2IDBoLTk2LjY5MnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im02NC4wMTUgMTEwLjg3NyAzLjM1MiA1LjgzMSA0Ny43NDgtODIuNzQyTDEzNC43MzQgMEgweiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE1OS4zMDggMEMxODMuNTAzIDc5LjYyMyAxMjggMjIxLjc1NCAxMjggMjIxLjc1NGwtNDguMzMyLTgzLjc2MnoiLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xMzQuNzM0IDBDMzIuNzk0IDAgNjcuMzY3IDExNi43MDggNjcuMzY3IDExNi43MDh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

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
