// FreeBSD logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MiI+PGcgZmlsbD0iI2I1MDEwZiI+PHBhdGggZD0iTTI1Mi43MjMgNS4xMWMxMy41MDggMTMuNS0yMy45MzkgNzIuODQ4LTMwLjI3IDc5LjE4Mi02LjMzIDYuMzIxLTIyLjQwOS41MDUtMzUuOTEtMTMtMTMuNTA4LTEzLjUtMTkuMzI3LTI5LjU4My0xMi45OTYtMzUuOTE0IDYuMzI3LTYuMzMzIDY1LjY3MS00My43NzcgNzkuMTc2LTMwLjI2OU02My4zMDUgMTkuMzk0Yy0yMC42MjItMTEuNy00OS45NjYtMjQuNzE2LTU5LjMtMTUuMzgtOS40NTggOS40NTQgNC4wMzQgMzkuNDU4IDE1Ljg1OCA2MC4xMTdhMTI2LjggMTI2LjggMCAwIDEgNDMuNDQyLTQ0LjczNyIvPjxwYXRoIGQ9Ik0yMzIuMTIzIDc5LjYzNmMxLjg5OSA2LjQ0IDEuNTU4IDExLjc2LTEuNTIyIDE0LjgzNC03LjE5MyA3LjE5Ni0yNi42MjQtLjQ2NC00NC4xNC0xNy4xMzRhODkgODkgMCAwIDEtMy42MjctMy40MjhjLTYuMzM0LTYuMzM2LTExLjI2Mi0xMy4wOC0xNC40MTQtMTkuMjkxLTYuMTM1LTExLjAwNi03LjY3LTIwLjcyNi0zLjAzMy0yNS4zNjQgMi41MjctMi41MjQgNi41Ny0zLjIxMiAxMS41MDItMi4zMjUgMy4yMTYtMi4wMzQgNy4wMTMtNC4zIDExLjE3Ni02LjYyMS0xNi45MjktOC44My0zNi4xNzYtMTMuODE3LTU2LjU5My0xMy44MTdDNjMuNzUzIDYuNDkgOC44NTQgNjEuMzggOC44NTQgMTI5LjEwNWMwIDY3LjcxMyA1NC45IDEyMi42MSAxMjIuNjE4IDEyMi42MSA2Ny43MiAwIDEyMi42MTYtNTQuODk3IDEyMi42MTYtMTIyLjYxIDAtMjEuODctNS43NC00Mi4zNzctMTUuNzY3LTYwLjE1Ni0yLjE2NyAzLjk1NS00LjI3NCA3LjU3OC02LjE5OCAxMC42ODciLz48L2c+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjZmZmZmZmIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1MiI+PGcgZmlsbD0iI2M0MDExMCI+PHBhdGggZD0iTTI1Mi43MjMgNS4xMWMxMy41MDggMTMuNS0yMy45MzkgNzIuODQ4LTMwLjI3IDc5LjE4Mi02LjMzIDYuMzIxLTIyLjQwOS41MDUtMzUuOTEtMTMtMTMuNTA4LTEzLjUtMTkuMzI3LTI5LjU4My0xMi45OTYtMzUuOTE0IDYuMzI3LTYuMzMzIDY1LjY3MS00My43NzcgNzkuMTc2LTMwLjI2OU02My4zMDUgMTkuMzk0Yy0yMC42MjItMTEuNy00OS45NjYtMjQuNzE2LTU5LjMtMTUuMzgtOS40NTggOS40NTQgNC4wMzQgMzkuNDU4IDE1Ljg1OCA2MC4xMTdhMTI2LjggMTI2LjggMCAwIDEgNDMuNDQyLTQ0LjczNyIvPjxwYXRoIGQ9Ik0yMzIuMTIzIDc5LjYzNmMxLjg5OSA2LjQ0IDEuNTU4IDExLjc2LTEuNTIyIDE0LjgzNC03LjE5MyA3LjE5Ni0yNi42MjQtLjQ2NC00NC4xNC0xNy4xMzRhODkgODkgMCAwIDEtMy42MjctMy40MjhjLTYuMzM0LTYuMzM2LTExLjI2Mi0xMy4wOC0xNC40MTQtMTkuMjkxLTYuMTM1LTExLjAwNi03LjY3LTIwLjcyNi0zLjAzMy0yNS4zNjQgMi41MjctMi41MjQgNi41Ny0zLjIxMiAxMS41MDItMi4zMjUgMy4yMTYtMi4wMzQgNy4wMTMtNC4zIDExLjE3Ni02LjYyMS0xNi45MjktOC44My0zNi4xNzYtMTMuODE3LTU2LjU5My0xMy44MTdDNjMuNzUzIDYuNDkgOC44NTQgNjEuMzggOC44NTQgMTI5LjEwNWMwIDY3LjcxMyA1NC45IDEyMi42MSAxMjIuNjE4IDEyMi42MSA2Ny43MiAwIDEyMi42MTYtNTQuODk3IDEyMi42MTYtMTIyLjYxIDAtMjEuODctNS43NC00Mi4zNzctMTUuNzY3LTYwLjE1Ni0yLjE2NyAzLjk1NS00LjI3NCA3LjU3OC02LjE5OCAxMC42ODciLz48L2c+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjMuNjgyIDIuNDA2Yy0uMDAxLS4xNDktLjA5Ny0uMTg3LS4yNC0uMTg5aC0uMjV2LjY1OWguMTA4di0uMjgyaC4xMDJsLjE3LjI4MmguMTIybC0uMTg0LS4yOWMuMTAyLS4wMTIuMTc1LS4wNjUuMTcyLS4xOG0tLjM4Mi4wOTZ2LS4xOTNoLjEzYy4wNi0uMDAyLjE0NS4wMTEuMTQzLjA4OS4wMDUuMDktLjA4LjEwNy0uMTUzLjEwM3pNMjEuODUxIDEuNDljMS4xNzIgMS4xNzEtMi4wNzcgNi4zMTktMi42MjYgNi44NjktLjU0OS41NDgtMS45NDQuMDQ0LTMuMTE1LTEuMTI4cy0xLjY3Ni0yLjU2Ni0xLjEyNy0zLjExNVMyMC42OC4zMTggMjEuODUxIDEuNDlNMS42NTIgNi42MUMuNjI2IDQuODE4LS41NDQgMi4yMTUuMjc2IDEuMzk1Yy44MS0uODEgMy4zNTUuMzE5IDUuMTQ0IDEuMzM0QTExIDExIDAgMCAwIDEuNjUyIDYuNjFtMTguOTUuNDE4YTEwLjYgMTAuNiAwIDAgMSAxLjM2OCA1LjIxOGMwIDUuODc0LTQuNzYyIDEwLjYzNi0xMC42MzcgMTAuNjM2QzUuNDU5IDIyLjg4Mi42OTcgMTguMTIuNjk3IDEyLjI0Ni42OTcgNi4zNzEgNS40NTkgMS42MSAxMS4zMzMgMS42MWMxLjc3MSAwIDMuNDQxLjQzMyA0LjkwOSAxLjE5OS0uMzYxLjIwMS0uNjkuMzk4LS45NjkuNTc0LS40MjgtLjA3Ny0uNzc4LS4wMTctLjk5OC4yMDItLjQwMi40MDItLjI2OSAxLjI0NS4yNjMgMi4yLjI3My41MzkuNzAxIDEuMTI0IDEuMjUgMS42NzRxLjE1NC4xNTUuMzE1LjI5N2MxLjUxOSAxLjQ0NiAzLjIwNSAyLjExMSAzLjgyOSAxLjQ4Ni4yNjctLjI2Ny4yOTctLjcyOC4xMzItMS4yODcuMTY3LS4yNy4zNS0uNTg0LjUzOC0uOTI3bTIuODE0LTUuMDg4Yy0uMzIyIDAtLjU4NC4yNjYtLjU4NC41OTVzLjI2MS41OTUuNTg0LjU5NS41ODQtLjI2Ni41ODQtLjU5NS0uMjYxLS41OTUtLjU4NC0uNTk1bTAgMS4wODdjLS4yNTIgMC0uNDU3LS4yMi0uNDU3LS40OTJzLjIwNC0uNDkyLjQ1Ny0uNDkyYy4yNTIgMCAuNDU3LjIyLjQ1Ny40OTJzLS4yMDQuNDkyLS40NTcuNDkyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type FreebsdLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** FreeBSD, brand colour #AB2B28. */
export function FreebsdLogo({ size = 48, variant = "icon", color = "currentColor", alt = "FreeBSD", style, ...props }: FreebsdLogoProps) {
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

export default FreebsdLogo;
