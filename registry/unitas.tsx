// Unitas logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj48cGF0aCBmaWxsPSIjMDAwODA5IiBkPSJNMCAwaDI1MHYyNTBIMHoiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTU4IDUzLjYtMi4zIDMuN2E0MTQgNDE0IDAgMCAxLTEwLjYgMTcuNWwtMy40IDUuNy02LjMgMTAuNC01LjQgOC44LTQgNi41LTQuMSA3LTEuOSAzcS0zLjMgNC45LTEuNiA0LjhhMjQ4IDI0OCAwIDAgMCAxOS4zLTEwLjhsMi44LTEuNmM3LjMtNC4yIDEyLjMtNyAxMi43LTcgLjguNC4yIDEuMy0yLjUgMy43cS03LjQgNi44LTggOGwtLjMgMjMuM2MwIDI1LjUuMSAyMy4yLTIgMzAuMi0xLjUgNS00LjggMTEuMy02LjMgMTItMi40LjktMTMtMy42LTE4LjQtNy45QTQ1IDQ1IDAgMCAxIDk5IDE0MS41Yy0uMi0xLS4yLTExLjItLjItMjcuMyAwLTI1IDAtMjUuNi0uNS0yNi0uOC0uNy0xLjMtLjQtMyAxLjhsLTYgNi45LTMuMiAzLjgtMy4xIDMuOC0zLjEgMy44LTMuMyAzLjgtNi4yIDcuNS02LjMgNy41Yy0xIDEuNC0yLjUgMy0zLjEgMy44YTg1IDg1IDAgMCAwLTUuNiA3Yy0uNyAxLjMtLjUgMTkuOC4zIDIzLjhhNDQgNDQgMCAwIDAgNTYuMyAzMy44IDQ1IDQ1IDAgMCAwIDIxLjQtMTVjLjYtLjMgMS42LS40IDcuOC0uNSA5LS4yIDEwLjgtLjUgMTguOC0zLjZhNDQgNDQgMCAwIDAgMjUuNC0zMS43bC43LTMgLjItMjkuNWMwLTI4LjUuMS0yOS40LjUtMzAgLjUtLjQgNy00LjMgMTAuMi02cTMuNC0xLjggMi4yLTIuOWwtNC44LTIuNS00LjctMi41LTYtMy4yYTIzMCAyMzAgMCAwIDEtMTQuNS03LjVsLTcuMi0zLjhjLTIuMy0xLjMtMy0xLjMtNC0uMiIvPjwvc3ZnPgo=";

export type UnitasLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Unitas, brand colour #000809. */
export function UnitasLogo({ size = 48, alt = "Unitas", style, ...props }: UnitasLogoProps) {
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

export default UnitasLogo;
