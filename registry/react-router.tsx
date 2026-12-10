// React Router logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNjYTQyNDUiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyLjExOCA1LjQ2NmEyLjMgMi4zIDAgMCAwLS42MjMuMDhjLS4yNzguMDY3LS43MDIuMzMyLS45NTMuNTgzLS40MS40MjMtLjQ5LjYwOS0uNjYyIDEuNDY5LS4wOC40MjMuNDEgMS40My44NDcgMS43MzQuNDUuMzE3IDEuMDg1LjUwMiAyLjA2NS42MDggMS40MjkuMTYgMS44NC42MzYgMS44NCAyLjE5NyAwIDEuMzc3LS4zODUgMS43NDctMS45NiAxLjkwNi0xLjcwNy4xNzItMi41OC44MzQtMi43NjUgMi4xMTctLjEwNi43ODEuNDEgMS43NiAxLjEyNSAyLjA5MSAxLjYyNy43NjggMy4xNS0uMTk4IDMuNDY3LTIuMTk2LjIxMS0xLjI4NC42MjItMS42NDIgMS45OTgtMS43NDcgMS41ODgtLjEzMyAyLjQwOS0uNjc1IDIuNzEzLTEuNzg3LjI3OC0xLjAyLS4zMDQtMi4xNTctMS4yOTctMi41NTQtLjI2NC0uMTA2LS44NzMtLjIzOC0xLjM1LS4yOTEtMS40OTUtLjE2LTEuODc5LS40MjQtMi4wMzgtMS4zOS0uMjI1LTEuMzM3LS4zMTctMS41NjItLjc5NC0yLjA5YTIuMTcgMi4xNyAwIDAgMC0xLjYxMy0uNzNtLTQuNzg1IDQuMzZhMi4yIDIuMiAwIDAgMC0uNDk3LjA0OGMtMS40NjkuMzE4LTIuMTcgMi4wNTEtMS4zNSAzLjI5NSAxLjE3OCAxLjc3NCAzLjk0NC45NTMgMy45Ny0xLjE3Ny4wMTItMS4xOTMtLjk4LTIuMTQzLTIuMTIzLTIuMTY2TTIuMDg5IDE0LjE5YTIuMiAyLjIgMCAwIDAtLjQyNy4wNTJjLTIuMTU4LjQ3Ni0yLjIzNyAzLjYyNi0uMTA2IDQuMTgyLjUzLjE0NS41ODIuMTQ1IDEuMTExLjAxMyAxLjE5MS0uMzE4IDEuODY2LTEuNDU2IDEuNTQ5LTIuNjA3LS4yNzgtMS4wMi0xLjE0NC0xLjY2NC0yLjEyNy0xLjY0bTE5LjgyNC4wMDhjLS4yMzMuMDAyLS40NzcuMDU4LS43ODQuMTYyLTEuMzkuNDc3LTEuODY2IDIuMDkyLS45OCAzLjMzNi41NTcuNzk0IDEuOTYgMS4wNTggMi44Mi41MTYgMS40MTYtLjg3NCAxLjM2My0zLjA1Ny0uMDkzLTMuNzQ2LS4zOC0uMTg2LS42NjMtLjI3MS0uOTYzLS4yNjgiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTE4IDUuNDY2YTIuMyAyLjMgMCAwIDAtLjYyMy4wOGMtLjI3OC4wNjctLjcwMi4zMzItLjk1My41ODMtLjQxLjQyMy0uNDkuNjA5LS42NjIgMS40NjktLjA4LjQyMy40MSAxLjQzLjg0NyAxLjczNC40NS4zMTcgMS4wODUuNTAyIDIuMDY1LjYwOCAxLjQyOS4xNiAxLjg0LjYzNiAxLjg0IDIuMTk3IDAgMS4zNzctLjM4NSAxLjc0Ny0xLjk2IDEuOTA2LTEuNzA3LjE3Mi0yLjU4LjgzNC0yLjc2NSAyLjExNy0uMTA2Ljc4MS40MSAxLjc2IDEuMTI1IDIuMDkxIDEuNjI3Ljc2OCAzLjE1LS4xOTggMy40NjctMi4xOTYuMjExLTEuMjg0LjYyMi0xLjY0MiAxLjk5OC0xLjc0NyAxLjU4OC0uMTMzIDIuNDA5LS42NzUgMi43MTMtMS43ODcuMjc4LTEuMDItLjMwNC0yLjE1Ny0xLjI5Ny0yLjU1NC0uMjY0LS4xMDYtLjg3My0uMjM4LTEuMzUtLjI5MS0xLjQ5NS0uMTYtMS44NzktLjQyNC0yLjAzOC0xLjM5LS4yMjUtMS4zMzctLjMxNy0xLjU2Mi0uNzk0LTIuMDlhMi4xNyAyLjE3IDAgMCAwLTEuNjEzLS43M20tNC43ODUgNC4zNmEyLjIgMi4yIDAgMCAwLS40OTcuMDQ4Yy0xLjQ2OS4zMTgtMi4xNyAyLjA1MS0xLjM1IDMuMjk1IDEuMTc4IDEuNzc0IDMuOTQ0Ljk1MyAzLjk3LTEuMTc3LjAxMi0xLjE5My0uOTgtMi4xNDMtMi4xMjMtMi4xNjZNMi4wODkgMTQuMTlhMi4yIDIuMiAwIDAgMC0uNDI3LjA1MmMtMi4xNTguNDc2LTIuMjM3IDMuNjI2LS4xMDYgNC4xODIuNTMuMTQ1LjU4Mi4xNDUgMS4xMTEuMDEzIDEuMTkxLS4zMTggMS44NjYtMS40NTYgMS41NDktMi42MDctLjI3OC0xLjAyLTEuMTQ0LTEuNjY0LTIuMTI3LTEuNjRtMTkuODI0LjAwOGMtLjIzMy4wMDItLjQ3Ny4wNTgtLjc4NC4xNjItMS4zOS40NzctMS44NjYgMi4wOTItLjk4IDMuMzM2LjU1Ny43OTQgMS45NiAxLjA1OCAyLjgyLjUxNiAxLjQxNi0uODc0IDEuMzYzLTMuMDU3LS4wOTMtMy43NDYtLjM4LS4xODYtLjY2My0uMjcxLS45NjMtLjI2OCIvPjwvc3ZnPgo=\") center / contain no-repeat";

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
