// Dependabot logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI3NCI+PHRpdGxlPkRlcGVuZGFib3Q8L3RpdGxlPjxwYXRoIGZpbGw9IiMyYjY0Y2YiIGQ9Ik0xMTguOCAyLjJhMjAgMjAgMCAwIDEgMTguNCAwbDEwOS42IDcxLjVjNSAyLjkgOS4yIDEwIDkuMiAxNS44VjE4M2EyMCAyMCAwIDAgMS05LjIgMTUuOGwtMTA5LjYgNzIuNmMtNSAyLjktMTMuMyAyLjktMTguNCAwTDkuMiAxOTguN2MtNS0yLjktOS4yLTEwLTkuMi0xNS44Vjg5LjVhMjAgMjAgMCAwIDEgOS4yLTE1Ljh6Ii8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTE0My4xIDYwYzEgMCAyIC44IDIgMS45djMyLjRoNDMuMWE4LjYgOC42IDAgMCAxIDguNyA4LjZ2MzMuOWg1YTMgMyAwIDAgMSAyLjggMi45VjE2OGEzIDMgMCAwIDEtMi44IDIuOWgtNXYxN2E4LjYgOC42IDAgMCAxLTguNyA4LjZoLTEyMGE4LjYgOC42IDAgMCAxLTguNi04LjZ2LTE3SDU0YTMgMyAwIDAgMS0yLjgtMi45di0yOC4zYTMgMyAwIDAgMSAyLjgtM2g1LjVWMTAzYTguNiA4LjYgMCAwIDEgOC42LTguNmg2OXYtOS4xaC0xNS41YTIgMiAwIDAgMS0xLjktMlY2MmMwLTEgLjktMiAyLTJ6bTIzLjcgNzQuNy0xMC44IDExYTMgMyAwIDAgMS00LjIgMEwxNDggMTQyYTMgMyAwIDAgMC00LjMgMGwtMy43IDMuOGEzIDMgMCAwIDAgMCA0LjJsMTEuNyAxMS44YTMgMyAwIDAgMCA0LjIgMGwxOC43LTE5YTMgMyAwIDAgMCAwLTQuM2wtMy43LTMuN2EzIDMgMCAwIDAtNC4yIDBtLTU2LjcgMC0xMC43IDEwLjlhMyAzIDAgMCAxLTQuMyAwbC0zLjYtMy43YTMgMyAwIDAgMC00LjMgMGwtMy43IDMuOGEzIDMgMCAwIDAgMCA0LjJMOTUgMTYxLjhhMyAzIDAgMCAwIDQuMyAwbDE4LjctMTlhMyAzIDAgMCAwIDAtNC4zbC0zLjctMy43YTMgMyAwIDAgMC00LjMgMCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTAuOTUuMzFhMS45IDEuOSAwIDAgMSAyLjEgMGw5LjMzIDYuMTJjLjU1LjM2Ljg3Ljk2Ljg3IDEuNnY3LjkzYTEuOSAxLjkgMCAwIDEtLjg3IDEuNmwtOS4zMyA2LjEzYTEuOSAxLjkgMCAwIDEtMi4xIDBsLTkuMzMtNi4xMmExLjkgMS45IDAgMCAxLS44Ny0xLjZWOC4wM2MwLS42NS4zMy0xLjI1Ljg3LTEuNnptMS44IDcuMTl2Ljc1aC02QS43NS43NSAwIDAgMCA2IDl2M2gtLjVhLjI1LjI1IDAgMCAwLS4yNS4yNXYyLjVjMCAuMTQuMTEuMjUuMjUuMjVINnYxLjVjMCAuNDIuMzQuNzUuNzUuNzVoMTAuNWEuNzUuNzUgMCAwIDAgLjc1LS43NVYxNWguNWEuMjUuMjUgMCAwIDAgLjI1LS4yNXYtMi41YS4yNS4yNSAwIDAgMC0uMjUtLjI1SDE4VjlhLjc1Ljc1IDAgMCAwLS43NS0uNzVIMTMuNVY1LjVhLjI1LjI1IDAgMCAwLS4yNS0uMjVIMTEuNWEuMjUuMjUgMCAwIDAtLjI1LjI1djEuNzVjMCAuMTQuMTEuMjUuMjUuMjV6bTMuMjkgNS4wOS0xLjU4IDEuNTdhLjMuMyAwIDAgMS0uNDIgMGwtLjk1LS45NWEuMy4zIDAgMCAxIDAtLjQybC4zMi0uMzNhLjMuMyAwIDAgMSAuNDMgMGwuNC40MiAxLjA1LTEuMDRhLjMuMyAwIDAgMSAuNDIgMGwuMzMuMzJhLjMuMyAwIDAgMSAwIC40M20tNi41OCAxLjU3YS4zLjMgMCAwIDEtLjQyIDBsLS45NS0uOTVhLjMuMyAwIDAgMSAwLS40MmwuMzItLjMzYS4zLjMgMCAwIDEgLjQzIDBsLjQxLjQxIDEuMDQtMS4wM2EuMy4zIDAgMCAxIC40MiAwbC4zMy4zMmEuMy4zIDAgMCAxIDAgLjQzeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type DependabotLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Dependabot, brand colour #025E8C. */
export function DependabotLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Dependabot", style, ...props }: DependabotLogoProps) {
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

export default DependabotLogo;
