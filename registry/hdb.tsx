// HDBank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0NjQuMyIgaGVpZ2h0PSIxMjQuMSIgdmlld0JveD0iLTIgLTIuNiA0NjQuMyAxMjQuMSI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJoZGItZzEiIHgxPSIzNzYiIHgyPSI0MDYiIHkxPSIwIiB5Mj0iMCIgZ3JhZGllbnRVbml0cz0idXNlclNwYWNlT25Vc2UiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZiYjkxMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZmZGMwMCIvPjwvbGluZWFyR3JhZGllbnQ+PGxpbmVhckdyYWRpZW50IGlkPSJoZGItZzIiIHgxPSIzNjYiIHgyPSIzOTAiIHkxPSIxNCIgeTI9IjMxIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMyIgc3RvcC1jb2xvcj0iI2ZmZGMwMCIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI2ZiYjkxMCIvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxwYXRoIGZpbGw9IiNiZTExMjgiIGQ9Ik00Mi43IDExOS41Vjg3LjhoLTI4djMxLjdIMHYtNzFoMTQuOHYyN2gyNy45di0yN2gxNC44djcxem01MS44IDBoLTI5di03MWgyOXE2LjMgMCAxMC40IDEuNSA3LjEgMi41IDExLjUgOSAzLjUgNS4zIDQuOCAxMS41dDEuMyAxMS44cTAgMTQuMS01LjQgMjQtNy4zIDEzLjItMjIuNiAxMy4yTTEwNSA2Ni42cS0zLjMtNS44LTEyLjktNS44aC0xM3Y0Ni40aDEzcTEwIDAgMTQtMTAuNCAyLTUuNyAyLTEzLjUgMC0xMC45LTMuMS0xNi43Ii8+PHBhdGggZmlsbD0iIzQ2NDY0NiIgZD0iTTE2MS44IDExOS41aC0zMS4zdi03MWgzMy42cTEyLjcuMiAxOCA3LjYgMy4xIDQuNSAzLjEgMTAuOCAwIDYuNS0zLjEgMTAuNS0xLjggMi4yLTUuMyA0IDUuMyAyIDggNi4zdDIuNyAxMC40cTAgNi4zLTMuMSAxMS4zLTIgMy4zLTUgNS42LTMuMiAyLjYtNy44IDMuNS00LjUgMS05LjggMW0tLjMtMzEuM2gtMTcuMnYxOWgxN3E0LjUgMCA3LTEuMyA0LjYtMi4zIDQuNi04LjggMC01LjYtNC40LTcuNy0yLjUtMS4xLTctMS4ybTcuMi0xMy41cTIuOC0xLjcgMi44LTYuMiAwLTUtMy44LTYuNi0zLjItMS04LjItMWgtMTUuMnYxNS42aDE3cTQuNSAwIDcuNC0xLjhtMzMuMi01cTUuMy03LjIgMTguMy03LjIgOC40IDAgMTQuOSAzLjV0Ni41IDEzLjN2MjQuOGwuMSA2LjJxLjIgMi44LjggMy44dDIgMS42djIuMWgtMTQuNnEtLjYtMS42LS44LTMtLjMtMS41LS40LTMuMy0yLjggMy4yLTYuNCA1LjQtNC4zIDIuNi05LjggMi42LTcgMC0xMS41LTQuMnQtNC41LTExLjlxMC0xMCA3LjMtMTQuNCA0LTIuNCAxMS44LTMuNWw0LjUtLjVxMy43LS41IDUuMy0xLjMgMi45LTEuMyAyLjktNCAwLTMuMy0yLjItNC42dC02LjQtMS4ycS00LjggMC02LjcgMi40LTEuNCAxLjktMiA1aC0xMi44cS40LTcuMSAzLjctMTEuN20xMCAzOHExLjkgMS42IDQuNiAxLjYgNC4zIDAgOC0yLjYgMy42LTIuNyAzLjctOS44di01LjNxLTEuMi45LTIuNSAxLjR0LTMuNiAxbC0zIC42cS00LjIuOC02IDItMy4xIDEuOC0zLjEgNS45IDAgMy42IDEuOSA1LjJtNjUuNS0zM3EtNyAwLTkuNyA2LjMtMS40IDMuMy0xLjQgOC41djMwLjFoLTEzLjhWNjMuOWgxMy40djguMnEyLjctNC4zIDUtNi4yIDQuMy0zLjQgMTEtMy40IDguMSAwIDEzLjQgNC41IDUuMiA0LjUgNS4yIDE1djM3LjVoLTE0LjJWODUuNnEwLTQuMy0xLjEtNi43LTItNC4zLTcuOC00LjNtNzguMSA0NC45aC0xNi4xTDMyNyA5N2wtNS41IDZ2MTYuNWgtMTMuMXYtNzFoMTMuMXYzOC40TDMzOC4yIDY3aDE2LjZMMzM3IDg3LjJ6Ii8+PHBhdGggZmlsbD0idXJsKCNoZGItZzIpIiBkPSJtMzc4LjYtLjYgMS4yIDEwLjZjLjQgMi45LjUgNC44IDEgN3MxIDQuMyAxLjggNiAxLjggMy4zIDIuOSA0LjUgMi4zIDIuMiAzLjUgMi45IDMgMS4zIDMuNiAxLjZhMjA5IDIwOSAwIDAgMS0yNi42IDFjLTMuMy0uMS00LjIgMC01LjYtLjhzLTIuMi0yLTIuNi0zLjctLjMtNC4zLjItNi41IDEuMi00LjIgMi41LTYuNSAzLjYtNSA1LjUtNyAzLjktNCA2LTUuNSA1LjUtMyA2LjYtMy42Ii8+PHBhdGggZmlsbD0idXJsKCNoZGItZzEpIiBkPSJNMzc1LjMgNDAuOGMxLjUtLjMgMy40LS45IDguNy0xLjdzMTYuOC0yLjMgMjMtMy4zIDkuNS0xLjggMTQtMi44IDkuMi0yLjIgMTMtMy4ybDEwLTIuOSA5LTMuMWMzLjItMSA2LTIuNSA3LjMtMy0uMyAxLTEgNC4yLTEuNyA2LjJzLTIgNC0zIDYtMS44IDQtMyA2LTIuNyA0LTQgNmwtNCA2cS0xLjggMy00IDZjLTIuMiAzLTMuMyA0LTUgNnMtMy4yIDQtNSA2LTQgNC4yLTYgNmE0MSA0MSAwIDAgMS0xMy42IDguNGMtMi43IDEtNi41IDIuMS05IDIuMnMtNC4yLS42LTYtMS45LTMuMy0zLjgtNS01LjctMy42LTQtNS02LTIuMi00LjItMy4yLTYuNS0xLjktNS0yLjgtNy41bC0yLjYtOC0xLjgtNnEtLjQtMi40LS4zLTMuMiIvPjwvc3ZnPgo=";
const mask = color;

export type HdbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** HDBank wordmark, brand colour #BE1128. The colour logo is made for light backgrounds. */
export function HdbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "HDBank", style, ...props }: HdbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.741), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
        {...(props as object)}
      />
    );
  }
  return (
    <img
      src={color}
      height={height}
      alt={alt}
      draggable={false}
      style={{ height, width: "auto", ...style }}
      {...props}
    />
  );
}

export default HdbLogo;
