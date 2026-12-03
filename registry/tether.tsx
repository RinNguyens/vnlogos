// Tether logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM1MGFmOTUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTE4Ljc1NCAxMC41MThjMCAuNjI1LTIuMjM4IDEuMTQ4LTUuMjM4IDEuMjhsLjAwMi4wMDFhMjMgMjMgMCAwIDEtMS41LjAzM2MtLjc3OSAwLTEuMzMtLjAyMy0xLjUyNC0uMDMyLTMuMDA2LS4xMzMtNS4yNS0uNjU2LTUuMjUtMS4yODJzMi4yNDQtMS4xNSA1LjI1LTEuMjg0djIuMDQ0Yy4xOTYuMDE1Ljc1OS4wNDggMS41MzcuMDQ4LjkzMyAwIDEuNC0uMDQgMS40ODUtLjA0N1Y5LjIzNmMzIC4xMzMgNS4yMzguNjU3IDUuMjM4IDEuMjgybTUuMTkuNTQ2TDEyLjEyNCAyMi4zOWEuMTguMTggMCAwIDEtLjI0OSAwTC4wNTYgMTEuMDY0YS4xOC4xOCAwIDAgMS0uMDM4LS4yMDhsNC4zNzYtOS4xOTJhLjE4LjE4IDAgMCAxIC4xNjMtLjEwM2gxNC44ODhhLjE4LjE4IDAgMCAxIC4xNi4xMDNsNC4zNzcgOS4xOTJhLjE4LjE4IDAgMCAxLS4wMzguMjA4bS00LjQ3OC0uNDA0YzAtLjgwNi0yLjU1Mi0xLjQ4LTUuOTQ3LTEuNjM3VjcuMTk1aDQuMTg2di0yLjc5SDYuMzA4djIuNzloNC4xODV2MS44MjljLTMuNDAyLjE1Ni01Ljk2LjgzLTUuOTYgMS42MzcgMCAuODA4IDIuNTU4IDEuNDggNS45NiAxLjYzOHY1Ljg2MmgzLjAyNXYtNS44NjRjMy4zOTQtLjE1NyA1Ljk0OC0uODMgNS45NDgtMS42MzciLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTguNzU0IDEwLjUxOGMwIC42MjUtMi4yMzggMS4xNDgtNS4yMzggMS4yOGwuMDAyLjAwMWEyMyAyMyAwIDAgMS0xLjUuMDMzYy0uNzc5IDAtMS4zMy0uMDIzLTEuNTI0LS4wMzItMy4wMDYtLjEzMy01LjI1LS42NTYtNS4yNS0xLjI4MnMyLjI0NC0xLjE1IDUuMjUtMS4yODR2Mi4wNDRjLjE5Ni4wMTUuNzU5LjA0OCAxLjUzNy4wNDguOTMzIDAgMS40LS4wNCAxLjQ4NS0uMDQ3VjkuMjM2YzMgLjEzMyA1LjIzOC42NTcgNS4yMzggMS4yODJtNS4xOS41NDZMMTIuMTI0IDIyLjM5YS4xOC4xOCAwIDAgMS0uMjQ5IDBMLjA1NiAxMS4wNjRhLjE4LjE4IDAgMCAxLS4wMzgtLjIwOGw0LjM3Ni05LjE5MmEuMTguMTggMCAwIDEgLjE2My0uMTAzaDE0Ljg4OGEuMTguMTggMCAwIDEgLjE2LjEwM2w0LjM3NyA5LjE5MmEuMTguMTggMCAwIDEtLjAzOC4yMDhtLTQuNDc4LS40MDRjMC0uODA2LTIuNTUyLTEuNDgtNS45NDctMS42MzdWNy4xOTVoNC4xODZ2LTIuNzlINi4zMDh2Mi43OWg0LjE4NXYxLjgyOWMtMy40MDIuMTU2LTUuOTYuODMtNS45NiAxLjYzNyAwIC44MDggMi41NTggMS40OCA1Ljk2IDEuNjM4djUuODYyaDMuMDI1di01Ljg2NGMzLjM5NC0uMTU3IDUuOTQ4LS44MyA1Ljk0OC0xLjYzNyIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
