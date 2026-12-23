// Pendle logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM3LjUgMzcuNSAxNzUgMTc1Ij48cGF0aCBmaWxsPSIjZGVkZWRlIiBkPSJNMTE2Ljg4IDM4LjAyYTY5IDY5IDAgMCAwLTcuMjYgMS4xOEM5NS42IDQyLjE1IDgxLjI4IDUwLjgyIDcxLjYgNjIuMjdjLTcuNjcgOS4wOC0xMy40IDIxLjAzLTE1LjM1IDMyLjExLS45NyA1LjQ0LTEuMSA2LjkyLTEuMSAxMy4xMnMuMTMgNy42NyAxLjEgMTMuMTJjMS4zIDcuNDUgNC43NSAxNi4zOCA4Ljk4IDIzLjMzLjY5IDEuMTUgMS4yNyAyLjIgMS4yNyAyLjM1cy0uNjcuOTctMS40NyAxLjgyYTM5IDM5IDAgMCAwLTguODggMTYuNjNjLS45MiA0LjAyLTEuMDMgNC43NS0xIDkuMjUgMCA1IC4yNSA2LjggMS42MyAxMS40MyAzLjYgMTIuMTcgMTQuMTcgMjIuMzkgMjYuNjIgMjUuNjkgMTkuMjIgNS4xMyAzOC43LTQuNzcgNDYuMDctMjMuNDIuODYtMi4yIDEuOTYtNi40OCAyLjE4LTguNjUuMi0xLjgzLjMyLTEuOTMgMi40Ny0yLjE3IDcuMzEtLjgxIDE0Ljk4LTMuMjMgMjIuODgtNy4xOCAxOC42Mi05LjMyIDMzLjI4LTI4Ljg4IDM2Ljc4LTQ5LjA1Ljk3LTUuNyAxLjA3LTYuOTMgMS4wNy0xMy4xNSAwLTguOTctMS0xNS4wNS0zLjc1LTIzLjA4LTcuMDItMjAuMzUtMjMuNjUtMzYuNjUtNDQuMzUtNDMuNDJhNzMgNzMgMCAwIDAtOS43NS0yLjQ4Yy01LjM1LTEuMDUtMTQuMDUtMS4yNy0yMC4xMi0uNSIvPjxwYXRoIGZpbGw9IiMxZTQ0ODAiIGQ9Ik02NS41OCAxNDcuNTJhMzkgMzkgMCAwIDAtOS40MyAxNy4yM2MtLjkyIDQuMDItMS4wMyA0Ljc1LTEgOS4yNSAwIDUgLjI1IDYuOCAxLjYzIDExLjQzIDMuNiAxMi4xNyAxNC4xNyAyMi4zOSAyNi42MiAyNS42OSAxOS4yMiA1LjEzIDM4LjctNC43NyA0Ni4wNy0yMy40Mi44Ni0yLjIgMS45Ni02LjQ4IDIuMTgtOC42NS4xLTEgLjMtMS42NS41My0xLjczLjI3LS4xMi4yNy0uMjUtLjA4LS43NWEyIDIgMCAwIDEtLjI3LTEuMTJjLjE0LS41LjEyLS41LS40My4wMi0xLjE1IDEuMDgtMTEuMS45Ni0xOC4wNS0uMjItMTguMzctMy4xNS0zNC41Ny0xMy4zLTQ0Ljc3LTI4LjA3LTEuMDUtMS41LTEuMjMtMS40OC0zIC4zNCIvPjxwYXRoIGZpbGw9IiMxNTJlNTEiIGQ9Im05My4zNSA0NS4xMi00LjIzIDIuMTMuMDggNDQgLjA1IDQzLjk3LS41NS4zOGMtLjMyLjItMS4yLjQyLTEuOTUuNTItNS44Ny43OC0xMy44IDQuNTgtMTguNDIgOC45bC0xLjUgMS4zOCAxLjEyIDEuNjJhNzUgNzUgMCAwIDAgMTYuMTcgMTYuMjhjMTIuNjggOS4xIDI3IDEzLjQyIDQzLjQ2IDEzLjE1bDQuMy0uMDcuMDctM2MuMzUtMTMuMzgtNy4xMi0yNi41OC0xOS4wMi0zMy41OGE0MCA0MCAwIDAgMC0xMi42OC00LjY4IDUgNSAwIDAgMS0xLjY3LS41MmwtLjU4LS4zNVY4OS40MmMwLTI1LjE3LS4xLTQ1Ljk1LS4yMi00Ni4xMi0uMTYtLjI1LTEuMjMuMi00LjQzIDEuODIiLz48L3N2Zz4K";

export type PendleLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Pendle, brand colour #1E4480. */
export function PendleLogo({ size = 48, alt = "Pendle", style, ...props }: PendleLogoProps) {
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

export default PendleLogo;
