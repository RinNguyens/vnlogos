// Passbolt logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHBhdGggZmlsbD0iI2Q0MDAwMCIgZD0iTTEzOCAwaDEuM2EyNiAyNiAwIDAgMSAxNC45IDZsLjguOC44LjggOTMuMSA5My41YTI0IDI0IDAgMCAxIC40IDMzLjdsLS42LjYtLjcuNi05Ni41IDg5LjVhMjYgMjYgMCAwIDEtMzQuNy44bC0uNy0uNi0uNi0uNy01NC01NC4xYTEuNyAxLjcgMCAwIDEgLjMtMi42QTU3IDU3IDAgMCAwIDg1IDEzNi4ybC40LTEuMy4zLTEuNGEyIDIgMCAwIDEgMS4zLTEuM2g0MC42cTEuMy4xIDEuNiAxLjR2MTUuOWMwIDQuNyAzLjUgOC42IDguMSA5LjJoMjFjNC43IDAgOC42LTMuNSA5LjItOHYtMTYuOHEuMS0xLjQgMS40LTEuN2g3LjNjNC45IDAgOC44LTMuNiA5LjQtOC4ydi0xMS40YzAtNC45LTMuNi05LTguMi05LjVIODUuMmEyIDIgMCAwIDEtMS42LTEuMSA1NyA1NyAwIDAgMC0yNi40LTMwLjRMNTYgNzFsLTEuMi0uNmExLjcgMS43IDAgMCAxLS42LTIuNWwuMi0uMkwxMTkuOCA3YzQuNC00LjEgMTAtNi41IDE1LjgtN2gxbDEtLjF6TTI4LjUgOTMuNWMxNS45IDAgMjguNyAxMi42IDI4LjcgMjguMXMtMTIuOCAyOC4xLTI4LjcgMjguMVMwIDEzNy4xIDAgMTIxLjdzMTIuOC0yOC4yIDI4LjctMjguMiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMS40IDkuNzRhMyAzIDAgMCAxIDEuMTQtLjI4IDIuNDcgMi40NyAwIDAgMSAyLjQ4IDIuNTMgMi41IDIuNSAwIDAgMS0yLjUgMi41MnEtLjY3IDAtMS4yMS0uM0EyLjUgMi41IDAgMCAxIDAgMTEuOTljMC0xIC41Ny0xLjg0IDEuNC0yLjI1bTEyLjEzLTguNTcgOS43NyA5LjJjLjkzLjkuOTMgMi4zOCAwIDMuMjZsLTkuNzQgOS4yYy0uODcuOC0yLjIuOC0zLjA1IDBsLTYuMTctNS44QTUuNCA1LjQgMCAwIDAgNy43IDEzLjRoMy42OHYxLjc4YzAgLjQuMzMuNzcuNzYuNzdoMi4xYy40MSAwIC43Ny0uMzMuNzctLjc3VjEzLjRoLjk1Yy40MSAwIC43Ny0uMzMuNzctLjc3di0xLjI3YS43Ni43NiAwIDAgMC0uNzctLjc2aC04LjNhNS40IDUuNCAwIDAgMC0zLjMyLTMuNjNsNi4xNC01Ljc5Yy44Ny0uOCAyLjItLjggMy4wNSAwIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type PassboltLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Passbolt, brand colour #D40101. */
export function PassboltLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Passbolt", style, ...props }: PassboltLogoProps) {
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

export default PassboltLogo;
