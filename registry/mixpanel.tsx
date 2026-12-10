// Mixpanel logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3ODU2ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTYuOTY3IDkuOTk2aDMuMDUzYy0uNzYzLS40NzctMS4wNDgtMS4xNDUtMS40MzEtMi4zODRMNy40NDMgMy4zNjZDNi45MTkgMS40NTggNi40OS41NTEgNC4zOS41NTFILjAwNHYxLjE0NWguNjIxYzEuMjg2IDAgMS40MzEuNDc3IDEuODE0IDEuOTA4TDMuNDQgNy4zMjZjLjUyNCAxLjgxNCAxLjMzNyAyLjY3IDMuNTMgMi42N3ptNy4wNiAwaDMuMDUzYzIuMTk0IDAgMi45NTYtLjg2IDMuNDg0LTIuNjdsMS4wMDEtMy43MjJjLjM4Mi0xLjQzMS41Ny0xLjkwOCAxLjgxNC0xLjkwOEgyNFYuNTUxaC00LjM0Yy0yLjE0NiAwLTIuNTc2Ljg2LTMuMDUzIDIuODE1bC0xLjE0NSA0LjI0NmMtLjM4NCAxLjI4Ni0uNjczIDEuOTA3LTEuNDM1IDIuMzg0bS00LjAwNyA0LjAwOGg0LjAwN1Y5Ljk5NkgxMC4wMnpNMCAyMy40NDloNC4zOWMyLjEgMCAyLjUyOS0uOTA3IDMuMDUzLTIuODE1bDEuMTQ2LTQuMjQ2Yy4zODMtMS4yMzkuNjY4LTEuOTA3IDEuNDMxLTIuMzg0SDYuOTY3Yy0yLjE5NCAwLTMuMDA3Ljg2LTMuNTMxIDIuNjdsLTEuMDAxIDMuNzIyYy0uMzgzIDEuNDMxLS41MjQgMS45MDctMS44MTQgMS45MDdIMHptMTkuNjUgMGg0LjM0M3YtMS4xNDZoLS42MjJjLTEuMjM5IDAtMS40MzEtLjQ3Ni0xLjgxNC0xLjkwN2wtMS4wMDEtMy43MjJjLS41MjQtMS44MTQtMS4yODYtMi42Ny0zLjQ4My0yLjY3aC0zLjA0NmMuNzYyLjQ3NyAxLjA0MSAxLjA5OCAxLjQyNCAyLjM4NGwxLjE0NSA0LjI0NmMuNDc3IDEuOTU1LjkwNyAyLjgxNSAzLjA1NCAyLjgxNSIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNi45NjcgOS45OTZoMy4wNTNjLS43NjMtLjQ3Ny0xLjA0OC0xLjE0NS0xLjQzMS0yLjM4NEw3LjQ0MyAzLjM2NkM2LjkxOSAxLjQ1OCA2LjQ5LjU1MSA0LjM5LjU1MUguMDA0djEuMTQ1aC42MjFjMS4yODYgMCAxLjQzMS40NzcgMS44MTQgMS45MDhMMy40NCA3LjMyNmMuNTI0IDEuODE0IDEuMzM3IDIuNjcgMy41MyAyLjY3em03LjA2IDBoMy4wNTNjMi4xOTQgMCAyLjk1Ni0uODYgMy40ODQtMi42N2wxLjAwMS0zLjcyMmMuMzgyLTEuNDMxLjU3LTEuOTA4IDEuODE0LTEuOTA4SDI0Vi41NTFoLTQuMzRjLTIuMTQ2IDAtMi41NzYuODYtMy4wNTMgMi44MTVsLTEuMTQ1IDQuMjQ2Yy0uMzg0IDEuMjg2LS42NzMgMS45MDctMS40MzUgMi4zODRtLTQuMDA3IDQuMDA4aDQuMDA3VjkuOTk2SDEwLjAyek0wIDIzLjQ0OWg0LjM5YzIuMSAwIDIuNTI5LS45MDcgMy4wNTMtMi44MTVsMS4xNDYtNC4yNDZjLjM4My0xLjIzOS42NjgtMS45MDcgMS40MzEtMi4zODRINi45NjdjLTIuMTk0IDAtMy4wMDcuODYtMy41MzEgMi42N2wtMS4wMDEgMy43MjJjLS4zODMgMS40MzEtLjUyNCAxLjkwNy0xLjgxNCAxLjkwN0gwem0xOS42NSAwaDQuMzQzdi0xLjE0NmgtLjYyMmMtMS4yMzkgMC0xLjQzMS0uNDc2LTEuODE0LTEuOTA3bC0xLjAwMS0zLjcyMmMtLjUyNC0xLjgxNC0xLjI4Ni0yLjY3LTMuNDgzLTIuNjdoLTMuMDQ2Yy43NjIuNDc3IDEuMDQxIDEuMDk4IDEuNDI0IDIuMzg0bDEuMTQ1IDQuMjQ2Yy40NzcgMS45NTUuOTA3IDIuODE1IDMuMDU0IDIuODE1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type MixpanelLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mixpanel, brand colour #7856FF. */
export function MixpanelLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mixpanel", style, ...props }: MixpanelLogoProps) {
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

export default MixpanelLogo;
