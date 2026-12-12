// CIMB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDMuNjEzIiBoZWlnaHQ9IjE2LjQzNyIgdmlld0JveD0iMCAwIDEwMy42MTMgMTYuNDM3Ij48ZGVmcz48c3R5bGU+LmNscy0xe2ZpbGw6I2RhMDAxYX08L3N0eWxlPjwvZGVmcz48ZyBpZD0iQ0lNQl9CYW5rXyIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTY2Ni44ODQgLTMwMS4yNDUpIj48cGF0aCBpZD0iUGF0aF8xNTQ2IiBkPSJNNjk1Ljc0NiAzMTIuMjVhMy41NjEgMy41NjEgMCAxIDEgMC01LjU3OGwuMDI4LjAyNiAxLjUxNy0xLjUxNi0uMDM2LS4wM2E1LjY4IDUuNjggMCAwIDAtMy43MjEtMS4zOTIgNS43IDUuNyAwIDEgMCAzLjcyMSAxMC4wMTdsLjAzNi0uMDM1LTEuNTE3LTEuNTE3em0zLjYgMi42aDIuMTh2LTEwLjc3aC0yLjE4em0xMC43Ny0zLjg4OGMtLjA3OC0uMTQ0LTMuOC02LjktMy44LTYuOWgtMi4xMjd2MTAuNzY4aDIuMTc1di02LjQzMWMuMTYxLjI3NyAzLjc1NCA2LjUxOSAzLjc1NCA2LjUxOXMzLjU3Ny02LjIzOSAzLjczOS02LjUxOXY2LjQzMWgyLjE3MXYtMTAuNzczSDcxMy45bC0zLjc4NCA2LjltMTQuODc2LTEuNjMzYTIuNTQgMi41NCAwIDAgMCAxLjI2NC0yLjJjMC0xLjg4MS0xLjI4NC0zLjA0OC0zLjM0Ny0zLjA0OGgtNC4zMzV2MTAuNzdoNC41MTVhMi45OTIgMi45OTIgMCAwIDAgMy4zMTgtMy4xMjEgMi41MyAyLjUzIDAgMCAwLTEuNDE1LTIuNG0tNC4yNDEtMy4zaDJjLjgzMiAwIDEuMzMxLjQ0NCAxLjMzMSAxLjE4NnMtLjUgMS4xODQtMS4zMzEgMS4xODRoLTJ6bTIuMTI5IDYuODcxaC0yLjEyOXYtMi41MzVoMi4xMjlhMS4yNyAxLjI3IDAgMSAxIDAgMi41MzUiIGNsYXNzPSJjbHMtMSIvPjxwYXRoIGlkPSJQYXRoXzE1NDciIGQ9Ik03MzQuODU5IDMxNC44MTFoLTQuMTg2di0xMC43NTRoNC4wNTJjMS44NzQgMCAzLjE3MiAxLjA3MSAzLjE3MiAyLjg2OGEyLjQ4IDIuNDggMCAwIDEtMS41ODcgMi4zNTkgMi42IDIuNiAwIDAgMSAxLjc1MSAyLjU1M2MwIDEuOTQ5LTEuMyAyLjk3NC0zLjIgMi45NzRtLS4yMjQtOS43MjhoLTIuODEydjMuNzM0aDIuODEyYzEuMTkyIDAgMi4xMTMtLjU5MiAyLjExMy0xLjg3NXMtLjkyMS0xLjg1OS0yLjExMy0xLjg1OW0uMTIxIDQuNzU4aC0yLjkzM3YzLjk0NWgyLjkzM2ExLjk4IDEuOTggMCAxIDAgMC0zLjk0NSIgY2xhc3M9ImNscy0xIi8+PHBhdGggaWQ9IlBhdGhfMTU0OCIgZD0iTTc0MC4yNzYgMzE0LjgxMmgtMS4yN2w0LjY1MS0xMC43aDEuMDYzbDQuNjUyIDEwLjdINzQ4LjFMNzQ2LjkyMyAzMTJoLTUuNDcxem0xLjU4Ni0zLjgwN2g0LjYzOGwtMi4zMS01LjYxOXoiIGNsYXNzPSJjbHMtMSIvPjxwYXRoIGlkPSJQYXRoXzE1NDkiIGQ9Ik03NTguNTg0IDMxMy4xODJoLjAyOXYtOS4wNjVoMS4wODd2MTAuN2gtMS4zNmwtNi4zNzctOS4xNTRoLS4wMzF2OS4xNTRoLTEuMDgzdi0xMC43aDEuMzU5eiIgY2xhc3M9ImNscy0xIi8+PHBhdGggaWQ9IlBhdGhfMTU1MCIgZD0iTTc2My40NTQgMzA4Ljc1M2guMTU1bDUuMDMtNC42MzhoMS41NjFsLTUuNCA0Ljg0OSA1LjcgNS44NDhoLTEuNmwtNS4yNTktNS41MTVoLS4xODR2NS41MTVoLTEuMDg3di0xMC43aDEuMDg0eiIgY2xhc3M9ImNscy0xIi8+PHBhdGggaWQ9IlJlY3RhbmdsZV81OTkiIGQ9Ik0wIDBoMTYuNDMzdjE2LjQzNkgweiIgc3R5bGU9ImZpbGw6bm9uZSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjY2Ljg4NCAzMDEuMjQ1KSIvPjxwYXRoIGlkPSJQYXRoXzE1NTEiIGQ9Ik02NzcuNTM0IDMwNC4zNUg2NjguOGwzLjg2NSA1LjExMWg4LjczNXoiIHN0eWxlPSJmaWxsOiNkYTAwMWEiLz48cGF0aCBpZD0iUGF0aF8xNTUyIiBkPSJNNjgxLjQgMzA5LjQ2MWgtOC43MzhsLTMuODY1IDUuMTE2aDguNzM0eiIgc3R5bGU9ImZpbGw6IzRlMDAwZCIvPjwvZz48L3N2Zz4K";
const mask = color;

export type CimbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** CIMB wordmark, brand colour #EC1C24. The colour logo is made for light backgrounds. */
export function CimbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "CIMB", style, ...props }: CimbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 6.302), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default CimbLogo;
