// Backblaze logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNlMjFlMjkiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTkuMzEgMGMuNjUzIDEuMzUgMS41NjcgNC4wODItMS4zODggNy4xNzQtMS44MSAxLjg4LTMuMDc4IDMuODQ5LTIuMzUgNi4wNjUuMzY1IDEuMTAzIDEuMTg3IDIuNTA3IDIuODg3IDIuNzg1LjYxLjEgMS4zNDMgMCAxLjc0LS4xNCAyLjQ1NC0uODU1IDIuMDk4LTMuNDE1IDEuNTU1LTUuMDQ4LS4wNy0uMjEzLS4xOTEtLjczMy0uMjM2LS45MjQtLjM3My0xLjYwMi43NzYtMi42NTYgMS4xMjktMy44MDRxLjA0My0uMTM4LjA3LS4yNzIuMDYyLS4zMTUuMDc4LS42MzhjMC0xLjgyNy0uOTg4LTIuNjMtMS43NzUtMy42QzEwLjE4LjU2NCA5LjMxIDAgOS4zMSAwbTYuMjc2IDYuMDE4cy0uNzA5LjMzNi0xLjIxOS44ODNjLS40NDUuNDgyLS44NjMuODc5LTEuMjk0IDEuODU5cS0uMDQxLjIxLS4wNzUuNDM4Yy0uMjMyIDEuNjQxIDEuMTQ4IDMuMTQ0LjcxOSA1LjE4OS0uMTEyLjUzNS0uMzU1LjcxMi0uNzgxIDEuNjM3LS41MSAxLjEwNi0uMzgzIDIuNTg4LjM2IDMuNTI5LjY3Mi44NDkgMS44NzggMS4yMzIgMy4wNTIuOTUgMi4xMDYtLjUwNSAzLjA2NS0yLjI4MyAyLjg5Ni00LjI4Ni0uMTMxLTEuNTgtLjgxNS0yLjc1My0yLjc1NC00Ljk2LS45Ni0xLjA5My0xLjYwNy0yLjQxLTEuNTYyLTMuNDA3LjEzNy0xLjIwNy42NTgtMS44MzIuNjU4LTEuODMyTTQuODkzIDE1LjE5NGMtLjAyMi4wMTQtLjA0NC4wNjEtLjA1OS4xNmwtLjAwNi4wMnYuMDFjLS4xMTQuNTQtLjE2NSAxLjgyMi4xMTYgMi45NjguMzUzIDEuNDQzIDEuNDE3IDMuOTAyIDQuNDEyIDUuMTI5IDIuNTE4IDEuMDM0IDUuNzE4LjU0MSA3Ljg1LTEuNjI3LjUyOS0uNTQzLjQwNy0uNDktLjQ4OS0uMjAxdi0uMDAyYy0xLjExMi4zNTYtMy41MTguNTQ2LTQuNzY4LTEtMS41MjMtMS44ODUtLjQzLTMuMzYzLTEuMzU3LTMuMTUtMy42MTYuODM0LTUuMjY3LTEuNDY2LTUuNTQ3LTIuMTAyLS4wMDItLjAwMi0uMDg2LS4yNDktLjE1Mi0uMjA1Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOS4zMSAwYy42NSAxLjM1IDEuNTcgNC4wOC0xLjM5IDcuMTctMS44IDEuODgtMy4wOCAzLjg1LTIuMzUgNi4wNy4zNyAxLjEgMS4xOSAyLjUgMi44OSAyLjc4YTQgNCAwIDAgMCAxLjc0LS4xNGMyLjQ1LS44NSAyLjEtMy40MSAxLjU1LTUuMDQtLjA3LS4yMi0uMTktLjc0LS4yMy0uOTMtLjM3LTEuNi43Ny0yLjY1IDEuMTMtMy44bC4wNy0uMjdxLjA2LS4zMi4wNy0uNjRjMC0xLjgzLS45OC0yLjYzLTEuNzctMy42QzEwLjE4LjU2IDkuMzEgMCA5LjMxIDBtNi4yOCA2LjAycy0uNzEuMzMtMS4yMi44OGMtLjQ1LjQ4LS44Ny44OC0xLjMgMS44NkwxMyA5LjJjLS4yMyAxLjY0IDEuMTUgMy4xNC43MiA1LjE5LS4xMi41My0uMzYuNy0uNzggMS42M2EzLjYgMy42IDAgMCAwIC4zNiAzLjUzIDMgMyAwIDAgMCAzLjA1Ljk1YzIuMS0uNSAzLjA2LTIuMjggMi45LTQuMjgtLjE0LTEuNTgtLjgyLTIuNzYtMi43Ni00Ljk2LS45Ni0xLjEtMS42LTIuNDEtMS41Ni0zLjQxLjEzLTEuMi42Ni0xLjgzLjY2LTEuODNtLTEwLjcgOS4xN3EtLjAzLjAyLS4wNi4xNnYuMDNhOCA4IDAgMCAwIC4xMSAyLjk3IDcuMjcgNy4yNyAwIDAgMCAxMi4yNiAzLjVjLjU0LS41NC40MS0uNDktLjQ4LS4yLTEuMTIuMzYtMy41Mi41NS00Ljc3LTEtMS41Mi0xLjg4LS40My0zLjM2LTEuMzYtMy4xNS0zLjYxLjgzLTUuMjctMS40Ny01LjU1LTIuMSAwIDAtLjA4LS4yNS0uMTUtLjIiLz48L3N2Zz4K\") center / contain no-repeat";

export type BackblazeLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Backblaze, brand colour #E21E29. */
export function BackblazeLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Backblaze", style, ...props }: BackblazeLogoProps) {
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

export default BackblazeLogo;
