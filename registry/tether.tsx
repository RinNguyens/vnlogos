// Tether logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1MGFmOTUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4Ljc1NCAxMC41MThjMCAuNjI1LTIuMjM4IDEuMTQ4LTUuMjM4IDEuMjhsLjAwMi4wMDFhMjMgMjMgMCAwIDEtMS41LjAzM2MtLjc3OSAwLTEuMzMtLjAyMy0xLjUyNC0uMDMyLTMuMDA2LS4xMzMtNS4yNS0uNjU2LTUuMjUtMS4yODJzMi4yNDQtMS4xNSA1LjI1LTEuMjg0djIuMDQ0Yy4xOTYuMDE1Ljc1OS4wNDggMS41MzcuMDQ4LjkzMyAwIDEuNC0uMDQgMS40ODUtLjA0N1Y5LjIzNmMzIC4xMzMgNS4yMzguNjU3IDUuMjM4IDEuMjgybTUuMTkuNTQ2TDEyLjEyNCAyMi4zOWEuMTguMTggMCAwIDEtLjI0OSAwTC4wNTYgMTEuMDY0YS4xOC4xOCAwIDAgMS0uMDM4LS4yMDhsNC4zNzYtOS4xOTJhLjE4LjE4IDAgMCAxIC4xNjMtLjEwM2gxNC44ODhhLjE4LjE4IDAgMCAxIC4xNi4xMDNsNC4zNzcgOS4xOTJhLjE4LjE4IDAgMCAxLS4wMzguMjA4bS00LjQ3OC0uNDA0YzAtLjgwNi0yLjU1Mi0xLjQ4LTUuOTQ3LTEuNjM3VjcuMTk1aDQuMTg2di0yLjc5SDYuMzA4djIuNzloNC4xODV2MS44MjljLTMuNDAyLjE1Ni01Ljk2LjgzLTUuOTYgMS42MzcgMCAuODA4IDIuNTU4IDEuNDggNS45NiAxLjYzOHY1Ljg2MmgzLjAyNXYtNS44NjRjMy4zOTQtLjE1NyA1Ljk0OC0uODMgNS45NDgtMS42MzciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguNzUgMTAuNTJjMCAuNjItMi4yMyAxLjE1LTUuMjMgMS4yOGEyMyAyMyAwIDAgMS0xLjUuMDNjLS43OCAwLTEuMzMtLjAyLTEuNTMtLjAzLTMtLjEzLTUuMjUtLjY2LTUuMjUtMS4yOFM3LjUgOS4zNyAxMC41IDkuMjN2Mi4wNWMuMi4wMS43Ni4wNSAxLjU0LjA1cTEuMzgtLjAyIDEuNDktLjA1VjkuMjRjMyAuMTMgNS4yMy42NSA1LjIzIDEuMjhtNS4yLjU0TDEyLjExIDIyLjRhLjIuMiAwIDAgMS0uMjQgMEwuMDUgMTEuMDZhLjIuMiAwIDAgMS0uMDQtLjJsNC4zNy05LjJhLjIuMiAwIDAgMSAuMTctLjFoMTQuODlhLjIuMiAwIDAgMSAuMTYuMWw0LjM3IDkuMmEuMi4yIDAgMCAxLS4wNC4ybS00LjQ3LS40YzAtLjgtMi41Ni0xLjQ4LTUuOTUtMS42NFY3LjJoNC4xOVY0LjRINi4zdjIuOGg0LjE4djEuODJjLTMuNC4xNi01Ljk2LjgzLTUuOTYgMS42NHMyLjU2IDEuNDggNS45NiAxLjY0djUuODZoMy4wM1YxMi4zYzMuNC0uMTYgNS45NS0uODMgNS45NS0xLjY0Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type TetherLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Tether, brand colour #50AF95. */
export function TetherLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Tether", style, ...props }: TetherLogoProps) {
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

export default TetherLogo;
