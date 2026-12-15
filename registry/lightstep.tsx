// Lightstep logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHRpdGxlPkxpZ2h0c3RlcDwvdGl0bGU+PHBhdGggZmlsbD0iIzAzOWM0OSIgZD0iTTEyOC40IDEyNy44YTMxLjQgMzEuNCAwIDEgMCAwLTYyLjkgMzEuNCAzMS40IDAgMCAwIDAgNjIuOSIvPjxwYXRoIGZpbGw9IiMxMjFjMjEiIGQ9Ik0xMTkuNC40IDE4IDU1Yy0xIC42LTIgMS43LTIuMSAyLjdMMCAxMjcuOHEtLjMgMS41IDEgMi4zbDEzMi44IDYyLjZxMS42LjYgMy41IDBsODQuOC0zOC42YTQgNCAwIDAgMCAyLjMtMi45TDI1NiAxMC41Yy4yLTEtLjUtMi4zLTEuNy0yLjVoLS40TDEyMS4zLjJxLS44LS41LTEuOS4yTTEzNSAxODcuMmwtMTIxLTU3aDQzbDEwMS4yIDE0LjV6bTI4LjctNDEuOCA0OS44IDctNzEuNiAzMi43ek02MS4yIDEyNS43bDM4LjMtNzUuNCAxMTguMS0xMy42TDE2MSAxMzkuOXptMTYwLTk0LjVMMTAyIDQ1bDIwLjMtNDAgMTI0IDcuNHptLTEyNSAxNC41LTY1IDcuNSA4NC00NC44ek0yMC40IDU5LjVsNzMtOC40LTM3LjYgNzQuMWgtNTB6bTE5OS43IDg5LTU0LTcuOCA1OC0xMDUuMyAyNS42LTE5eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHRpdGxlPkxpZ2h0c3RlcDwvdGl0bGU+PHBhdGggZmlsbD0iIzAzOWM0OSIgZD0iTTEyOC40MiAxMjcuNzZhMzEuNDEgMzEuNDEgMCAxIDAgMC02Mi44MiAzMS40MSAzMS40MSAwIDAgMCAwIDYyLjgyIi8+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTExOS40Mi40NCAxNy44NSA1NC44OGE0LjQgNC40IDAgMCAwLTIuMSAyLjczTC4wNiAxMjcuNzZjLS4yIDEuMDUuMjEgMS44OSAxLjA1IDIuM2wxMzIuNzcgNjIuNjJjMS4wNC40MiAyLjMuNDIgMy41NiAwbDg0LjgxLTM4LjUzYTQgNCAwIDAgMCAyLjMtMi45NEwyNTUuOTYgMTAuNWMuMi0xLjA1LS40Mi0yLjMtMS42OC0yLjUxaC0uNDJMMTIxLjMuMjNjLS40Mi0uNDItMS4yNS0uMjEtMS44OC4ybTE1LjUgMTg2LjhMMTMuODcgMTMwLjI3SDU3bDEwMS4xNSAxNC40NXptMjguNjktNDEuODggNDkuODMgNy4xMi03MS42MiAzMi42N3pNNjEuMiAxMjUuNjdsMzguMzEtNzUuNCAxMTguMTEtMTMuNi01Ni43NSAxMDMuMjR6bTE1OS45OC05NC40NUwxMDIuMDQgNDUuMDRsMjAuMzEtNDAgMTIzLjk3IDcuMzR6TTk2LjE3IDQ1LjY3bC02NC45MSA3LjU0TDExNS4yMyA4LjR6bS03NS44IDEzLjgyIDczLjA4LTguMzctMzcuNyA3NC4xM0g1Ljcyem0xOTkuNzggODktNTQuMDMtNy43NSA1OC0xMDUuMzMgMjUuNTUtMTkuMDZ6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHRpdGxlPkxpZ2h0c3RlcDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4LjQgMTI3LjhhMzEuNCAzMS40IDAgMSAwIDAtNjIuOSAzMS40IDMxLjQgMCAwIDAgMCA2Mi45Ii8+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTE5LjQuNCAxOCA1NWMtMSAuNi0yIDEuNy0yLjEgMi43TDAgMTI3LjhxLS4zIDEuNSAxIDIuM2wxMzIuOCA2Mi42cTEuNi42IDMuNSAwbDg0LjgtMzguNmE0IDQgMCAwIDAgMi4zLTIuOUwyNTYgMTAuNWMuMi0xLS41LTIuMy0xLjctMi41aC0uNEwxMjEuMy4ycS0uOC0uNS0xLjkuMk0xMzUgMTg3LjJsLTEyMS01N2g0M2wxMDEuMiAxNC41em0yOC43LTQxLjggNDkuOCA3LTcxLjYgMzIuN3pNNjEuMiAxMjUuN2wzOC4zLTc1LjQgMTE4LjEtMTMuNkwxNjEgMTM5Ljl6bTE2MC05NC41TDEwMiA0NWwyMC4zLTQwIDEyNCA3LjR6bS0xMjUgMTQuNS02NSA3LjUgODQtNDQuOHpNMjAuNCA1OS41bDczLTguNC0zNy42IDc0LjFoLTUwem0xOTkuNyA4OS01NC03LjggNTgtMTA1LjMgMjUuNi0xOXoiLz48L3N2Zz4K\") center / contain no-repeat";

export type LightstepLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lightstep, brand colour #039C49. */
export function LightstepLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lightstep", style, ...props }: LightstepLogoProps) {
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

export default LightstepLogo;
