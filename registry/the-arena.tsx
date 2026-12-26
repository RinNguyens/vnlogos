// The Arena logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj48cmVjdCB3aWR0aD0iNTEyIiBoZWlnaHQ9IjUxMiIgcng9IjExMiIvPjxnIGZpbGw9IiNlYjU0MGEiPjxwYXRoIGQ9Ik00MTguMTIgMTk4LjA1djI3OC4xMkg0MTFWMjE4LjgzYzAtODUuNDktNjkuNjEtMTU1LjEtMTU1LjEtMTU1LjFTMTAxIDEzMy4xNiAxMDEgMjE4LjgzdjI1Ny4zNGgtNy4xMVYxOTguMDVjMC04OS42NyA3Mi41My0xNjIuMjEgMTYyLjItMTYyLjIxczE2Mi4wMyA3Mi41NCAxNjIuMDMgMTYyLjIiLz48cGF0aCBkPSJNMzg5Ljg2IDIxMy45djIzNi4wM2gtNy4xVjIzMS45NGMwLTY5Ljk4LTU2Ljg2LTEyNi44NC0xMjYuODUtMTI2Ljg0cy0xMjYuODYgNTYuNjctMTI2Ljg2IDEyNi42NnYyMTcuOThoLTcuMVYyMTMuNzJjMC03NCA1OS45Ny0xMzMuOTUgMTMzLjk2LTEzMy45NXMxMzMuOTUgNTkuOTYgMTMzLjk1IDEzMy45NXoiLz48cGF0aCBkPSJNMzYxLjggMjI5Ljc2VjQyMy41aC03LjExVjI0NC44OGMwLTU0LjQ4LTQ0LjI5LTk4Ljc4LTk4Ljc4LTk4Ljc4cy05OC43NyA0NC4zLTk4Ljc3IDk4Ljh2MTc4LjZoLTcuMVYyMjkuNzdjMC01OC41IDQ3LjM4LTEwNS44OSAxMDUuODgtMTA1Ljg5czEwNS43IDQ3LjQgMTA1LjcgMTA1Ljl6Ii8+PHBhdGggZD0iTTMzMy41NCAyNDUuNjJ2MTUxLjYzaC03LjFWMjU4YTcwLjYgNzAuNiAwIDAgMC03MC41My03MC41M2MtMzguODIgMC03MC41NCAzMS43LTcwLjU0IDcwLjUzdjEzOS4yNGgtNy4xVjI0NS42MWE3Ny43IDc3LjcgMCAwIDEgNzcuNjQtNzcuNjMgNzcuNyA3Ny43IDAgMCAxIDc3LjYzIDc3LjYzWiIvPjxwYXRoIGQ9Ik0zMDUuNDkgMjYxLjQ3VjM3MWgtNy4xMnYtOTkuODdhNDIuNSA0Mi41IDAgMCAwLTQyLjQ2LTQyLjQ2IDQyLjQgNDIuNCAwIDAgMC00Mi40NiA0Mi40NlYzNzFoLTcuMTJWMjYxLjQ3YTQ5LjYgNDkuNiAwIDAgMSA0OS41OC00OS41N2MyNy4zNCAwIDQ5LjM5IDIyLjIyIDQ5LjM5IDQ5LjU4aC4xOFoiLz48cGF0aCBkPSJNMjc3LjIzIDI3Ny4zM3Y2Ny4yNWgtNy4xdi02MC41MWMwLTcuODMtNi4zOC0xNC4yMi0xNC4yMi0xNC4yMmExNC4yNCAxNC4yNCAwIDAgMC0xNC4yMiAxNC4yMnY2MC41MWgtNy4xdi02Ny4yNUEyMS4zNiAyMS4zNiAwIDAgMSAyNTUuOSAyNTZhMjEuNDYgMjEuNDYgMCAwIDEgMjEuMzIgMjEuMzMiLz48L2c+PC9zdmc+Cg==";

export type TheArenaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** The Arena, brand colour #EB540A. */
export function TheArenaLogo({ size = 48, alt = "The Arena", style, ...props }: TheArenaLogoProps) {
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

export default TheArenaLogo;
