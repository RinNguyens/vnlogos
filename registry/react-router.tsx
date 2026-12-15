// React Router logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjYTQyNDUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjEyIDUuNDdhMiAyIDAgMCAwLS42Mi4wOGMtLjI4LjA2LS43LjMzLS45Ni41OC0uNC40Mi0uNDkuNi0uNjYgMS40Ny0uMDguNDIuNDEgMS40My44NSAxLjczLjQ1LjMyIDEuMDguNSAyLjA2LjYxIDEuNDMuMTYgMS44NC42NCAxLjg0IDIuMiAwIDEuMzctLjM4IDEuNzQtMS45NiAxLjktMS43LjE4LTIuNTguODQtMi43NiAyLjEyLS4xLjc4LjQgMS43NiAxLjEyIDIuMSAxLjYzLjc2IDMuMTUtLjIgMy40Ny0yLjIuMjEtMS4yOS42Mi0xLjY1IDItMS43NSAxLjU5LS4xNCAyLjQtLjY4IDIuNzEtMS43OWEyLjIgMi4yIDAgMCAwLTEuMy0yLjU1Yy0uMjYtLjEtLjg3LS4yNC0xLjM1LS4zLTEuNS0uMTUtMS44OC0uNDItMi4wMy0xLjM4LS4yMy0xLjM0LS4zMi0xLjU3LS44LTIuMWEyLjIgMi4yIDAgMCAwLTEuNjEtLjcyTTcuMzMgOS44M2EyIDIgMCAwIDAtLjUuMDQgMi4xNyAyLjE3IDAgMCAwLTEuMzQgMy4zYzEuMTcgMS43NyAzLjk0Ljk1IDMuOTctMS4xOGEyLjE3IDIuMTcgMCAwIDAtMi4xMy0yLjE2TTIuMSAxNC4xOWEyIDIgMCAwIDAtLjQzLjA1Yy0yLjE2LjQ4LTIuMjQgMy42My0uMSA0LjE4LjUzLjE1LjU4LjE1IDEuMS4wMmEyLjEgMi4xIDAgMCAwIDEuNTYtMi42MSAyLjE1IDIuMTUgMCAwIDAtMi4xMy0xLjY0bTE5LjgyIDBxLS4zMy4wMi0uNzguMTdjLTEuNC40OC0xLjg3IDIuMS0uOTggMy4zNC41Ni43OSAxLjk2IDEuMDUgMi44Mi41MSAxLjQyLS44NyAxLjM2LTMuMDUtLjEtMy43NGEyIDIgMCAwIDAtLjk2LS4yNyIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTIgNS40N2EyIDIgMCAwIDAtLjYyLjA4Yy0uMjguMDYtLjcuMzMtLjk2LjU4LS40LjQyLS40OS42LS42NiAxLjQ3LS4wOC40Mi40MSAxLjQzLjg1IDEuNzMuNDUuMzIgMS4wOC41IDIuMDYuNjEgMS40My4xNiAxLjg0LjY0IDEuODQgMi4yIDAgMS4zNy0uMzggMS43NC0xLjk2IDEuOS0xLjcuMTgtMi41OC44NC0yLjc2IDIuMTItLjEuNzguNCAxLjc2IDEuMTIgMi4xIDEuNjMuNzYgMy4xNS0uMiAzLjQ3LTIuMi4yMS0xLjI5LjYyLTEuNjUgMi0xLjc1IDEuNTktLjE0IDIuNC0uNjggMi43MS0xLjc5YTIuMiAyLjIgMCAwIDAtMS4zLTIuNTVjLS4yNi0uMS0uODctLjI0LTEuMzUtLjMtMS41LS4xNS0xLjg4LS40Mi0yLjAzLTEuMzgtLjIzLTEuMzQtLjMyLTEuNTctLjgtMi4xYTIuMiAyLjIgMCAwIDAtMS42MS0uNzJNNy4zMyA5LjgzYTIgMiAwIDAgMC0uNS4wNCAyLjE3IDIuMTcgMCAwIDAtMS4zNCAzLjNjMS4xNyAxLjc3IDMuOTQuOTUgMy45Ny0xLjE4YTIuMTcgMi4xNyAwIDAgMC0yLjEzLTIuMTZNMi4xIDE0LjE5YTIgMiAwIDAgMC0uNDMuMDVjLTIuMTYuNDgtMi4yNCAzLjYzLS4xIDQuMTguNTMuMTUuNTguMTUgMS4xLjAyYTIuMSAyLjEgMCAwIDAgMS41Ni0yLjYxIDIuMTUgMi4xNSAwIDAgMC0yLjEzLTEuNjRtMTkuODIgMHEtLjMzLjAyLS43OC4xN2MtMS40LjQ4LTEuODcgMi4xLS45OCAzLjM0LjU2Ljc5IDEuOTYgMS4wNSAyLjgyLjUxIDEuNDItLjg3IDEuMzYtMy4wNS0uMS0zLjc0YTIgMiAwIDAgMC0uOTYtLjI3Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ReactRouterLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** React Router, brand colour #CA4245. */
export function ReactRouterLogo({ size = 48, variant = "icon", color = "currentColor", alt = "React Router", style, ...props }: ReactRouterLogoProps) {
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

export default ReactRouterLogo;
