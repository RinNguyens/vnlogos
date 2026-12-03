// Neo4j logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM0NTgxYzMiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTkuNjI5IDEzLjIyN2MtLjU5MyAwLTEuMTM5LjItMS41OC41MzNsLTIuODkyLTEuOTc2YTIuNiAyLjYgMCAwIDAgLjEwMS0uNzExIDIuNjMzIDIuNjMzIDAgMCAwLTIuNjI5LTIuNjI5QTIuNjMgMi42MyAwIDAgMCAwIDExLjA3M2EyLjYzIDIuNjMgMCAwIDAgMi42MjkgMi42MjljLjU5MyAwIDEuMTM5LS4yIDEuNTc5LS41MzNMNy4xIDE1LjE0NWMtLjA2My4yMjYtLjEuNDY1LS4xLjcxMSAwIC4yNDcuMDM3LjQ4NC4xLjcxMWwtMi44OTIgMS45NzZhMi42IDIuNiAwIDAgMC0xLjU3OS0uNTMzQTIuNjMgMi42MyAwIDAgMCAwIDIwLjYzOWEyLjYzIDIuNjMgMCAwIDAgMi42MjkgMi42MjkgMi42MyAyLjYzIDAgMCAwIDIuNjI5LTIuNjI5YzAtLjI0Ny0uMDM3LS40ODUtLjEwMS0uNzExbDIuODkyLTEuOTc2Yy40NDEuMzMzLjk4Ny41MzMgMS41OC41MzNhMi42MzMgMi42MzMgMCAwIDAgMi42MjktMi42MjljMC0xLjQ1LTEuMTgtMi42MjktMi42MjktMi42MjlNMTYuMTEyLjczMmMtNC43MiAwLTcuODg4IDIuNzQ4LTcuODg4IDguMDgydjMuODAyYTMuNTMgMy41MyAwIDAgMSAzLjA3MS4wMDh2LTMuODFjMC0zLjQ1OSAxLjkwNy01LjIzNyA0LjgxNy01LjIzN3M0LjgxNyAxLjc3OCA0LjgxNyA1LjIzN3Y4LjMwOUgyNFY4LjgxNEMyNCAzLjQ0OCAyMC44MzIuNzMyIDE2LjExMi43MzIiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOS42MjkgMTMuMjI3Yy0uNTkzIDAtMS4xMzkuMi0xLjU4LjUzM2wtMi44OTItMS45NzZhMi42IDIuNiAwIDAgMCAuMTAxLS43MTEgMi42MzMgMi42MzMgMCAwIDAtMi42MjktMi42MjlBMi42MyAyLjYzIDAgMCAwIDAgMTEuMDczYTIuNjMgMi42MyAwIDAgMCAyLjYyOSAyLjYyOWMuNTkzIDAgMS4xMzktLjIgMS41NzktLjUzM0w3LjEgMTUuMTQ1Yy0uMDYzLjIyNi0uMS40NjUtLjEuNzExIDAgLjI0Ny4wMzcuNDg0LjEuNzExbC0yLjg5MiAxLjk3NmEyLjYgMi42IDAgMCAwLTEuNTc5LS41MzNBMi42MyAyLjYzIDAgMCAwIDAgMjAuNjM5YTIuNjMgMi42MyAwIDAgMCAyLjYyOSAyLjYyOSAyLjYzIDIuNjMgMCAwIDAgMi42MjktMi42MjljMC0uMjQ3LS4wMzctLjQ4NS0uMTAxLS43MTFsMi44OTItMS45NzZjLjQ0MS4zMzMuOTg3LjUzMyAxLjU4LjUzM2EyLjYzMyAyLjYzMyAwIDAgMCAyLjYyOS0yLjYyOWMwLTEuNDUtMS4xOC0yLjYyOS0yLjYyOS0yLjYyOU0xNi4xMTIuNzMyYy00LjcyIDAtNy44ODggMi43NDgtNy44ODggOC4wODJ2My44MDJhMy41MyAzLjUzIDAgMCAxIDMuMDcxLjAwOHYtMy44MWMwLTMuNDU5IDEuOTA3LTUuMjM3IDQuODE3LTUuMjM3czQuODE3IDEuNzc4IDQuODE3IDUuMjM3djguMzA5SDI0VjguODE0QzI0IDMuNDQ4IDIwLjgzMi43MzIgMTYuMTEyLjczMiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type Neo4jLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Neo4j, brand colour #4581C3. */
export function Neo4jLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Neo4j", style, ...props }: Neo4jLogoProps) {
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

export default Neo4jLogo;
