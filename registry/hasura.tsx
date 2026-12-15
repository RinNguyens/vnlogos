// Hasura logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPkhhc3VyYTwvdGl0bGU+PHBhdGggZmlsbD0iIzFlYjRkNCIgZD0iTTIzMy41IDIuMDZhNC41IDQuNSAwIDAgMSA3LjE0LS41NmMxNC41MyAxNi44IDE5LjIgNjEuODQgMTIuMDggODUuMzRsLS4zNSAxLjFhNDggNDggMCAwIDAtMS43OSAyMy43NWwuNiAzLjIxLjU2IDMuMzNjMS4wMiA2LjE1IDEuODIgMTIuNTQgMS44MiAxNy4zOCAwIDY3LjcyLTU2LjIyIDEyMi42NS0xMjUuNTkgMTIyLjY1LTY5LjM0IDAtMTI1LjU5LTU0LjktMTI1LjU5LTEyMi42NSAwLTUuMjguOTUtMTIuNCAyLjEtMTkuMDVsLjU4LTMuMjguMy0xLjZhNDcuNSA0Ny41IDAgMCAwLTEuMy0yMi4zN2wtLjQzLTEuMzdDLTMuOTkgNjQuODEuNiAxOC42IDE1LjM2IDEuNTFhNC41MyA0LjUzIDAgMCAxIDYuODcuMTdsLjI3LjM4IDE4LjE4IDI3Ljg3YTE0LjI3IDE0LjI3IDAgMCAwIDE4LjcgMi45NkM3OS4xIDIwLjI4IDEwMi42NyAxMi45NiAxMjggMTIuOTZzNDguOSA3LjMyIDY4LjYzIDE5LjkzYTE0LjI0IDE0LjI0IDAgMCAwIDE4LjIzLTIuNDJsLjQ2LS41NHpNMTI4IDQwLjk3YTk4IDk4IDAgMCAwLTQxLjU3IDkuMTNjLTMxLjQgMTQuNTMtNTMuNiA0NS4wMi01NS41NCA4MC43MWE5NiA5NiAwIDAgMC0uMTUgNS4wOWMwIDUyLjM3IDQzLjYgOTQuOTggOTcuMjMgOTQuOThzOTcuMjYtNDIuNiA5Ny4yOS05NC45NXEwLTIuNTUtLjE1LTUuMDljLTEuOTQtMzUuNjYtMjQuMTQtNjYuMTgtNTUuNTQtODAuNzFBOTggOTggMCAwIDAgMTI4IDQwLjk3bS02LjQ2IDUyLjk5Yy44NiAwIDEuNjcuMzggMi4yIDEuMDRsLjIxLjMgMjEuMzEgMzUuMDggMjQuODUgNDIuMDhhMi42IDIuNiAwIDAgMSAwIDIuNyAyLjcgMi43IDAgMCAxLTIuMDQgMS4zNWwtLjM3LjAyaC0yMC4yYy0uODcgMC0xLjY4LS40LTIuMjEtMS4wNmwtLjItLjMtMTMuMjgtMjIuNDctMTQuOCAyMi41NWEyLjggMi44IDAgMCAxLTEuOTkgMS4yM2wtLjM1LjAyaC0yMC41Yy0xLjA1IDAtMi0uNTUtMi40OC0xLjQyYTIuNyAyLjcgMCAwIDEtLjA3LTIuNDdsLjE5LS4zMiAyNy4zNS00MC43NS0yMC4zOS0zMy40NWEyLjcgMi43IDAgMCAxLS4wMy0yLjc0IDIuOCAyLjggMCAwIDEgMi4wNy0xLjM3bC4zOC0uMDJ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNTYgOC4xN2MuNy0yLjE1LjI4LTYuNDQtMS4xLTguMDNhLjQyLjQyIDAgMCAwLS42Ni4wNWwtMS42OSAyLjZhMS4zIDEuMyAwIDAgMS0xLjczLjI3IDExLjggMTEuOCAwIDAgMC0xMi43NSAwIDEuMzMgMS4zMyAwIDAgMS0xLjc0LS4yOEwyLjE5LjJhLjQyLjQyIDAgMCAwLS42Ni0uMDVDLjE2IDEuNzMtLjI3IDYuMDIuNDQgOC4xN3EuMzcgMS4xLjE2IDIuMkMuNDcgMTEuMTIuMzMgMTIgLjMzIDEyLjYuMzMgMTguOSA1LjU1IDI0IDEyIDI0czExLjY3LTUuMSAxMS42Ny0xMS40YzAtLjYxLS4xNC0xLjUtLjI4LTIuMjJhNC41IDQuNSAwIDAgMSAuMTctMi4yTTEyIDIxLjQ1YTguOTQgOC45NCAwIDAgMS05LjA0LTguODNxMC0uMjQuMDItLjQ3YTguOCA4LjggMCAwIDEgNS4xNi03LjUgOS4xIDkuMSAwIDAgMSA3LjcyIDAgOC44IDguOCAwIDAgMSA1LjE2IDcuNWwuMDIuNDdBOC45NSA4Ljk1IDAgMCAxIDEyIDIxLjQ2bTMuOTEtNS40My0yLjMtMy45MS0xLjk5LTMuMjZhLjMuMyAwIDAgMC0uMjItLjEzSDkuNWEuMy4zIDAgMCAwLS4yMi4xMy4zLjMgMCAwIDAgMCAuMjZsMS45IDMuMS0yLjU0IDMuOGEuMy4zIDAgMCAwLS4wMS4yNS4zLjMgMCAwIDAgLjIzLjEzaDEuOWEuMy4zIDAgMCAwIC4yMi0uMTFsMS4zNy0yLjEgMS4yNCAyLjA5YS4zLjMgMCAwIDAgLjIyLjEzaDEuODhxLjE1IDAgLjIyLS4xM2EuMi4yIDAgMCAwIDAtLjI1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type HasuraLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Hasura, brand colour #1EB4D4. */
export function HasuraLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Hasura", style, ...props }: HasuraLogoProps) {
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

export default HasuraLogo;
