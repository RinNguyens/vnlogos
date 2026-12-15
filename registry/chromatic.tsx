// Chromatic logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGNpcmNsZSBjeD0iMTI4IiBjeT0iMTI4IiByPSIxMjgiIGZpbGw9IiNmYzUyMWYiLz48cGF0aCBmaWxsPSIjZmZmIiBkPSJtMTU4LjE2IDE4Ny4wMi0yMC4zOS0xMS43NyA2MS4zNC0zNS4zOWE0NiA0NiAwIDAgMCA2LjYzLTQuNjUgMzUuOCAzNS44IDAgMCAxIDEuNjUgMzguNjIgMzYuMiAzNi4yIDAgMCAxLTMxLjI1IDE4LjAxIDM2IDM2IDAgMCAxLTE3Ljk4LTQuODN6bS00LjkxIDguNWE0NiA0NiAwIDAgMCA3LjM0IDMuNDIgMzUuOCAzNS44IDAgMCAxLTMyLjY1IDIwLjcyIDM2LjA3IDM2LjA3IDAgMCAxLTM2LjAzLTM2di03MC43OGwzMS4xMiAxNy45NnY0NC40MWE0LjkgNC45IDAgMCAwIDIuNDYgNC4yNXptLTczLjQtMy42OWEzNi4yIDM2LjIgMCAwIDEtMzEuMjUtMTggMzUuNyAzNS43IDAgMCAxLTMuNTktMjcuMzIgMzUuOCAzNS44IDAgMCAxIDE2Ljc5LTIxLjg3bDIwLjM4LTExLjc2djcwLjc2YTQ2IDQ2IDAgMCAwIC43MSA4LjA4cS0xLjUyLjEyLTMuMDUuMTJtNzkuMzMtODcuNDYtMzEuMTIgMTcuOTUtMzguNS0yMi4yYTQuOSA0LjkgMCAwIDAtNC45IDBsLTI3Ljc2IDE2YTQ1IDQ1IDAgMCAwLTYuNjQgNC42NSAzNS44IDM1LjggMCAwIDEtMS42NS0zOC42MSAzNi4yIDM2LjIgMCAwIDEgMzEuMjUtMTguMDFjNi4yOCAwIDEyLjUgMS42NyAxNy45OCA0Ljgzem0tMzEuMjMtNjguMDRhMzYuMDYgMzYuMDYgMCAwIDEgMzYuMDQgMzYuMDJ2MjMuNTJMMTAyLjY1IDYwLjVhNDYgNDYgMCAwIDAtNy4zNS0zLjQzIDM1LjggMzUuOCAwIDAgMSAzMi42NC0yMC43M203OS40NSA0NS44NGEzNi4wNCAzNi4wNCAwIDAgMS0xMy4yIDQ5LjJsLTYxLjMzIDM1LjM3di0zNS45bDM4LjUtMjIuMjFhNC45IDQuOSAwIDAgMCAyLjQ1LTQuMjVWNzIuMzZxMC00LjA2LS43LTguMDZhMzYuMiAzNi4yIDAgMCAxIDM0LjI4IDE3Ljg4Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEExMiAxMiAwIDAgMCAwIDEyYTEyIDEyIDAgMCAwIDEyIDEyIDEyIDEyIDAgMCAwIDEyLTEyQTEyIDEyIDAgMCAwIDEyIDBtMCAzLjQzYTMuMzcgMy4zNyAwIDAgMSAzLjM2IDMuMzdWOUw5LjYzIDUuNjlhNCA0IDAgMCAwLS42OS0uMzIgMy40IDMuNCAwIDAgMSAzLjA1LTEuOTR6bS00LjUgMi42Yy41OCAwIDEuMTcuMTYgMS42OC40NWw1LjczIDMuMzEtMi45IDEuNjhMOC40IDkuNGEuNS41IDAgMCAwLS40NyAwbC0yLjU5IDEuNWE0IDQgMCAwIDAtLjYyLjQ0IDMuNCAzLjQgMCAwIDEtLjE2LTMuNjEgMy40IDMuNCAwIDAgMSAyLjk0LTEuN204LjcyLjAyYTMuNCAzLjQgMCAwIDEgMy4yIDEuNjcgMy4zNyAzLjM3IDAgMCAxLTEuMjMgNC42bC01Ljc0IDMuM3YtMy4zNWwzLjYtMi4wOGEuNS41IDAgMCAwIC4yMy0uNHYtM2E0IDQgMCAwIDAtLjA2LS43NG0tOC41IDQuNTR2Ni42MnEwIC4zOC4wNi43NWwtLjI4LjAxYTMuNCAzLjQgMCAwIDEtMi45Mi0xLjY4IDMuMyAzLjMgMCAwIDEtLjM0LTIuNTZBMy4zIDMuMyAwIDAgMSA1LjggMTEuN3ptLjkgMCAyLjkyIDEuNjh2NC4xNWEuNS41IDAgMCAwIC4yMy40bDIuNTkgMS41cS4zMy4xOS42OS4zMWEzLjQgMy40IDAgMCAxLTMuMDYgMS45NCAzLjM3IDMuMzcgMCAwIDEtMy4zNy0zLjM2em0xMC42NSAyLjA5YTMuNCAzLjQgMCAwIDEgLjE1IDMuNiAzLjM3IDMuMzcgMCAwIDEtNC42IDEuMjRsLTEuOS0xLjEgNS43My0zLjNhNCA0IDAgMCAwIC42Mi0uNDQiLz48L3N2Zz4K\") center / contain no-repeat";

export type ChromaticLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Chromatic, brand colour #FC521F. */
export function ChromaticLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Chromatic", style, ...props }: ChromaticLogoProps) {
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

export default ChromaticLogo;
