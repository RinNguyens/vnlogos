// MB Bank logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5Ni43MSIgaGVpZ2h0PSI0MC4wMyIgZmlsbD0ibm9uZSIgdmlld0JveD0iMCAwLjg3IDk2LjcxIDQwLjAzIj48ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfODc5N18xODYwNTcpIj48cGF0aCBmaWxsPSIjMTQxZWQyIiBkPSJNODQuOCAzMy42NGMtMy4xNSAwLTYuMS0uMDctOC40LS4ydi0yNWMuODEtLjA4IDMuMjktLjEzIDYuNzktLjIxIDIuMi0uMDYgNC4zLjAyIDUuOTQuMjkgMy43My41OSA1LjA4IDIuMzYgNS42NyAzLjM0LjU2Ljk0Ljk0IDEuOTguODQgMy4zNGE1LjMgNS4zIDAgMCAxLTIuMjUgNC4xOWwtLjI5LjIzLjMzLjE2YTUuNiA1LjYgMCAwIDEgMi4zNSAyLjM2cS45IDEuNjIuOSAzLjYyLjAxIDQuMDUtMi45NSA2LjFjLTEuNzUgMS4yMi00LjE4IDEuNzgtOC45MyAxLjc4bS0yLjUtNS4xNmMxLjI2LjA4IDIuNjIuMTQgMy45OC4wOSAxLjA2LS4wNCAyLjQ3LS4xMyAzLjQ3LTEuMTQuOS0uOSAxLjA1LTIuMjcuMzktMy40LS42Mi0xLjA0LTEuODUtMS41NS00Ljg0LTEuNTEtMS41IDAtMi45Ni4xNi0zLjAxLjE2em0yLjgtMTUuNTNjLS41NCAwLTEuOTctLjAyLTIuODEuMTR2NC45bC4yMS4wM3MxLjE4LjEgMi41Mi4xYzIuMTggMCAzLjQ0LS4xNyA0LjItLjg0Ljc4LS42OC45Ny0xLjc5LjUtMi43NC0uNzYtMS41MS0zLjExLTEuNTgtNC42Mi0xLjU4TTcwLjcgOC40MmgtNS44MmMtLjUzIDEuMDctNC4xNSA4LjU0LTUuODEgMTIuOGwtLjEyLjNoLS4ybC0uMS0uM2EyMjYgMjI2IDAgMCAwLTUuODEtMTIuOEg0N2MtMS4yNyA5LjAzLTEuODkgMjMtMS45NyAyNWg1LjhjLjA1LTEuNjcuNC0xMi4yLjY0LTE0LjU4bC4wNi0uNmguMTRsLjIzLjUzYzEuOTMgNC40IDQuNDIgMTAuNDUgNC44MyAxMS40NWg0LjJjLjQyLTEgMi45LTcuMDUgNC44NC0xMS40NWwuMjMtLjUzaC4xNGwuMDYuNmMuMjQgMi4zNi41OSAxMi45LjY1IDE0LjU4aDUuNzljLS4wOS0yLS43MS0xNS45Ny0xLjk2LTI1Ii8+PHBhdGggZmlsbD0iI2VkMjY0NSIgZD0ibTguNDkgMTMuMDcgNy4yIDMuMTJxLjY0LjMxIDEuMzguMmEyLjM3IDIuMzcgMCAwIDAgMS45Ny0yLjcgMi40IDIuNCAwIDAgMC0xLjgxLTEuOTRsLTcuNy0xLjdhMiAyIDAgMCAwLS42NS0uMDQgMS42IDEuNiAwIDAgMC0xLjM0IDEuODVjLjA5LjU2LjQ3IDEgLjk1IDEuMjJtOC43OS01LjEyYy0uMjcuNDUtLjM3IDEtLjIgMS41M2ExLjggMS44IDAgMCAwIDMuMDQuNjRsNC41LTUuMmMuNTUtLjY1LjgyLTEuNTEuNTQtMi4zN2EyLjQgMi40IDAgMCAwLTMtMS41MiAyLjMgMi4zIDAgMCAwLTEuMjkgMS4wMXptMTIuOTMgOC42YTEuOCAxLjggMCAwIDAtMS41Mi4yOCAxLjggMS44IDAgMCAwLS40IDIuNXEuMy40LjczLjU4bDYuMzYgMi42NWMuNzguMzMgMS42OS4zMSAyLjQyLS4yMmEyLjM3IDIuMzcgMCAwIDAgLjUyLTMuMzEgMi4zIDIuMyAwIDAgMC0xLjM2LS45MXpNMjYgMzEuNDdhMS44IDEuOCAwIDAgMC0uNzQtMS4zNSAxLjggMS44IDAgMCAwLTIuNS40cS0uMjkuNC0uMzQuODZsLS41NyA2Ljg1Yy0uMDcuODUuMjMgMS43Ljk2IDIuMjRhMi40IDIuNCAwIDAgMCAzLjMyLS41MyAyLjMgMi4zIDAgMCAwIC40NC0xLjU3em0tMTUuNTIuNjVjLjQ4LS4yLjg5LS41OSAxLjA3LTEuMTJhMS44IDEuOCAwIDAgMC0xLjE1LTIuMjYgMiAyIDAgMCAwLS45My0uMDVsLTYuNzEgMS41OGMtLjgzLjE5LTEuNTUuNzQtMS44MyAxLjU5YTIuMzcgMi4zNyAwIDAgMCAxLjUyIDIuOTkgMi4zIDIuMyAwIDAgMCAxLjY0LS4wN3pNNS4xIDE3LjU4YTEuOCAxLjggMCAwIDAgMi45NS0yLjAyYzAtLjAyLTMuNTctNS44Ny0zLjU4LTUuODlhMi41IDIuNSAwIDAgMC0yLjEtMS4yNEEyLjQgMi40IDAgMCAwIDAgMTAuOHEwIC45LjU3IDEuNTR6bTE3LjUzLTcuOC0uNzYgNy44cS0uMDcuNy4yNCAxLjM3QTIuNCAyLjQgMCAwIDAgMjUuMyAyMGEyLjQgMi40IDAgMCAwIDEuMjgtMi4zMmwtLjc1LTcuODNhMS42MiAxLjYyIDAgMCAwLTIuMzQtMS4zNGMtLjUxLjI2LS44MS43NS0uODcgMS4yOG03LjUgMTIuNC03LjY2IDEuN2MtLjQ1LjEtLjkuMy0xLjI0LjY1YTIuMzcgMi4zNyAwIDAgMCAwIDMuMzZjLjcuNyAxLjc1Ljg3IDIuNi41bDcuMjQtMy4xNGExLjYgMS42IDAgMCAwIC41NC0yLjY0IDEuNyAxLjcgMCAwIDAtMS40OS0uNDNtLTkuNDkgMTAuOTUtMy45OC02Ljc1cS0uMzQtLjYyLTEtLjk3YTIuNCAyLjQgMCAwIDAtMy4yIDEuMDQgMi40IDIuNCAwIDAgMCAuMzMgMi42M2w1LjIyIDUuOXEuMi4yNC41LjRhMS42IDEuNiAwIDAgMCAyLjE4LS43IDEuNiAxLjYgMCAwIDAtLjA1LTEuNTRNNy4yNSAyNy41bDUuMi01Ljg3YTIuNSAyLjUgMCAwIDAgLjYyLTEuMjUgMi40IDIuNCAwIDAgMC0xLjk3LTIuNzIgMi40IDIuNCAwIDAgMC0yLjQgMS4xM2MtLjAxLjAxLTQgNi43Ni00LjAyIDYuNzdhMiAyIDAgMCAwLS4yMy42IDEuNiAxLjYgMCAwIDAgMS4zNCAxLjg1Yy41Ny4xIDEuMS0uMTMgMS40Ni0uNTIiLz48L2c+PGRlZnM+PGNsaXBQYXRoIGlkPSJjbGlwMF84Nzk3XzE4NjA1NyI+PHBhdGggZmlsbD0iI2ZmZiIgZD0iTTAgLjkyaDk2LjY3djQwSDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PC9zdmc+Cg==";
const mask = color;

export type MbbLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "height" | "color"> & {
  /** Height in px; width follows the logo. */
  height?: number;
  /** "mono" draws the logo in one colour: `tint`, or the text colour. */
  variant?: "color" | "mono";
  tint?: string;
};

/** MB Bank wordmark, brand colour #141ED2. The colour logo is made for light backgrounds. */
export function MbbLogo({ height = 24, variant = "color", tint = "currentColor", alt = "MB Bank", style, ...props }: MbbLogoProps) {
  if (variant === "mono") {
    const m = `url("${mask}") center / contain no-repeat`;
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", height, width: Math.round(height * 2.416), backgroundColor: tint, WebkitMask: m, mask: m, ...style }}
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

export default MbbLogo;
