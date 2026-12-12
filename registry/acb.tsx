// ACB logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMzIuMTYiIGhlaWdodD0iNTMuMTciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjEuNzUgMC40IDEzMi4xNiA1My4xNyI+PHBhdGggZmlsbD0iIzAwMzhhOCIgZD0iTTEzMy41ODYgMzQuMzAyYy0uNjkzLTMuNTEyLTIuODk2LTYuNDUtNi4wNDUtOC4wNDYtLjk0NC0uNTEtMi4wMTQtLjg5NC0yLjc3LTEuMjc3IDEuMTk2LS45NTggMi43MDgtMS43ODggMy43MTUtMy4wMDEgMi41MTgtMi45MzcgMy4zMzctNi4zMjIgMi41ODEtMTAuMTUzYTExLjA0IDExLjA0IDAgMCAwLTUuNzI5LTcuOTgyYy0zLjE0OC0xLjc4OC02LjYxMS0yLjM2My0xMC4xMzctMi40MjctNS43OTItLjA2NC0xMS42NDcgMC0xNy40NCAwLTEuNDQ3IDAtMS43NjIuMzItMS43NjIgMS43ODh2NDYuNDg4YzAgMS4zNC4zNzcgMS43ODggMS43IDEuNzg4IDIuNTE4IDAgNS4wMzYuMDYzIDcuNTU1IDAgNS4wMzctLjEyOCAxMC4wMS0uMTkyIDE1LjA0Ny0uNDQ3IDIuNzctLjEyOCA1LjQ3OC0xLjAyMiA3LjgwNy0yLjQ5IDIuMTQxLTEuMjc4IDMuODQxLTMuMjU3IDQuNzIyLTUuNjIgMS4xMzMtMi42ODIgMS4zODUtNS43NDcuNzU2LTguNjJtLTI2LjYzMy0yMy44MThjMy4yNzUuMzE5IDYuNDg1LS41MTEgOS42MzMuNTEgMi4zOTMuNzY3IDMuNjUyIDIuNjE5IDMuNDYzIDUuMy0uMTg5IDIuMTA4LTEuMTMzIDQuMjE1LTMuOTAzIDQuNTk4LTIuOTU5LjQ0Ny02LjA0NS40NDctOS4xOTMuNzAzem0xNS4zIDI2Ljc1NmMtLjI1MiAyLjU1NC0yLjIwNCA0LjU5Ny00LjcyMiA0Ljg1My0zLjQ2My40NDctNi45ODkuNDQ3LTEwLjU3OC43MDJWMjkuNzY4YzMuNzc4LjI1NiA3LjQ5My0uNTEgMTEuMTQ0LjcwMyAyLjY0NS44OTQgNC40NzEgMi42ODIgNC4xNTYgNi43NjlNNzMuOTYyLjQ1OGM1Ljk4LjE5MiAxMS40NTggMS45OCAxNi4wNTQgNi4wMDMuMzc4LjMxOS42OTMuNTc0IDEuMDcuODk0IDEuMDA4LjgzIDEuMTM0IDEuNTk2LjEyNyAyLjY4MmE2OCA2OCAwIDAgMS00LjcyMiA0Ljg1M2MtLjMxNS4zMTktLjY5My41MS0xLjEzNC41MXMtLjg4MS0uMTkxLTEuMTMzLS41MWExNS4xNiAxNS4xNiAwIDAgMC03LjMwMy0zLjU3NiAxMy43MyAxMy43MyAwIDAgMC0xMC4yNjMgMi40OWMtNC4yMTggMy4wNjUtNi40ODUgNy41MzUtNi42MSAxMy4wOS4wNjIgNy4wODkgNC4wOTIgMTIuOTYzIDEwLjMyNSAxNS4wNyA1LjI4OCAxLjc4OSA5Ljk0OC40NDggMTQuMTAzLTMuMjU2Ljg4MS0uNzY2IDEuNDQ4LS44MyAyLjIwMyAwIDEuNjM3IDEuNjYgMy4yMTEgMy4zMiA0Ljg0OCA0Ljk4LjgyLjg5NS44MiAxLjcyNS0uMDYzIDIuNTU1LTYuNjczIDYuNTE0LTE2LjE4IDguODEzLTI0LjkzMiA2LjEzYTI0LjkgMjQuOSAwIDAgMS05LjM4LTUuNDI3QTI1LjUgMjUuNSAwIDAgMSA0OC44NCAzMS42MmMtMS4xOTctNy44NTQuMzc3LTE1LjEzNCA1LjM1MS0yMS4zMjggMy43NzgtNC43OSA4LjY4OS04LjA0NiAxNC43MzMtOS4xMzJhMTguNSAxOC41IDAgMCAxIDUuMDM3LS43MDIiLz48cGF0aCBmaWxsPSIjMDBhZmZmIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik04NC40NzQgMjcuMDg3Yy0uMDYzIDMuMjU2LTEuODI2IDYuMjU3LTQuNjU5IDcuODU0YTguOTEgOC45MSAwIDAgMS05LjAwMy0uMTI4Yy0yLjc3LTEuNjYtNC40MDctNC43MjUtNC40MDctNy45ODIgMC0yLjQyNi45NDQtNC43MjUgMi42NDQtNi40NWE4LjUzIDguNTMgMCAwIDEgNi4zNi0yLjU1NGM0Ljk3MyAwIDkuMTI4IDMuNzA0IDkuMDY1IDkuMjYiIGNsaXAtcnVsZT0iZXZlbm9kZCIvPjxwYXRoIGZpbGw9IiMwMDM4YTgiIGQ9Ik0yNS44NTkgMTMuODA1Yy0yLjAxNSA2LjE5NC0zLjk2NyAxMi4xOTctNS45ODEgMTguMjYzSDMxLjY1em03LjI0LTkuODk4YzIuOTYgOC4zMDEgNS45ODIgMTYuNjAzIDkuMDAzIDI0LjkwNCAyLjY0NSA3LjI4IDUuMjg5IDE0LjQ5NiA3LjkzMyAyMS43MTEuNTY3IDEuNTk3LjMxNSAxLjkxNi0xLjM4NSAxLjkxNkgzOS45YTIuMTkgMi4xOSAwIDAgMS0yLjI2Ny0xLjY2Yy0xLjAwNy0zLjA2NS0yLjA3Ny02LjA2Ni0zLjAyMi05LjEzMmEuNjcuNjcgMCAwIDAtLjMxNS0uNTc1IDEuMiAxLjIgMCAwIDAtLjYzLS4xOWgtMTUuNzRjLS42MjkgMC0uODE4LjI1NC0xLjAwNi43NjUtMS4wMDggMy4wNjYtMi4wNzggNi4xMy0zLjAyMyA5LjI2LS4yNTIuOTU3LTEuMTMzIDEuNTk2LTIuMDc3IDEuNDY4SDMuMTNjLTEuMjU5IDAtMS41NzQtLjQ0Ny0xLjEzMy0xLjY2YTE5NDIgMTk0MiAwIDAgMCA2LjQ4NS0xNy4zN2MxLjc2My00LjY2IDMuNDYzLTkuMzIyIDUuMTYzLTEzLjk4NCAxLjg4OC01LjA0NCAzLjcxNC0xMC4xNTMgNS42MDMtMTUuMTk4LjU2Ny0xLjQwNCAxLjE5Ni0xLjc4NyAyLjcwNy0xLjc4N2g4Ljg3OGEyLjIwNCAyLjIwNCAwIDAgMSAyLjI2NiAxLjUzMiIvPjwvc3ZnPgo=";
const mask = color;

export type AcbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** ACB wordmark, brand colour #0038A8. The colour logo is made for light backgrounds. */
export function AcbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "ACB", style, ...props }: AcbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 2.486), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default AcbLogo;
