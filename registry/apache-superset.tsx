// Superset logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCI+PHRpdGxlPlN1cGVyc2V0PC90aXRsZT48cGF0aCBmaWxsPSIjNDg0ODQ4IiBkPSJNMTkwLjIgMGMtMjIgMC00Mi4yIDEyLjMtNjEuNyAzNEMxMDkuMyAxMiA4OC43IDAgNjUuOCAwIDI3LjggMCAwIDI3LjEgMCA2My43UzI3LjggMTI3IDY1LjggMTI3YzIzLjQgMCA0MS41LTExIDYxLjctMzIuOCAxOS41IDIyIDM5LjQgMzIuOSA2Mi43IDMyLjkgMzggMCA2NS44LTI2LjggNjUuOC02My40QzI1NiAyNyAyMjguMyAwIDE5MC4yIDBNNjYuMSA4OC43QzQ5LjkgODguNyA0MC4zIDc4IDQwLjMgNjRTNTAgMzkgNjYuMSAzOWMxMy41IDAgMjQuNiAxMSAzNi42IDI1LjctMTEuMyAxMy43LTIzLjMgMjQtMzYuNiAyNG0xMjMgMGMtMTMuNCAwLTI0LjctMTAuNi0zNi43LTI0LjcgMTIuMy0xNC43IDIzLTI1IDM2LjctMjUgMTYgMCAyNS42IDExLjEgMjUuNiAyNXMtOS41IDI0LjctMjUuNiAyNC43Ii8+PHBhdGggZmlsbD0iIzIwYTdjOSIgZD0ibTE1Ni4xIDExOCAyNS42LTMwLjZjLTEwLjItMy0xOS42LTEyLjItMjkuMy0yMy42bC0yNSAzMC40YTExMiAxMTIgMCAwIDAgMjguNyAyMy44bS0yNy42LTg0LjFBMTE1IDExNSAwIDAgMCAxMDAgOS42TDc0LjQgNDAuNWM5LjggMy40IDE4LjQgMTIuMSAyNy41IDIzLjNsMSAuN3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCI+PHRpdGxlPlN1cGVyc2V0PC90aXRsZT48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTkwLjIgMGMtMjIgMC00Mi4yIDEyLjMtNjEuNyAzNEMxMDkuMyAxMiA4OC43IDAgNjUuOCAwIDI3LjggMCAwIDI3LjEgMCA2My43UzI3LjggMTI3IDY1LjggMTI3YzIzLjQgMCA0MS41LTExIDYxLjctMzIuOCAxOS41IDIyIDM5LjQgMzIuOSA2Mi43IDMyLjkgMzggMCA2NS44LTI2LjggNjUuOC02My40QzI1NiAyNyAyMjguMyAwIDE5MC4yIDBNNjYuMSA4OC43QzQ5LjkgODguNyA0MC4zIDc4IDQwLjMgNjRTNTAgMzkgNjYuMSAzOWMxMy41IDAgMjQuNiAxMSAzNi42IDI1LjctMTEuMyAxMy43LTIzLjMgMjQtMzYuNiAyNG0xMjMgMGMtMTMuNCAwLTI0LjctMTAuNi0zNi43LTI0LjcgMTIuMy0xNC43IDIzLTI1IDM2LjctMjUgMTYgMCAyNS42IDExLjEgMjUuNiAyNXMtOS41IDI0LjctMjUuNiAyNC43Ii8+PHBhdGggZmlsbD0iIzIwYTdjOSIgZD0ibTE1Ni4xIDExOCAyNS42LTMwLjZjLTEwLjItMy0xOS42LTEyLjItMjkuMy0yMy42bC0yNSAzMC40YTExMiAxMTIgMCAwIDAgMjguNyAyMy44bS0yNy42LTg0LjFBMTE1IDExNSAwIDAgMCAxMDAgOS42TDc0LjQgNDAuNWM5LjggMy40IDE4LjQgMTIuMSAyNy41IDIzLjNsMSAuN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCI+PHRpdGxlPlN1cGVyc2V0PC90aXRsZT48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0xOTAuMiAwYy0yMiAwLTQyLjIgMTIuMy02MS43IDM0QzEwOS4zIDEyIDg4LjcgMCA2NS44IDAgMjcuOCAwIDAgMjcuMSAwIDYzLjdTMjcuOCAxMjcgNjUuOCAxMjdjMjMuNCAwIDQxLjUtMTEgNjEuNy0zMi44IDE5LjUgMjIgMzkuNCAzMi45IDYyLjcgMzIuOSAzOCAwIDY1LjgtMjYuOCA2NS44LTYzLjRDMjU2IDI3IDIyOC4zIDAgMTkwLjIgME02Ni4xIDg4LjdDNDkuOSA4OC43IDQwLjMgNzggNDAuMyA2NFM1MCAzOSA2Ni4xIDM5YzEzLjUgMCAyNC42IDExIDM2LjYgMjUuNy0xMS4zIDEzLjctMjMuMyAyNC0zNi42IDI0bTEyMyAwYy0xMy40IDAtMjQuNy0xMC42LTM2LjctMjQuNyAxMi4zLTE0LjcgMjMtMjUgMzYuNy0yNSAxNiAwIDI1LjYgMTEuMSAyNS42IDI1cy05LjUgMjQuNy0yNS42IDI0LjciLz48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im0xNTYuMSAxMTggMjUuNi0zMC42Yy0xMC4yLTMtMTkuNi0xMi4yLTI5LjMtMjMuNmwtMjUgMzAuNGExMTIgMTEyIDAgMCAwIDI4LjcgMjMuOG0tMjcuNi04NC4xQTExNSAxMTUgMCAwIDAgMTAwIDkuNkw3NC40IDQwLjVjOS44IDMuNCAxOC40IDEyLjEgMjcuNSAyMy4zbDEgLjd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ApacheSupersetLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Superset, brand colour #484848. */
export function ApacheSupersetLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Superset", style, ...props }: ApacheSupersetLogoProps) {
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

export default ApacheSupersetLogo;
