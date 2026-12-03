// VK logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwN2YiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0ibTkuNDg5LjAwNC43MjktLjAwM2gzLjU2NGwuNzMuMDAzLjkxNC4wMS40MzMuMDA3LjQxOC4wMTEuNDAzLjAxNC4zODguMDE2LjM3NC4wMjEuMzYuMDI1LjM0NS4wMy4zMzMuMDMzYzEuNzQuMTk2IDIuOTMzLjYxNiAzLjgzMyAxLjUxNnMxLjMyIDIuMDkyIDEuNTE2IDMuODMzbC4wMzQuMzMzLjAyOS4zNDYuMDI1LjM2LjAyLjM3My4wMjUuNTg4LjAxMi40MS4wMTMuNjQ0LjAwOS45MTUuMDA0Ljk4LS4wMDEgMy4zMTMtLjAwMy43My0uMDEuOTE0LS4wMDcuNDMzLS4wMTEuNDE4LS4wMTQuNDAzLS4wMTYuMzg4LS4wMjEuMzc0LS4wMjUuMzYtLjAzLjM0NS0uMDMzLjMzM2MtLjE5NiAxLjc0LS42MTYgMi45MzMtMS41MTYgMy44MzNzLTIuMDkyIDEuMzItMy44MzMgMS41MTZsLS4zMzMuMDM0LS4zNDYuMDI5LS4zNi4wMjUtLjM3My4wMi0uNTg4LjAyNS0uNDEuMDEyLS42NDQuMDEzLS45MTUuMDA5LS45OC4wMDQtMy4zMTMtLjAwMS0uNzMtLjAwMy0uOTE0LS4wMS0uNDMzLS4wMDctLjQxOC0uMDExLS40MDMtLjAxNC0uMzg4LS4wMTYtLjM3NC0uMDIxLS4zNi0uMDI1LS4zNDUtLjAzLS4zMzMtLjAzM2MtMS43NC0uMTk2LTIuOTMzLS42MTYtMy44MzMtMS41MTZTLjM2NyAyMC4yMjEuMTcxIDE4LjQ4bC0uMDM0LS4zMzMtLjAyOS0uMzQ2LS4wMjUtLjM2LS4wMi0uMzczLS4wMjUtLjU4OC0uMDEyLS40MS0uMDEzLS42NDQtLjAwOS0uOTE1LS4wMDQtLjk4LjAwMS0zLjMxMy4wMDMtLjczLjAxLS45MTQuMDA3LS40MzMuMDExLS40MTguMDE0LS40MDMuMDE2LS4zODguMDIxLS4zNzQuMDI1LS4zNi4wMy0uMzQ1LjAzMy0uMzMzYy4xOTYtMS43NC42MTYtMi45MzMgMS41MTYtMy44MzNTMy43NzkuMzY3IDUuNTIuMTcxbC4zMzMtLjAzNC4zNDYtLjAyOS4zNi0uMDI1LjM3My0uMDIuNTg4LS4wMjUuNDEtLjAxMi42NDQtLjAxM3pNNi43OSA3LjNINC4wNWMuMTMgNi4yNCAzLjI1IDkuOTkgOC43MiA5Ljk5aC4zMXYtMy41N2MyLjAxLjIgMy41MyAxLjY3IDQuMTQgMy41N2gyLjg0Yy0uNzgtMi44NC0yLjgzLTQuNDEtNC4xMS01LjAxIDEuMjgtLjc0IDMuMDgtMi41NCAzLjUxLTQuOThoLTIuNThjLS41NiAxLjk4LTIuMjIgMy43OC0zLjggMy45NVY3LjNIMTAuNXY2LjkyYy0xLjYtLjQtMy42Mi0yLjM0LTMuNzEtNi45MiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJtOS40ODkuMDA0LjcyOS0uMDAzaDMuNTY0bC43My4wMDMuOTE0LjAxLjQzMy4wMDcuNDE4LjAxMS40MDMuMDE0LjM4OC4wMTYuMzc0LjAyMS4zNi4wMjUuMzQ1LjAzLjMzMy4wMzNjMS43NC4xOTYgMi45MzMuNjE2IDMuODMzIDEuNTE2czEuMzIgMi4wOTIgMS41MTYgMy44MzNsLjAzNC4zMzMuMDI5LjM0Ni4wMjUuMzYuMDIuMzczLjAyNS41ODguMDEyLjQxLjAxMy42NDQuMDA5LjkxNS4wMDQuOTgtLjAwMSAzLjMxMy0uMDAzLjczLS4wMS45MTQtLjAwNy40MzMtLjAxMS40MTgtLjAxNC40MDMtLjAxNi4zODgtLjAyMS4zNzQtLjAyNS4zNi0uMDMuMzQ1LS4wMzMuMzMzYy0uMTk2IDEuNzQtLjYxNiAyLjkzMy0xLjUxNiAzLjgzM3MtMi4wOTIgMS4zMi0zLjgzMyAxLjUxNmwtLjMzMy4wMzQtLjM0Ni4wMjktLjM2LjAyNS0uMzczLjAyLS41ODguMDI1LS40MS4wMTItLjY0NC4wMTMtLjkxNS4wMDktLjk4LjAwNC0zLjMxMy0uMDAxLS43My0uMDAzLS45MTQtLjAxLS40MzMtLjAwNy0uNDE4LS4wMTEtLjQwMy0uMDE0LS4zODgtLjAxNi0uMzc0LS4wMjEtLjM2LS4wMjUtLjM0NS0uMDMtLjMzMy0uMDMzYy0xLjc0LS4xOTYtMi45MzMtLjYxNi0zLjgzMy0xLjUxNlMuMzY3IDIwLjIyMS4xNzEgMTguNDhsLS4wMzQtLjMzMy0uMDI5LS4zNDYtLjAyNS0uMzYtLjAyLS4zNzMtLjAyNS0uNTg4LS4wMTItLjQxLS4wMTMtLjY0NC0uMDA5LS45MTUtLjAwNC0uOTguMDAxLTMuMzEzLjAwMy0uNzMuMDEtLjkxNC4wMDctLjQzMy4wMTEtLjQxOC4wMTQtLjQwMy4wMTYtLjM4OC4wMjEtLjM3NC4wMjUtLjM2LjAzLS4zNDUuMDMzLS4zMzNjLjE5Ni0xLjc0LjYxNi0yLjkzMyAxLjUxNi0zLjgzM1MzLjc3OS4zNjcgNS41Mi4xNzFsLjMzMy0uMDM0LjM0Ni0uMDI5LjM2LS4wMjUuMzczLS4wMi41ODgtLjAyNS40MS0uMDEyLjY0NC0uMDEzek02Ljc5IDcuM0g0LjA1Yy4xMyA2LjI0IDMuMjUgOS45OSA4LjcyIDkuOTloLjMxdi0zLjU3YzIuMDEuMiAzLjUzIDEuNjcgNC4xNCAzLjU3aDIuODRjLS43OC0yLjg0LTIuODMtNC40MS00LjExLTUuMDEgMS4yOC0uNzQgMy4wOC0yLjU0IDMuNTEtNC45OGgtMi41OGMtLjU2IDEuOTgtMi4yMiAzLjc4LTMuOCAzLjk1VjcuM0gxMC41djYuOTJjLTEuNi0uNC0zLjYyLTIuMzQtMy43MS02LjkyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type VkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** VK, brand colour #0077FF. */
export function VkLogo({ size = 48, variant = "icon", color = "currentColor", alt = "VK", style, ...props }: VkLogoProps) {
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

export default VkLogo;
