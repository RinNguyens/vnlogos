// CIMB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDMuNjEzIiBoZWlnaHQ9IjE2LjQzNyIgdmlld0JveD0iMCAwIDEwMy42MTMgMTYuNDM3Ij4KICAgIDxkZWZzPgogICAgICAgIDxzdHlsZT4KICAgICAgICAgICAgLmNscy0xe2ZpbGw6I2RhMDAxYX0uY2xzLTB7ZmlsbDpub25lfS5jbHMtMntmaWxsOiNkYTAwMWF9LmNscy0ze2ZpbGw6IzRlMDAwZH0KICAgICAgICA8L3N0eWxlPgogICAgPC9kZWZzPgogICAgPGcgaWQ9IkNJTUJfQmFua18iIGRhdGEtbmFtZT0iQ0lNQiBCYW5rIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNjY2Ljg4NCAtMzAxLjI0NSkiPgogICAgICAgIDxwYXRoIGlkPSJQYXRoXzE1NDYiIGQ9Ik02OTUuNzQ2IDMxMi4yNWEzLjU2MSAzLjU2MSAwIDEgMSAwLTUuNTc4bC4wMjguMDI2IDEuNTE3LTEuNTE2LS4wMzYtLjAzYTUuNjgyIDUuNjgyIDAgMCAwLTMuNzIxLTEuMzkyIDUuNyA1LjcgMCAxIDAgMy43MjEgMTAuMDE3bC4wMzYtLjAzNS0xLjUxNy0xLjUxNy0uMDI4LjAyNW0zLjYgMi42aDIuMTh2LTEwLjc3aC0yLjE4em0xMC43Ny0zLjg4OGMtLjA3OC0uMTQ0LTMuOC02LjktMy44LTYuOWgtMi4xMjd2MTAuNzY4aDIuMTc1di02LjQzMWMuMTYxLjI3NyAzLjc1NCA2LjUxOSAzLjc1NCA2LjUxOXMzLjU3Ny02LjIzOSAzLjczOS02LjUxOXY2LjQzMWgyLjE3MXYtMTAuNzczSDcxMy45bC0zLjc4NCA2LjltMTQuODc2LTEuNjMzYTIuNTM4IDIuNTM4IDAgMCAwIDEuMjY0LTIuMmMwLTEuODgxLTEuMjg0LTMuMDQ4LTMuMzQ3LTMuMDQ4aC00LjMzNXYxMC43N2g0LjUxNWEyLjk5MiAyLjk5MiAwIDAgMCAzLjMxOC0zLjEyMSAyLjUzMiAyLjUzMiAwIDAgMC0xLjQxNS0yLjRtLTQuMjQxLTMuM2gyYy44MzIgMCAxLjMzMS40NDQgMS4zMzEgMS4xODZzLS41IDEuMTg0LTEuMzMxIDEuMTg0aC0yem0yLjEyOSA2Ljg3MWgtMi4xMjl2LTIuNTM1aDIuMTI5YTEuMjcgMS4yNyAwIDEgMSAwIDIuNTM1IiBjbGFzcz0iY2xzLTEiIGRhdGEtbmFtZT0iUGF0aCAxNTQ2Ii8+CiAgICAgICAgPHBhdGggaWQ9IlBhdGhfMTU0NyIgZD0iTTczNC44NTkgMzE0LjgxMWgtNC4xODZ2LTEwLjc1NGg0LjA1MmMxLjg3NCAwIDMuMTcyIDEuMDcxIDMuMTcyIDIuODY4YTIuNDc2IDIuNDc2IDAgMCAxLTEuNTg3IDIuMzU5IDIuNiAyLjYgMCAwIDEgMS43NTEgMi41NTNjMCAxLjk0OS0xLjMgMi45NzQtMy4yIDIuOTc0bS0uMjI0LTkuNzI4aC0yLjgxMnYzLjczNGgyLjgxMmMxLjE5MiAwIDIuMTEzLS41OTIgMi4xMTMtMS44NzVzLS45MjEtMS44NTktMi4xMTMtMS44NTltLjEyMSA0Ljc1OGgtMi45MzN2My45NDVoMi45MzNhMS45OCAxLjk4IDAgMSAwIDAtMy45NDUiIGNsYXNzPSJjbHMtMSIgZGF0YS1uYW1lPSJQYXRoIDE1NDciLz4KICAgICAgICA8cGF0aCBpZD0iUGF0aF8xNTQ4IiBkPSJNNzQwLjI3NiAzMTQuODEyaC0xLjI3bDQuNjUxLTEwLjdoMS4wNjNsNC42NTIgMTAuN0g3NDguMUw3NDYuOTIzIDMxMmgtNS40NzF6bTEuNTg2LTMuODA3aDQuNjM4bC0yLjMxLTUuNjE5eiIgY2xhc3M9ImNscy0xIiBkYXRhLW5hbWU9IlBhdGggMTU0OCIvPgogICAgICAgIDxwYXRoIGlkPSJQYXRoXzE1NDkiIGQ9Ik03NTguNTg0IDMxMy4xODJoLjAyOXYtOS4wNjVoMS4wODd2MTAuN2gtMS4zNmwtNi4zNzctOS4xNTRoLS4wMzF2OS4xNTRoLTEuMDgzdi0xMC43aDEuMzU5eiIgY2xhc3M9ImNscy0xIiBkYXRhLW5hbWU9IlBhdGggMTU0OSIvPgogICAgICAgIDxwYXRoIGlkPSJQYXRoXzE1NTAiIGQ9Ik03NjMuNDU0IDMwOC43NTNoLjE1NWw1LjAzLTQuNjM4aDEuNTYxbC01LjQgNC44NDkgNS43IDUuODQ4aC0xLjZsLTUuMjU5LTUuNTE1aC0uMTg0djUuNTE1aC0xLjA4N3YtMTAuN2gxLjA4NHoiIGNsYXNzPSJjbHMtMSIgZGF0YS1uYW1lPSJQYXRoIDE1NTAiLz4KICAgICAgICA8cGF0aCBpZD0iUmVjdGFuZ2xlXzU5OSIgZD0iTTAgMGgxNi40MzN2MTYuNDM2SDB6IiBjbGFzcz0iY2xzLTAiIGRhdGEtbmFtZT0iUmVjdGFuZ2xlIDU5OSIgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNjY2Ljg4NCAzMDEuMjQ1KSIvPgogICAgICAgIDxwYXRoIGlkPSJQYXRoXzE1NTEiIGQ9Ik02NzcuNTM0IDMwNC4zNUg2NjguOGwzLjg2NSA1LjExMWg4LjczNXoiIGNsYXNzPSJjbHMtMiIgZGF0YS1uYW1lPSJQYXRoIDE1NTEiLz4KICAgICAgICA8cGF0aCBpZD0iUGF0aF8xNTUyIiBkPSJNNjgxLjQgMzA5LjQ2MWgtOC43MzhsLTMuODY1IDUuMTE2aDguNzM0eiIgY2xhc3M9ImNscy0zIiBkYXRhLW5hbWU9IlBhdGggMTU1MiIvPgogICAgPC9nPgo8L3N2Zz4K";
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
