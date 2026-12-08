// BIDV logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDguNCIgaGVpZ2h0PSIzNC45NyIgdmlld0JveD0iLS43IC0uMTYgMTA4LjQgMzQuOTciPjxwYXRoIGZpbGw9IiMwNzU2NTIiIGQ9Ik0xMS4yNSAzMC40N2MzLjc1IDAgNS4xNS0xLjg0IDUuMTUtNC4yNWMwLTIuNDItMS41Mi00LjQxLTUuMTUtNC40MWgtNi41MnY4LjY2aDYuNTJ6bS0uMzUtMTEuODVjMy4zNiAwIDQuNDktMS44NCA0LjQ5LTMuOTljMC0yLjE0LTEuMTQtMy43Mi00LjUzLTMuNzJoLTYuMTN2Ny43MWg2LjE3em0tMTAuOSAxNC40MnYtMjQuNjljMC0uNi40OS0xLjA4IDEuMDktMS4wOGgxMS4wNmM1LjU0IDAgOC4wOCAyLjk5IDguMDggNi40NWMwIDMuMTYtMS42MSA1LjUxLTQuNjggNi4yNWMtLjA0LjAxLS4wMy4wNiAwIC4wN2MzLjI5LjY3IDUuNTggMy4zMiA1LjU4IDYuNzVjMCA0LjAzLTIuOTcgNy4zMy04LjQ4IDcuMzNoLTExLjU2Yy0uNi0uMDEtMS4wOS0uNDktMS4wOS0xLjA4ek0yMi44NyAzMy4wNHYtMjUuNzdoMy42NGMuNiAwIDEuMDkuNDggMS4wOSAxLjA4djI1Ljc2aC0zLjYzYy0uNiAwLTEuMS0uNDgtMS4xLTEuMDd6TTQwLjkzIDMwLjQ3YzUuMDcgMCA3LjYxLTMuMzMgNy42MS05LjgyYzAtNi41NS0yLjY1LTkuNzQtNy43My05Ljc0aC01LjgydjE5LjU2aDUuOTR6bS0xMC42NiAzLjY0di0yNS43NmMwLS42LjQ5LTEuMDggMS4wOS0xLjA4aDEwLjM5YzcuMjIgMCAxMS43MiA1LjA2IDExLjcyIDEzLjMxYzAgOC4yLTQuMyAxMy41My0xMS41MyAxMy41M2gtMTEuNjd6TTY4LjE3IDM0LjExaC00LjE0Yy0xLjgxIDAtMi41Mi0uNTYtMy4xMS0yLjE3bC04LjY1LTI0LjY3aDMuOTRjLjY4LjAyIDEuMzEuNDQgMS41NSAxLjFsNi41OCAxOS4yNmMuMjMuNzcuNDcgMS42Mi42NiAyLjVjLjE2LS44NC4zOS0xLjY5LjY3LTIuNWw2LjE4LTE3Ljk5Yy42LTEuNjIgMS43Ni0yLjM3IDMuMTctMi4zN2g0LjcyYy4wNi4wMS4xMi4wNS4xNC4xMWMuMS4zNi0uMTYuNTgtLjQ3Ljc5Yy0uNDcuMzEtLjc5LjQ2LTEuMjEuNzdjLTEuMTUuODQtMS44MSAyLjItMi4zMSAzLjQ0Yy0uMjIuNTItLjQgMS4wNi0uNiAxLjU5bC03LjEyIDIwLjE0eiIvPjxwYXRoIGZpbGw9IiNGRkI3MUIiIGQ9Ik0xMDUuNjMgMTUuMDFjLS4zMS0uNTMtLjc2LS45NC0xLjIxLTEuMzVjLTEuNDctMS4yOS0zLjMyLTIuMjItNS4yLTIuNjNjLS4xNS0uMDMtLjIzLS4xNi0uMjItLjNjLjItMS43OC0uMDItMy41OS0uNjctNS4yOGMtLjIyLjEtLjUxLjI0LS44NS40NWwtLjAyLjAyYy42NSAxLjc5Ljc5IDMuNzIuNDIgNS41NWMtLjAzLjE2LjA5LjMyLjI1LjM0YzIuNTYuMzYgNC45OCAxLjY1IDYuNjcgMy42MWMtMS40NyAxLjI0LTMuMjMgMi4xNi01LjEgMi42MWMtLjEzLjA0LS4yMy4xNi0uMjIuMjljLjEyIDIuMTktLjQgNC4zOS0xLjQ1IDYuMzNjNi40MSAyLjI1IDExLjI0LTQuMTQgNy42LTkuNjR6TTk4LjEgMy45MWMtMi4yMy45NC00LjE5IDIuNjQtNS40IDQuNjdjLS4wOC4xMS0uMjMuMTctLjM2LjExYy0xLjYyLS43My0zLjQ3LTEuMDktNS4zLTEuMDFjLjAyLjI0LjA3LjU1LjE2Ljk0di4wMmMxLjk1LS4wNiAzLjg1LjQxIDUuNTEgMS4zMmMuMTUuMDguMzMuMDIuNDEtLjEzYzEuMTItMi4yOCAzLjEzLTQuMTMgNS41NC01LjExbC4xNC4zMmMuNjggMS42Ny45NSAzLjQ4LjgzIDUuMjVjLS4wMi4xNC4wNy4yNi4yMS4yOWMxLjcuNDYgMy4yOSAxLjI3IDQuNjYgMi4zOWgwYy4zNS4yOS42OS41OSAxIC45MmMuNS0uNjEuODgtMS4zOSAxLjA5LTIuMTFjMS45Ni01LjE0LTMuNDUtOS45OS04LjQ5LTcuODd6TTk2LjU5IDIyLjgzbC4wMi0uMDRjLS4wOC0uMDUtLjE3LS4xMS0uMjUtLjE3Yy0xLjUtMS4wOC0yLjY2LTIuNDctMy40Mi00LjA4Yy0uMDctLjE1LS4yNi0uMjEtLjQxLS4xM2MtMi4yNyAxLjE4LTUuMDEgMS41NS03LjU1LjkyYy40Ni0xLjg1IDEuMzEtMy42IDIuNTYtNS4wNWMuMDktLjExLjA5LS4yNi4wMS0uMzZjLTEuNC0xLjcxLTIuMzEtMy43OC0yLjYxLTUuOTd2LS4wMmMtLjY1LjE2LTEuMzIuNDgtMS44Ni44M2MwIDAgMCAwIDAgMGMtNi4xNyAzLjk5LTIuNjMgMTIuMTkgNC40MyAxMS44NGMxLjYyIDAgMy4xOS0uMzMgNC42Mi0uOTNjLjEzLS4wNi4yOS0uMDEuMzYuMTFjLjg3IDEuNTIgMi4xNCAyLjg4IDMuNjcgMy44OGMuMTMtLjIxLjI4LS40OC40My0uODN6TTEwMy4yOCAxNC42N2wtLjAyLS4wMWMtMS41NCAxLjE3LTMuMzUgMS44OS01LjI0IDIuMTFjLS4xNy4wMy0uMjguMTgtLjI1LjM0Yy40NCAyLjQ4LS4wNCA1LjE4LTEuNDQgNy4zNGwtLjI5LS4xOWMtMS41Ni0uOTctMi44NC0yLjI1LTMuOC0zLjc2Yy0uMDgtLjEyLS4yMi0uMTYtLjM1LS4xMWMtMi4wNy43OC00LjM4Ljk4LTYuNTcuNmMtLjMzIDYuMTYgNi45NSA5LjM2IDExLjI0IDQuNjZjMS44Ni0xLjk4IDIuNTQtNS4xMiAyLjMxLTcuNzdjLS4wMS0uMTMuMDktLjI3LjIzLS4zYzEuNzQtLjM1IDMuNDYtMS4xMyA0LjktMi4yNWMtLjE3LS4xOC0uNC0uNDEtLjcyLS42NnpNOTYuNjcgMi42NmgwYy00LjM1LTQuNjktMTEuOTYtLjk5LTExLjE1IDUuMTdoMGMuMjkgMi4yMyAxLjMxIDQuNDMgMi44IDYuMDljLjA5LjExLjA5LjI2LS4wMS4zN2MtMS4yIDEuMjktMi4xMiAyLjktMi42IDQuNjRjLjIzLjA2LjU1LjExLjk0LjE1aC4wNGMuNTQtMS44NCAxLjU4LTMuNDggMi45Ny00Ljc1Yy4xMi0uMTEuMTMtLjMuMDEtLjQyYy0uMTctLjE1LS4zMi0uMzEtLjQ3LS40OGMtMS41OC0xLjY4LTIuNTktMy45Ny0yLjc3LTYuMjljMS45Mi0uMTYgMy45Mi4xMSA1LjY5LjgzYy4xMy4wNS4yNyAwIC4zNC0uMTFjMS4yMi0xLjgzIDIuOTQtMy4zMSA0Ljk3LTQuMjhjLS4yMi0uMzItLjQ4LS42My0uNzYtLjkyeiIvPjwvc3ZnPgo=";
const mask = color;

export type BidvLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** BIDV wordmark, brand colour #075652. The colour logo is made for light backgrounds. */
export function BidvLogo({ height = 24, variant = "color", tint = "currentColor", alt = "BIDV", style, ...props }: BidvLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 3.1), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default BidvLogo;
