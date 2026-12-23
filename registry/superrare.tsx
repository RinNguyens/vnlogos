// SuperRare logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTAuOCAyNTAgMjUwIj48cGF0aCBkPSJtNTMuNCAyMi44LTIuNyAzQTI0NSAyNDUgMCAwIDEgNDAgMzdMMjkuOSA0OCAxMy43IDY1LjRsLTEyIDEyLjhMMCA4MGwxLjcgMmE5MzAgOTMwIDAgMCAxIDE5LjIgMjIuN2w0LjcgNS41IDE4LjUgMjIgNCA0LjYgMTMuMyAxNS44IDIwLjcgMjQuNSAzLjUgNC4yIDIuNyAzIDQuOCA1LjggOS45IDExLjcgMiAyLjMgMi41IDMgNS41IDYuNiAzLjEgMy42IDggOS4zIDEgMSAuOC0xIDEyLjUtMTQuNyA4LjEtOS43YzEuNi0xLjggMy42LTQgNC4zLTVsNy40LTguNyA1LjQtNi4zIDktMTAuOCAzLjUtNC4yYTY1OCA2NTggMCAwIDAgMTYuNy0xOS42bDUuMy02LjQgNC41LTUuMyA2LjYtNy44IDYtNyA1LjctNi43IDIuNi0zLjIgOS0xMC42IDUuNC02LjMgMy0zLjYgMi42LTMgMy4zLTQgMi4zLTIuNiAxLTEtMi4yLTIuNC0yNC41LTI2LjItOS05LjYtOS4yLTkuOC04LjItOC44LTIuMS0yLjNINTUuMnptMTI3LjggMTguNUwxOTIgNTNsOS4xIDkuOSAxNS44IDE3YzAgLjItMS44IDIuNC00LjUgNS42bC0yLjYgMy4xLTUuMyA2LjNMMjAxIDk5bC0zLjYgNC4zYTE1OSAxNTkgMCAwIDEtNy41IDguOGwtNS41IDYuNS0zLjQgNC0yLjUgMy04LjIgOS44LTMuNSA0LjEtNS41IDYuNS01LjUgNi41LTMgMy41LTIuNiAzLjEtMy42IDQuMi03LjggOWMtLjIgMC0xLjUtMS40LTIuOC0zbC0zLjEtMy43LTEyLjMtMTQuNS0yLjUtMy0yLjItMi42LTMtMy40LTMuNC00LjItMi42LTMtMi0yLjQtMi45LTMuMy0yLjUtMy4xLTUuNC02LjNMODUgMTA5bC02LjItNy40LTItMi4zLTQuOS01LjgtNy04LjMtNC4yLTUuMWMwLS4zIDIuMy0zIDQuNi01LjNhMTcwNiAxNzA2IDAgMCAwIDI4LjItMzAuMmwzLjgtNC4xaDgzeiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgLTAuOCAyNTAgMjUwIj48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Im01My40IDIyLjgtMi43IDNBMjQ1IDI0NSAwIDAgMSA0MCAzN0wyOS45IDQ4IDEzLjcgNjUuNGwtMTIgMTIuOEwwIDgwbDEuNyAyYTkzMCA5MzAgMCAwIDEgMTkuMiAyMi43bDQuNyA1LjUgMTguNSAyMiA0IDQuNiAxMy4zIDE1LjggMjAuNyAyNC41IDMuNSA0LjIgMi43IDMgNC44IDUuOCA5LjkgMTEuNyAyIDIuMyAyLjUgMyA1LjUgNi42IDMuMSAzLjYgOCA5LjMgMSAxIC44LTEgMTIuNS0xNC43IDguMS05LjdjMS42LTEuOCAzLjYtNCA0LjMtNWw3LjQtOC43IDUuNC02LjMgOS0xMC44IDMuNS00LjJhNjU4IDY1OCAwIDAgMCAxNi43LTE5LjZsNS4zLTYuNCA0LjUtNS4zIDYuNi03LjggNi03IDUuNy02LjcgMi42LTMuMiA5LTEwLjYgNS40LTYuMyAzLTMuNiAyLjYtMyAzLjMtNCAyLjMtMi42IDEtMS0yLjItMi40LTI0LjUtMjYuMi05LTkuNi05LjItOS44LTguMi04LjgtMi4xLTIuM0g1NS4yem0xMjcuOCAxOC41TDE5MiA1M2w5LjEgOS45IDE1LjggMTdjMCAuMi0xLjggMi40LTQuNSA1LjZsLTIuNiAzLjEtNS4zIDYuM0wyMDEgOTlsLTMuNiA0LjNhMTU5IDE1OSAwIDAgMS03LjUgOC44bC01LjUgNi41LTMuNCA0LTIuNSAzLTguMiA5LjgtMy41IDQuMS01LjUgNi41LTUuNSA2LjUtMyAzLjUtMi42IDMuMS0zLjYgNC4yLTcuOCA5Yy0uMiAwLTEuNS0xLjQtMi44LTNsLTMuMS0zLjctMTIuMy0xNC41LTIuNS0zLTIuMi0yLjYtMy0zLjQtMy40LTQuMi0yLjYtMy0yLTIuNC0yLjktMy4zLTIuNS0zLjEtNS40LTYuM0w4NSAxMDlsLTYuMi03LjQtMi0yLjMtNC45LTUuOC03LTguMy00LjItNS4xYzAtLjMgMi4zLTMgNC42LTUuM2ExNzA2IDE3MDYgMCAwIDAgMjguMi0zMC4ybDMuOC00LjFoODN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SuperrareLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SuperRare, brand colour #000000. */
export function SuperrareLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SuperRare", style, ...props }: SuperrareLogoProps) {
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

export default SuperrareLogo;
