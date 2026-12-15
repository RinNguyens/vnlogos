// Lexical logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHRpdGxlPmxleGljYWw8L3RpdGxlPjxwYXRoIGZpbGw9IiM3NmI2ZmYiIGQ9Ik00My4zOSA3NS45M2g0Ny43M3YyMS43SDQzLjM5eiIvPjxwYXRoIGQ9Ik0xMDEuOTcgNzUuOTNoNDcuNzJ2MjEuN2gtNDcuNzJ6Ii8+PHBhdGggZmlsbD0iIzc2YjZmZiIgZD0iTTE2MC41NCA3NS45M2gxOS41M3YyMS43aC0xOS41M3pNNDMuNCAxMTAuNjRoNzguMXYyMS43SDQzLjR6bTg4Ljk1IDBoNDcuNzN2MjEuN2gtNDcuNzN6Ii8+PHBhdGggZD0iTTQzLjM5IDE0NS4zNmg0Ny43M3YyMS43SDQzLjM5eiIvPjxwYXRoIGZpbGw9IiM3NmI2ZmYiIGQ9Ik0xMDEuOTcgMTQ1LjM2aDQ3LjcydjIxLjdoLTQ3LjcyeiIvPjxwYXRoIGQ9Ik0xNjAuNTQgMTQ1LjM2aDE5LjUzdjIxLjdoLTE5LjUzeiIvPjxwYXRoIGQ9Ik0yMzYuNDggMHYyMS43SDIxMi42djE5OS41OWgyMy44N3YyMS43aC02Ny4yNnYtMjEuN2gyMS43VjIxLjY5aC0yMS43VjB6bS01Ni40MSAzMi41NHYyMS43SDIxLjd2MTM0LjVoMTU4LjM3djIxLjdIMFYzMi41NHptNzUuOTMgMHYxNzcuOWgtMzIuNTR2LTIxLjdoMTAuODRWNTQuMjVoLTEwLjg0di0yMS43eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0MyI+PHRpdGxlPmxleGljYWw8L3RpdGxlPjxwYXRoIGZpbGw9IiM3NmI2ZmYiIGQ9Ik00My4zOSA3NS45M2g0Ny43M3YyMS43SDQzLjM5eiIvPjxwYXRoIGQ9Ik0xMDEuOTcgNzUuOTNoNDcuNzJ2MjEuN2gtNDcuNzJ6Ii8+PHBhdGggZmlsbD0iIzc2YjZmZiIgZD0iTTE2MC41NCA3NS45M2gxOS41M3YyMS43aC0xOS41M3pNNDMuNCAxMTAuNjRoNzguMXYyMS43SDQzLjR6bTg4Ljk1IDBoNDcuNzN2MjEuN2gtNDcuNzN6Ii8+PHBhdGggZD0iTTQzLjM5IDE0NS4zNmg0Ny43M3YyMS43SDQzLjM5eiIvPjxwYXRoIGZpbGw9IiM3NmI2ZmYiIGQ9Ik0xMDEuOTcgMTQ1LjM2aDQ3LjcydjIxLjdoLTQ3LjcyeiIvPjxwYXRoIGQ9Ik0xNjAuNTQgMTQ1LjM2aDE5LjUzdjIxLjdoLTE5LjUzeiIvPjxwYXRoIGQ9Ik0yMzYuNDggMHYyMS43SDIxMi42djE5OS41OWgyMy44N3YyMS43aC02Ny4yNnYtMjEuN2gyMS43VjIxLjY5aC0yMS43VjB6bS01Ni40MSAzMi41NHYyMS43SDIxLjd2MTM0LjVoMTU4LjM3djIxLjdIMFYzMi41NHptNzUuOTMgMHYxNzcuOWgtMzIuNTR2LTIxLjdoMTAuODRWNTQuMjVoLTEwLjg0di0yMS43eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgcHJlc2VydmVBc3BlY3RSYXRpbz0ieE1pZFlNaWQiIHZpZXdCb3g9IjAgMCAyNTYgMjQzIj48dGl0bGU+bGV4aWNhbDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNNDMuMzkgNzUuOTNoNDcuNzN2MjEuN0g0My4zOXoiLz48cGF0aCBkPSJNMTAxLjk3IDc1LjkzaDQ3LjcydjIxLjdoLTQ3LjcyeiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTE2MC41NCA3NS45M2gxOS41M3YyMS43aC0xOS41M3pNNDMuNCAxMTAuNjRoNzguMXYyMS43SDQzLjR6bTg4Ljk1IDBoNDcuNzN2MjEuN2gtNDcuNzN6Ii8+PHBhdGggZD0iTTQzLjM5IDE0NS4zNmg0Ny43M3YyMS43SDQzLjM5eiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTEwMS45NyAxNDUuMzZoNDcuNzJ2MjEuN2gtNDcuNzJ6Ii8+PHBhdGggZD0iTTE2MC41NCAxNDUuMzZoMTkuNTN2MjEuN2gtMTkuNTN6Ii8+PHBhdGggZD0iTTIzNi40OCAwdjIxLjdIMjEyLjZ2MTk5LjU5aDIzLjg3djIxLjdoLTY3LjI2di0yMS43aDIxLjdWMjEuNjloLTIxLjdWMHptLTU2LjQxIDMyLjU0djIxLjdIMjEuN3YxMzQuNWgxNTguMzd2MjEuN0gwVjMyLjU0em03NS45MyAwdjE3Ny45aC0zMi41NHYtMjEuN2gxMC44NFY1NC4yNWgtMTAuODR2LTIxLjd6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LexicalLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lexical, brand colour #76B6FF. */
export function LexicalLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lexical", style, ...props }: LexicalLogoProps) {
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

export default LexicalLogo;
