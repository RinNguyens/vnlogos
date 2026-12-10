// Retool logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJldG9vbDwvdGl0bGU+PHBhdGggZmlsbD0iIzI2MjYyNiIgZD0iTTI0NC4yNzIgMjEzLjMzM2M2LjQ3NyAwIDExLjcyOCA1LjI1MiAxMS43MjggMTEuNzI4djcuNDgyQzI1NiAyNDUuNDk4IDI0NS40OTggMjU2IDIzMi41NDMgMjU2SDE0MC43OWMtMTIuOTU0IDAtMjMuNDU3LTEwLjUwMi0yMy40NTctMjMuNDU3di03LjQ4MmMwLTYuNDc2IDUuMjUyLTExLjcyOCAxMS43MjgtMTEuNzI4em0tMTEuNzMtMTI4YzEyLjk1NiAwIDIzLjQ1OCAxMC41MDIgMjMuNDU4IDIzLjQ1N3Y2MC44MTVjMCA2LjQ3Ny01LjI1MSAxMS43MjgtMTEuNzI4IDExLjcyOEgyMy40NTdDMTAuNTAyIDE4MS4zMzMgMCAxNzAuODMxIDAgMTU3Ljg3NlY5Ny4wNjJjMC02LjQ3OCA1LjI1MS0xMS43MjkgMTEuNzI4LTExLjcyOXpNMTE1LjIxIDBjMTIuOTU0IDAgMjMuNDU3IDEwLjUwMiAyMy40NTcgMjMuNDU3djE4LjE0OGMwIDYuNDc3LTUuMjUyIDExLjcyOC0xMS43MjggMTEuNzI4SDExLjcyOUM1LjI1IDUzLjMzMyAwIDQ4LjA4MyAwIDQxLjYwNVYyMy40NTdDMCAxMC41MDIgMTAuNTAyIDAgMjMuNDU3IDB6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHRpdGxlPlJldG9vbDwvdGl0bGU+PHBhdGggZmlsbD0iI2ZmZmZmZiIgZD0iTTI0NC4yNzIgMjEzLjMzM2M2LjQ3NyAwIDExLjcyOCA1LjI1MiAxMS43MjggMTEuNzI4djcuNDgyQzI1NiAyNDUuNDk4IDI0NS40OTggMjU2IDIzMi41NDMgMjU2SDE0MC43OWMtMTIuOTU0IDAtMjMuNDU3LTEwLjUwMi0yMy40NTctMjMuNDU3di03LjQ4MmMwLTYuNDc2IDUuMjUyLTExLjcyOCAxMS43MjgtMTEuNzI4em0tMTEuNzMtMTI4YzEyLjk1NiAwIDIzLjQ1OCAxMC41MDIgMjMuNDU4IDIzLjQ1N3Y2MC44MTVjMCA2LjQ3Ny01LjI1MSAxMS43MjgtMTEuNzI4IDExLjcyOEgyMy40NTdDMTAuNTAyIDE4MS4zMzMgMCAxNzAuODMxIDAgMTU3Ljg3NlY5Ny4wNjJjMC02LjQ3OCA1LjI1MS0xMS43MjkgMTEuNzI4LTExLjcyOXpNMTE1LjIxIDBjMTIuOTU0IDAgMjMuNDU3IDEwLjUwMiAyMy40NTcgMjMuNDU3djE4LjE0OGMwIDYuNDc3LTUuMjUyIDExLjcyOC0xMS43MjggMTEuNzI4SDExLjcyOUM1LjI1IDUzLjMzMyAwIDQ4LjA4MyAwIDQxLjYwNVYyMy40NTdDMCAxMC41MDIgMTAuNTAyIDAgMjMuNDU3IDB6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCAyLjJBMi4yIDIuMiAwIDAgMSAyLjIgMGg4LjZBMi4yIDIuMiAwIDAgMSAxMyAyLjJ2MS43QTEuMSAxLjEgMCAwIDEgMTEuOSA1SDEuMUExLjEgMS4xIDAgMCAxIDAgMy45em0wIDYuOUExLjEgMS4xIDAgMCAxIDEuMSA4aDIwLjdhMi4yIDIuMiAwIDAgMSAyLjIgMi4ydjUuN2ExLjEgMS4xIDAgMCAxLTEuMSAxLjFIMi4yQTIuMiAyLjIgMCAwIDEgMCAxNC44em0xMSAxMmExLjEgMS4xIDAgMCAxIDEuMS0xLjFoMTAuOGExLjEgMS4xIDAgMCAxIDEuMSAxLjF2LjdhMi4yIDIuMiAwIDAgMS0yLjIgMi4yaC04LjZhMi4yIDIuMiAwIDAgMS0yLjItMi4yeiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type RetoolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Retool, brand colour #3D3D3D. */
export function RetoolLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Retool", style, ...props }: RetoolLogoProps) {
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

export default RetoolLogo;
