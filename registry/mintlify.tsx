// Mintlify logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxOGUyOTkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE1LjE1OC4wMDJhOC44IDguOCAwIDAgMC02LjI0OSAyLjU5bC0uMDYyLjA2M2gtLjAwM0wyLjY1NSA4Ljg0NGwtLjA2Mi4wNThhOC44NCA4Ljg0IDAgMCAwLS44MyAxMS41NWw2LjI1MS02LjI0OS4wNjUtLjA2M2E4Ljc4IDguNzggMCAwIDEtMS43NTgtNS4zODUgOC44IDguOCAwIDAgMSAuMjgzLTIuMTUxIDkgOSAwIDAgMSAyLjE1MS0uMjg2IDguOCA4LjggMCAwIDEgNS4zODYgMS43NiA4LjggOC44IDAgMCAxIDMuMDMyIDQuMTEgOC45IDguOSAwIDAgMSAuMjI1IDUuMjEgOSA5IDAgMCAwLS4zNDEuMDgyIDguODUgOC44NSAwIDAgMS00Ljg2OC0uMzAzIDguNyA4LjcgMCAwIDEtMi4zMjMtMS4yNWwtLjA2NC4wNjVMMy41NSAyMi4yNGE4Ljg1IDguODUgMCAwIDAgMTEuNTQ4LS44M2wuMDYtLjA2MiA2LjE5LTYuMTg3YTkgOSAwIDAgMS0uMzY3LjMzN3EuMTg4LS4xNjUuMzY2LS4zNDFsLjA2My0uMDU4QTguODIgOC44MiAwIDAgMCAyNCA4Ljg0NFYuMDAyWm0zLjI4OSAxNy4wNSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTUuMTU4LjAwMmE4LjggOC44IDAgMCAwLTYuMjQ5IDIuNTlsLS4wNjIuMDYzaC0uMDAzTDIuNjU1IDguODQ0bC0uMDYyLjA1OGE4Ljg0IDguODQgMCAwIDAtLjgzIDExLjU1bDYuMjUxLTYuMjQ5LjA2NS0uMDYzYTguNzggOC43OCAwIDAgMS0xLjc1OC01LjM4NSA4LjggOC44IDAgMCAxIC4yODMtMi4xNTEgOSA5IDAgMCAxIDIuMTUxLS4yODYgOC44IDguOCAwIDAgMSA1LjM4NiAxLjc2IDguOCA4LjggMCAwIDEgMy4wMzIgNC4xMSA4LjkgOC45IDAgMCAxIC4yMjUgNS4yMSA5IDkgMCAwIDAtLjM0MS4wODIgOC44NSA4Ljg1IDAgMCAxLTQuODY4LS4zMDMgOC43IDguNyAwIDAgMS0yLjMyMy0xLjI1bC0uMDY0LjA2NUwzLjU1IDIyLjI0YTguODUgOC44NSAwIDAgMCAxMS41NDgtLjgzbC4wNi0uMDYyIDYuMTktNi4xODdhOSA5IDAgMCAxLS4zNjcuMzM3cS4xODgtLjE2NS4zNjYtLjM0MWwuMDYzLS4wNThBOC44MiA4LjgyIDAgMCAwIDI0IDguODQ0Vi4wMDJabTMuMjg5IDE3LjA1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MintlifyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mintlify, brand colour #18E299. */
export function MintlifyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mintlify", style, ...props }: MintlifyLogoProps) {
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

export default MintlifyLogo;
