// dev.to logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwYTBhMGEiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuNDIgMTAuMDVjLS4xOC0uMTYtLjQ2LS4yMy0uODQtLjIzSDZsLjAyIDIuNDQuMDQgMi40NS41Ni0uMDJjLjQxIDAgLjYzLS4wNy44My0uMjYuMjQtLjI0LjI2LS4zNi4yNi0yLjIgMC0xLjkxLS4wMi0xLjk2LS4yOS0yLjE4TTAgNC45NHYxNC4xMmgyNFY0Ljk0ek04LjU2IDE1LjNjLS40NC41OC0xLjA2Ljc3LTIuNTMuNzdINC43MVY4LjUzaDEuNGMxLjY3IDAgMi4xNi4xOCAyLjYuOS4yNy40My4yOS42LjMyIDIuNTcuMDUgMi4yMy0uMDIgMi43My0uNDcgMy4zbTUuMDktNS40N2gtMi40N3YxLjc3aDEuNTJ2MS4yOGwtLjcyLjA0LS43NS4wM3YxLjc3bDEuMjIuMDMgMS4yLjA0djEuMjhoLTEuNmMtMS41MyAwLTEuNi0uMDEtMS44Ny0uM2wtLjMtLjI4di0zLjE2YzAtMy4wMi4wMS0zLjE4LjI1LTMuNDguMjMtLjMxLjI1LS4zMSAxLjg4LS4zMWgxLjY0djEuM3ptNC42OCA1LjQ1Yy0uMTcuNDMtLjY0Ljc5LTEgLjc5LS4xOCAwLS40NS0uMTUtLjY3LS4zOS0uMzItLjMyLS40NS0uNjMtLjgyLTIuMDhsLS45LTMuMzktLjQ1LTEuNjdoLjc2Yy40IDAgLjc1LjAyLjc1LjA1IDAgLjA2IDEuMTYgNC41NCAxLjI2IDQuODMuMDQuMTUuMzItLjcuNzMtMi4zbC42Ni0yLjUyLjc0LS4wNGMuNC0uMDIuNzMgMCAuNzMuMDQgMCAuMTQtMS42NyA2LjM4LTEuOCA2LjY4eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTcuNDIgMTAuMDVjLS4xOC0uMTYtLjQ2LS4yMy0uODQtLjIzSDZsLjAyIDIuNDQuMDQgMi40NS41Ni0uMDJjLjQxIDAgLjYzLS4wNy44My0uMjYuMjQtLjI0LjI2LS4zNi4yNi0yLjIgMC0xLjkxLS4wMi0xLjk2LS4yOS0yLjE4TTAgNC45NHYxNC4xMmgyNFY0Ljk0ek04LjU2IDE1LjNjLS40NC41OC0xLjA2Ljc3LTIuNTMuNzdINC43MVY4LjUzaDEuNGMxLjY3IDAgMi4xNi4xOCAyLjYuOS4yNy40My4yOS42LjMyIDIuNTcuMDUgMi4yMy0uMDIgMi43My0uNDcgMy4zbTUuMDktNS40N2gtMi40N3YxLjc3aDEuNTJ2MS4yOGwtLjcyLjA0LS43NS4wM3YxLjc3bDEuMjIuMDMgMS4yLjA0djEuMjhoLTEuNmMtMS41MyAwLTEuNi0uMDEtMS44Ny0uM2wtLjMtLjI4di0zLjE2YzAtMy4wMi4wMS0zLjE4LjI1LTMuNDguMjMtLjMxLjI1LS4zMSAxLjg4LS4zMWgxLjY0djEuM3ptNC42OCA1LjQ1Yy0uMTcuNDMtLjY0Ljc5LTEgLjc5LS4xOCAwLS40NS0uMTUtLjY3LS4zOS0uMzItLjMyLS40NS0uNjMtLjgyLTIuMDhsLS45LTMuMzktLjQ1LTEuNjdoLjc2Yy40IDAgLjc1LjAyLjc1LjA1IDAgLjA2IDEuMTYgNC41NCAxLjI2IDQuODMuMDQuMTUuMzItLjcuNzMtMi4zbC42Ni0yLjUyLjc0LS4wNGMuNC0uMDIuNzMgMCAuNzMuMDQgMCAuMTQtMS42NyA2LjM4LTEuOCA2LjY4eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNy40MiAxMC4wNWMtLjE4LS4xNi0uNDYtLjIzLS44NC0uMjNINmwuMDIgMi40NC4wNCAyLjQ1LjU2LS4wMmMuNDEgMCAuNjMtLjA3LjgzLS4yNi4yNC0uMjQuMjYtLjM2LjI2LTIuMiAwLTEuOTEtLjAyLTEuOTYtLjI5LTIuMThNMCA0Ljk0djE0LjEyaDI0VjQuOTR6TTguNTYgMTUuM2MtLjQ0LjU4LTEuMDYuNzctMi41My43N0g0LjcxVjguNTNoMS40YzEuNjcgMCAyLjE2LjE4IDIuNi45LjI3LjQzLjI5LjYuMzIgMi41Ny4wNSAyLjIzLS4wMiAyLjczLS40NyAzLjNtNS4wOS01LjQ3aC0yLjQ3djEuNzdoMS41MnYxLjI4bC0uNzIuMDQtLjc1LjAzdjEuNzdsMS4yMi4wMyAxLjIuMDR2MS4yOGgtMS42Yy0xLjUzIDAtMS42LS4wMS0xLjg3LS4zbC0uMy0uMjh2LTMuMTZjMC0zLjAyLjAxLTMuMTguMjUtMy40OC4yMy0uMzEuMjUtLjMxIDEuODgtLjMxaDEuNjR2MS4zem00LjY4IDUuNDVjLS4xNy40My0uNjQuNzktMSAuNzktLjE4IDAtLjQ1LS4xNS0uNjctLjM5LS4zMi0uMzItLjQ1LS42My0uODItMi4wOGwtLjktMy4zOS0uNDUtMS42N2guNzZjLjQgMCAuNzUuMDIuNzUuMDUgMCAuMDYgMS4xNiA0LjU0IDEuMjYgNC44My4wNC4xNS4zMi0uNy43My0yLjNsLjY2LTIuNTIuNzQtLjA0Yy40LS4wMi43MyAwIC43My4wNCAwIC4xNC0xLjY3IDYuMzgtMS44IDYuNjh6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DevToLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** dev.to, brand colour #0A0A0A. */
export function DevToLogo({ size = 48, variant = "icon", color = "currentColor", alt = "dev.to", style, ...props }: DevToLogoProps) {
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

export default DevToLogo;
