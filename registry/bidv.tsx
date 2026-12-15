// BIDV logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the bank, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const color = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDguNCIgaGVpZ2h0PSIzNC45NyIgdmlld0JveD0iLTAuNyAtMC4xNiAxMDguNCAzNC45NyI+PHBhdGggZmlsbD0iIzA3NTY1MiIgZD0iTTExLjI1IDMwLjQ3YzMuNzUgMCA1LjE1LTEuODQgNS4xNS00LjI1cy0xLjUyLTQuNDEtNS4xNS00LjQxSDQuNzN2OC42NnptLS4zNS0xMS44NWMzLjM2IDAgNC40OS0xLjg0IDQuNDktMy45OSAwLTIuMTQtMS4xNC0zLjcyLTQuNTMtMy43Mkg0LjczdjcuNzF6TTAgMzMuMDRWOC4zNWMwLS42LjQ5LTEuMDggMS4wOS0xLjA4aDExLjA2YzUuNTQgMCA4LjA4IDIuOTkgOC4wOCA2LjQ1IDAgMy4xNi0xLjYxIDUuNTEtNC42OCA2LjI1cS0uMDUuMDQgMCAuMDdhNi43NiA2Ljc2IDAgMCAxIDUuNTggNi43NWMwIDQuMDMtMi45NyA3LjMzLTguNDggNy4zM0gxLjA5QTEuMSAxLjEgMCAwIDEgMCAzMy4wNG0yMi44NyAwVjcuMjdoMy42NGMuNiAwIDEuMDkuNDggMS4wOSAxLjA4djI1Ljc2aC0zLjYzYy0uNiAwLTEuMS0uNDgtMS4xLTEuMDdtMTguMDYtMi41N2M1LjA3IDAgNy42MS0zLjMzIDcuNjEtOS44MiAwLTYuNTUtMi42NS05Ljc0LTcuNzMtOS43NGgtNS44MnYxOS41NnptLTEwLjY2IDMuNjRWOC4zNWMwLS42LjQ5LTEuMDggMS4wOS0xLjA4aDEwLjM5YzcuMjIgMCAxMS43MiA1LjA2IDExLjcyIDEzLjMxIDAgOC4yLTQuMyAxMy41My0xMS41MyAxMy41M3ptMzcuOSAwaC00LjE0Yy0xLjgxIDAtMi41Mi0uNTYtMy4xMS0yLjE3TDUyLjI3IDcuMjdoMy45NGExLjcgMS43IDAgMCAxIDEuNTUgMS4xbDYuNTggMTkuMjZxLjM2IDEuMTcuNjYgMi41LjI1LTEuMjcuNjctMi41bDYuMTgtMTcuOTljLjYtMS42MiAxLjc2LTIuMzcgMy4xNy0yLjM3aDQuNzJxLjEuMDIuMTQuMTFjLjEuMzYtLjE2LjU4LS40Ny43OS0uNDcuMzEtLjc5LjQ2LTEuMjEuNzctMS4xNS44NC0xLjgxIDIuMi0yLjMxIDMuNDRxLS4zMi43OS0uNiAxLjU5eiIvPjxwYXRoIGZpbGw9IiNmZmI3MWIiIGQ9Ik0xMDUuNjMgMTUuMDFjLS4zMS0uNTMtLjc2LS45NC0xLjIxLTEuMzVhMTIgMTIgMCAwIDAtNS4yLTIuNjNjLS4xNS0uMDMtLjIzLS4xNi0uMjItLjMuMi0xLjc4LS4wMi0zLjU5LS42Ny01LjI4cS0uMzQuMTQtLjg1LjQ1bC0uMDIuMDJjLjY1IDEuNzkuNzkgMy43Mi40MiA1LjU1YS4zLjMgMCAwIDAgLjI1LjM0YzIuNTYuMzYgNC45OCAxLjY1IDYuNjcgMy42MWExMi41IDEyLjUgMCAwIDEtNS4xIDIuNjFjLS4xMy4wNC0uMjMuMTYtLjIyLjI5LjEyIDIuMTktLjQgNC4zOS0xLjQ1IDYuMzMgNi40MSAyLjI1IDExLjI0LTQuMTQgNy42LTkuNjRNOTguMSAzLjkxYTExLjcgMTEuNyAwIDAgMC01LjQgNC42N2MtLjA4LjExLS4yMy4xNy0uMzYuMTFhMTIgMTIgMCAwIDAtNS4zLTEuMDFxLjAzLjM2LjE2Ljk0di4wMmMxLjk1LS4wNiAzLjg1LjQxIDUuNTEgMS4zMmEuMy4zIDAgMCAwIC40MS0uMTMgMTAuNyAxMC43IDAgMCAxIDUuNTQtNS4xMWwuMTQuMzJjLjY4IDEuNjcuOTUgMy40OC44MyA1LjI1cS0uMDIuMjMuMjEuMjlhMTIuNSAxMi41IDAgMCAxIDUuNjYgMy4zMWMuNS0uNjEuODgtMS4zOSAxLjA5LTIuMTEgMS45Ni01LjE0LTMuNDUtOS45OS04LjQ5LTcuODdtLTEuNTEgMTguOTIuMDItLjA0YTEwLjYgMTAuNiAwIDAgMS0zLjY3LTQuMjUuMy4zIDAgMCAwLS40MS0uMTMgMTEgMTEgMCAwIDEtNy41NS45MmMuNDYtMS44NSAxLjMxLTMuNiAyLjU2LTUuMDVhLjMuMyAwIDAgMCAuMDEtLjM2IDEyIDEyIDAgMCAxLTIuNjEtNS45N3YtLjAyYy0uNjUuMTYtMS4zMi40OC0xLjg2LjgzLTYuMTcgMy45OS0yLjYzIDEyLjE5IDQuNDMgMTEuODQgMS42MiAwIDMuMTktLjMzIDQuNjItLjkzYS4zLjMgMCAwIDEgLjM2LjExIDExLjUgMTEuNSAwIDAgMCAzLjY3IDMuODhxLjItLjMxLjQzLS44M202LjY5LTguMTYtLjAyLS4wMWExMC43IDEwLjcgMCAwIDEtNS4yNCAyLjExYy0uMTcuMDMtLjI4LjE4LS4yNS4zNC40NCAyLjQ4LS4wNCA1LjE4LTEuNDQgNy4zNGwtLjI5LS4xOWExMiAxMiAwIDAgMS0zLjgtMy43Ni4zLjMgMCAwIDAtLjM1LS4xMWMtMi4wNy43OC00LjM4Ljk4LTYuNTcuNmE2LjQgNi40IDAgMCAwIDExLjI0IDQuNjZjMS44Ni0xLjk4IDIuNTQtNS4xMiAyLjMxLTcuNzdhLjMuMyAwIDAgMSAuMjMtLjMgMTIgMTIgMCAwIDAgNC45LTIuMjUgNiA2IDAgMCAwLS43Mi0uNjZNOTYuNjcgMi42NmMtNC4zNS00LjY5LTExLjk2LS45OS0xMS4xNSA1LjE3YTExLjUgMTEuNSAwIDAgMCAyLjggNi4wOWMuMDkuMTEuMDkuMjYtLjAxLjM3YTExIDExIDAgMCAwLTIuNiA0LjY0cS4zNS4wOS45NC4xNWguMDRhMTAuNCAxMC40IDAgMCAxIDIuOTctNC43NWMuMTItLjExLjEzLS4zLjAxLS40MmExMC41IDEwLjUgMCAwIDEtMy4yNC02Ljc3YzEuOTItLjE2IDMuOTIuMTEgNS42OS44My4xMy4wNS4yNyAwIC4zNC0uMTFhMTIuNCAxMi40IDAgMCAxIDQuOTctNC4yOCA3IDcgMCAwIDAtLjc2LS45MiIvPjwvc3ZnPgo=";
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
