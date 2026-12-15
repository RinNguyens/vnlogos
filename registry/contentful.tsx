// Contentful logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OSI+PHBhdGggZmlsbD0iI2ZhZTUwMSIgZD0iTTg3LjMgMjAwLjhhNzkuNSA3OS41IDAgMCAxLS45LTExMy40YzEyLjYtMTIuNyAxMi42LTMyLjUgMC00NXMtMzIuNC0xMi43LTQ1IDBDMTYuMiA2OC4zIDAgMTA0LjMgMCAxNDRzMTYuMiA3NS42IDQyLjMgMTAxLjdhMzEuNSAzMS41IDAgMCAwIDQ1IDAgMzMgMzMgMCAwIDAgMC00NSIvPjxwYXRoIGZpbGw9IiM0ZmI1ZTEiIGQ9Ik04Ny4zIDg3LjNDMTAxLjcgNzIgMTIxLjUgNjMgMTQ0LjEgNjNzNDIuMyA5IDU2LjcgMjMuNGMxMi42IDEyLjYgMzIuNCAxMi42IDQ1IDBzMTIuNi0zMi40IDAtNDVDMjE5LjcgMTYuMiAxODMuNyAwIDE0NCAwUzY4LjQgMTYuMiA0Mi4zIDQyLjNhMzEuNSAzMS41IDAgMCAwIDAgNDUgMzMgMzMgMCAwIDAgNDUgMCIvPjxwYXRoIGZpbGw9IiNmMDU3NTEiIGQ9Ik0yMDAuOCAyMDAuOGE3OS41IDc5LjUgMCAwIDEtMTEzLjQuOSAzMS41IDMxLjUgMCAwIDAtNDUgMCAzMS41IDMxLjUgMCAwIDAgMCA0NWMyNiAyNS4yIDYyIDQxLjQgMTAxLjcgNDEuNHM3NS42LTE2LjIgMTAxLjctNDIuM2EzMS41IDMxLjUgMCAwIDAgMC00NSAzMyAzMyAwIDAgMC00NSAwIi8+PGNpcmNsZSBjeD0iNjQuOCIgY3k9IjY0LjgiIHI9IjMxLjUiIGZpbGw9IiMwNjgxYjYiLz48Y2lyY2xlIGN4PSI2NC44IiBjeT0iMjIzLjMiIHI9IjMxLjUiIGZpbGw9IiNjZDQ3MzkiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuODggMTYuMzZjLS4wNS0uMDUtMS4wNy0xLjE4LTIuMzctMS4xOWEyLjQgMi40IDAgMCAwLTEuODIuODYgNi40IDYuNCAwIDAgMS00LjI1IDEuOTIgNiA2IDAgMCAxLTQuNDItMS44IDUuOCA1LjggMCAwIDEtMS4zLTYuMyA1LjYgNS42IDAgMCAxIDUuMTMtMy43bC4wNC0uMDFjLjAzIDAgMi4zLS4yNiA0LjMzIDEuNTUuMTcuMTggMS4xNSAxLjIgMi40OCAxLjIyYTMgMyAwIDAgMCAyLjI3LTEuMDVxLjktLjk1LjgtMi4xMWMtLjE2LTEuNjEtMS44MS0yLjg4LTIuMDQtMy4wNEExMiAxMiAwIDAgMCAxNi4yNi40QzEzLjc0LS4zIDkuODQtLjQ1IDUuNTcgMi43NWE3IDcgMCAwIDAtLjU2LjVxLS40Mi4zLS43MS43NGExMi41IDEyLjUgMCAwIDAtMy4wNyA4LjY4Yy4yMSA2LjI4IDUuMjcgOS4zIDUuNjUgOS41MS4yNi4xNyAyLjkgMS44MSA2LjUgMS44MSAyLjEgMCA0LjUzLS41NiA3LTIuMzIuMjUtLjE0IDEuNzEtMS4wMSAyLjEtMi41MnEuMzUtMS4zNi0uNTYtMi43NHpNNC45MyAxOC4zM2ExLjk4IDEuOTggMCAxIDEgMy45NiAwIDEuOTggMS45OCAwIDAgMS0zLjk2IDBtLjE0LTEzLjY2cS4zNi0uNDEuNjMtLjY3YTIgMiAwIDAgMSAxLjA5LS4zMyAxLjk4IDEuOTggMCAxIDEtMS43MiAxTTEzLjI1IDFhMTEgMTEgMCAwIDEgNi44MiAyLjQ5bC4wNS4wM2MuNDIuMyAxLjUzIDEuMyAxLjYzIDIuMzJxLjA2LjctLjUyIDEuMzItLjczLjc2LTEuNS43M2MtLjk3LS4wMS0xLjc1LS44OC0xLjc3LS45bC0uMDQtLjA1YTcgNyAwIDAgMC01LjEzLTEuODIgNyA3IDAgMCAwLTMuMDEuODIgMyAzIDAgMCAwLTIuMzQtMy4yMUExMSAxMSAwIDAgMSAxMy4yNCAxTTMuODggNi4zNEEzIDMgMCAwIDAgNi44IDguNjVsLjM2LS4wMmE3IDcgMCAwIDAtLjQuODYgNyA3IDAgMCAwIC4zNyA1Ljg2bC0uMjEtLjAxYTMgMyAwIDAgMC0yLjk3IDIuNiAxMCAxMCAwIDAgMS0xLjctNS4zIDExLjQgMTEuNCAwIDAgMSAxLjYzLTYuM00yMS41IDE4LjljLS4zIDEuMTctMS42MiAxLjg5LTEuNjMgMS45bC0uMDYuMDNhMTEgMTEgMCAwIDEtMTIuMzguNWwtLjA0LS4wMi0uMDMtLjAyYTMgMyAwIDAgMCAyLjU0LTMuMjNxMS43Ljk3IDMuNTguOTFhNy40IDcuNCAwIDAgMCA0Ljk3LTIuMjVxLjQ4LS41NCAxLjA0LS41M2MuNzcgMCAxLjQ3LjY5IDEuNi44M3EuNjQuOTguNCAxLjg4Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ContentfulLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Contentful, brand colour #2478CC. */
export function ContentfulLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Contentful", style, ...props }: ContentfulLogoProps) {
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

export default ContentfulLogo;
