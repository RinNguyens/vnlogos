// AppFlowy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MSA0MCI+PHBhdGggZmlsbD0iI2Y3OTMxZSIgZD0iTTM5Ljk2IDI0LjAyQzM4LjggMzAuMTcgMzMuNzggMzUuNTMgMjggMzguNTRhNS40IDUuNCAwIDAgMS0yLjM0LjY1aDEyLjI2YzEuMTkgMCAyLjAzLS44NyAyLjAzLTEuOTZ6Ii8+PHBhdGggZmlsbD0iIzg0MjdlMCIgZD0ibTE1LjQ0IDEyLjE2LS41My4zOWMtMyAyLjEtMTIuMDggOC44LTE0LjE1IDUuODlDLTEuMjcgMTUuNi44OSA3LjU4IDYuMDkgMy43Yy4wOS0uMDkuMjItLjEzLjMtLjIyIDUuNy0zLjk3IDkuOTMtMy40IDEyLS41MiAxLjk0IDIuNy0uMjIgNi45Ny0yLjk1IDkuMiIvPjxwYXRoIGZpbGw9IiNmZmJkMDAiIGQ9Im0zMy44NyAzNi4xLS4zLjIyYy01LjcgMy45Ni05LjkzIDMuNC0xMiAuNTItMS45NC0yLjcuMjItNi45OCAyLjk1LTkuMmwuNTMtLjRjMy0yLjA0IDEyLjA4LTguOCAxNC4xMS01Ljg4IDIuMDggMi44My0uMDQgMTAuODYtNS4yOSAxNC43NCIvPjxwYXRoIGZpbGw9IiNlMzAwNmQiIGQ9Ik0xOCAzOC44NWMtMi45MSAyLjA1LTExLjMtLjE4LTE1LjEzLTUuNTlhMSAxIDAgMCAxLS4yMi0uM0MtMS4xIDI3LjUtLjQ4IDIzLjQgMi4zOSAyMS40NWMyLjgyLTEuOTcgNy4yMy4zIDkuNDMgMy4xNC4wOS4xMy4xOC4yMS4yNy4zNCAyLjA3IDIuOTMgOC44NiAxMS45MSA1LjkgMTMuOTIiLz48cGF0aCBmaWxsPSIjOTMyN2ZmIiBkPSJNMTUuNDQgMTIuMTZjLTQuMDYgMS43OC0xMi43IDUuNDUtMTMuOTggMi40OC0xLjEtMi40OC45My03LjU0IDQuNjMtMTAuOTQuMDktLjA5LjIyLS4xMy4zMS0uMjIgNS42OS0zLjk3IDkuOTItMy40IDEyLS41MiAxLjkzIDIuNy0uMjMgNi45Ny0yLjk2IDkuMiIvPjxwYXRoIGZpbGw9IiMwMGI1ZmYiIGQ9Ik0zNy42NiAxOC40Yy0yLjgyIDEuOTYtNy4yMy0uMzEtOS40My0zLjE0bC0uMjctLjM1Yy0yLjEyLTIuOTctOC45LTExLjk1LTYtMTMuOTYgMi45MS0yLjA1IDExLjM0LjE4IDE1LjE3IDUuNThsLjI3LjM1YzMuNyA1LjQ1IDMuMTMgOS41MS4yNiAxMS41MiIvPjxwYXRoIGZpbGw9IiMwMGM4ZmYiIGQ9Ik0zNy42NiAxOC40Yy0yLjgyIDEuOTYtNy4yMy0uMzEtOS40My0zLjE1LTEuODEtNC4xNC01LjMtMTIuMy0yLjM5LTEzLjUxQzI4LjUuNiAzMy45NiAyLjg2IDM3LjQ1IDYuODdjMy42NiA1LjQ1IDMuMDkgOS41LjIyIDExLjUxIi8+PHBhdGggZmlsbD0iI2ZmY2UwMCIgZD0iTTMzLjg3IDM2LjFjLS4wOS4wOS0uMTcuMTMtLjMuMjItNS43IDMuOTctOS45MyAzLjQtMTIgLjUyLTEuOTQtMi43LjIyLTYuOTggMi45NS05LjIgNC4wNi0xLjc5IDEyLjctNS40NSAxMy45OC0yLjQ5IDEuMTUgMi40OS0uODggNy41NS00LjYzIDEwLjk1Ii8+PHBhdGggZmlsbD0iI2ZiMDA2ZCIgZD0iTTE0LjIgMzguMDZjLTIuNjQgMS4xMy04LjExLTEuMDktMTEuNTUtNS4xLTMuNzUtNS40NS0zLjEzLTkuNTUtLjI3LTExLjUxIDIuODMtMS45NyA3LjI0LjMgOS40NCAzLjE0IDEuODEgNC4xIDUuMyAxMi4yNSAyLjM4IDEzLjQ3Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCA0MSA0MCI+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMzkuOTYgMjQuMDJDMzguOCAzMC4xNyAzMy43OCAzNS41MyAyOCAzOC41NGE1LjQgNS40IDAgMCAxLTIuMzQuNjVoMTIuMjZjMS4xOSAwIDIuMDMtLjg3IDIuMDMtMS45NnpNMTUuNDQgMTIuMTZsLS41My4zOWMtMyAyLjEtMTIuMDggOC44LTE0LjE1IDUuODlDLTEuMjcgMTUuNi44OSA3LjU4IDYuMDkgMy43Yy4wOS0uMDkuMjItLjEzLjMtLjIyIDUuNy0zLjk3IDkuOTMtMy40IDEyLS41MiAxLjk0IDIuNy0uMjIgNi45Ny0yLjk1IDkuMiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0ibTMzLjg3IDM2LjEtLjMuMjJjLTUuNyAzLjk2LTkuOTMgMy40LTEyIC41Mi0xLjk0LTIuNy4yMi02Ljk4IDIuOTUtOS4ybC41My0uNGMzLTIuMDQgMTIuMDgtOC44IDE0LjExLTUuODggMi4wOCAyLjgzLS4wNCAxMC44Ni01LjI5IDE0Ljc0TTE4IDM4Ljg1Yy0yLjkyIDIuMDUtMTEuMy0uMTgtMTUuMTMtNS41OWExIDEgMCAwIDEtLjIyLS4zQy0xLjEgMjcuNS0uNDggMjMuNCAyLjM4IDIxLjQ1YzIuODMtMS45NyA3LjI0LjMgOS40NCAzLjE0LjA5LjEzLjE4LjIxLjI3LjM1IDIuMDcgMi45MiA4Ljg2IDExLjkgNS45IDEzLjltLTIuNTUtMjYuNjhjLTQuMDYgMS43OS0xMi43IDUuNDUtMTMuOTggMi40OC0xLjEtMi40OC45My03LjU0IDQuNjMtMTAuOTQuMDktLjA5LjIyLS4xMy4zMS0uMjIgNS42OS0zLjk3IDkuOTItMy40IDEyLS41MiAxLjkzIDIuNy0uMjMgNi45Ny0yLjk2IDkuMm0yMi4yMiA2LjI0Yy0yLjgyIDEuOTYtNy4yMy0uMzEtOS40My0zLjE0bC0uMjctLjM1Yy0yLjEyLTIuOTctOC45LTExLjk1LTYtMTMuOTYgMi45MS0yLjA1IDExLjM0LjE4IDE1LjE3IDUuNThsLjI3LjM1YzMuNyA1LjQ1IDMuMTMgOS41MS4yNiAxMS41MiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTM3LjY2IDE4LjRjLTIuODIgMS45Ni03LjIzLS4zMS05LjQzLTMuMTUtMS44MS00LjE0LTUuMy0xMi4zLTIuMzktMTMuNTFDMjguNS42IDMzLjk2IDIuODYgMzcuNDUgNi44N2MzLjY2IDUuNDUgMy4wOSA5LjUuMjIgMTEuNTFtLTMuNzkgMTcuN2MtLjA5LjEtLjE3LjE0LS4zLjIzLTUuNyAzLjk3LTkuOTMgMy40LTEyIC41Mi0xLjk0LTIuNy4yMi02Ljk4IDIuOTUtOS4yIDQuMDYtMS43OSAxMi43LTUuNDUgMTMuOTgtMi40OSAxLjE1IDIuNDktLjg4IDcuNTUtNC42MyAxMC45NU0xNC4yIDM4LjA2Yy0yLjY0IDEuMTQtOC4xMS0xLjA5LTExLjU1LTUuMS0zLjc1LTUuNDUtMy4xMy05LjU1LS4yNy0xMS41MSAyLjgzLTEuOTcgNy4yNC4zIDkuNDQgMy4xNCAxLjgxIDQuMSA1LjMgMTIuMjUgMi4zOCAxMy40NyIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppflowyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** AppFlowy, brand colour #F7931E. */
export function AppflowyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "AppFlowy", style, ...props }: AppflowyLogoProps) {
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

export default AppflowyLogo;
