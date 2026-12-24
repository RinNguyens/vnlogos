// Hailuo AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjEuODcgMS44NyAyOC4yNSAyOC4yNSI+PHRpdGxlPkhhaWx1byBBSTwvdGl0bGU+PHBhdGggZmlsbD0idXJsKCNoYWlsdW8tYWktYSkiIGQ9Ik0yOS41NzIgMTZjMC03LjczNC02LjQ5My0xMy45NzgtMTQuMzEyLTEzLjU2LTYuODguMzY3LTEyLjQ0NSA1LjkzNy0xMi44MTIgMTIuODJDMi4wMzQgMjMuMDggOC4yNzQgMjkuNTc5IDE2IDI5LjU3OWg4LjkxOGE0LjY1IDQuNjUgMCAwIDAgNC42NDgtNC42NXYtOC40NzdxLjAwNS0uMjI0LjAwNi0uNDUzTTkuMDIgMjMuNTQyYy0yLjE2LTEuODQ2LTMuNDkzLTQuNzk5LTMuNDMxLTcuODA2YTggOCAwIDAgMSAuMDM1LS42MzN2LS4wMTRjLjMxNC0zLjU5MiAyLjYzMi02Ljk0MiA1Ljg4LTguNDk3IDMuMjUyLTEuNTU2IDcuMzEyLTEuMjU5IDEwLjMwNC43NSAyLjk4OSAyLjAxMiA0Ljc5OSA1LjY2MiA0LjU4OCA5LjI2MS0uMDQ1Ljc4OC0uMTgzIDEuNTctLjM3MyAyLjMzNC0uMDkuMzYzLS4yMDQuNzQzLS41MjIuOTcxYS42My42MyAwIDAgMS0uNjA4LjA4N2MtLjMzNS0uMTQ2LS4zNzYtLjUzNi0uNC0uODcyLS4xNy0yLjQxNi0uODEzLTQuOTA1LTIuNDQ3LTYuNjkyYTcuNSA3LjUgMCAwIDAtNC44MDMtMi4zNzkgNy43NSA3Ljc1IDAgMCAwLTUuMTc1IDEuNDE3Yy0xLjI0NC44OTItMi4yMTkgMi4xNjgtMi42OTIgMy42MnMtLjQyNSAzLjA4NC4xOTcgNC40ODRhNS45NCA1Ljk0IDAgMCAwIDIuMTQ5IDIuNTM0YzEuNjU5IDEuMDg5IDMuOTI5IDEuMjQ0IDUuNjUzLjI2IDEuNzI0LS45ODYgMi43NTMtMy4xMjMgMi4zMTUtNS4wNTgtLjQ2LTIuMDMtMi41ODgtMy41ODktNC42NTUtMy4yMDVhLjM5Ni4zOTYgMCAwIDEtLjQ1Ni0uMjczYy0uMDcyLS4yOC4yMzktLjQyNi40OTQtLjQ3IDIuMDA1LS4zNiA0LjE1LjY1NiA1LjI0OSAyLjM3MXMxLjE1NCA0LjAxLjI1NiA1LjgzOWMtLjg5OSAxLjgyOS0yLjY3OCAzLjE2My00LjY1OCAzLjY0Ny0yLjY2NC42NS01LjA4LS4xMTctNi45MDMtMS42NzZ6Ii8+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJoYWlsdW8tYWktYSIgeDE9IjMuMDM2IiB4Mj0iMzMuNTMzIiB5MT0iMy40MTkiIHkyPSIzMi45ODEiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4xMSIgc3RvcC1jb2xvcj0iI2ZmZDQwMCIvPjxzdG9wIG9mZnNldD0iLjIyIiBzdG9wLWNvbG9yPSIjZmY4OTFmIi8+PHN0b3Agb2Zmc2V0PSIuNDIiIHN0b3AtY29sb3I9IiNlNDY1OWEiLz48c3RvcCBvZmZzZXQ9Ii41NiIgc3RvcC1jb2xvcj0iI2RiMmVkNyIvPjxzdG9wIG9mZnNldD0iLjc1IiBzdG9wLWNvbG9yPSIjNzI2NGY0Ii8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PC9zdmc+Cg==";

export type HailuoAiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Hailuo AI, brand colour #7264F4. */
export function HailuoAiLogo({ size = 48, alt = "Hailuo AI", style, ...props }: HailuoAiLogoProps) {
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

export default HailuoAiLogo;
