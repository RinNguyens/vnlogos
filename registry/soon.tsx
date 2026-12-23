// SOON logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM3LjI1IDM2LjYyIDE3Ni43NSAxNzYuNzUiPjxwYXRoIGZpbGw9IiNjNDBkM2IiIGQ9Ik0xMTkuNjIgMzcuMTdBODcgODcgMCAwIDAgNDguNzggODAuMWMtMTQuMjggMjQuMjUtMTUuNDMgNTQuOTctMyA4MS4xIDQuOCAxMC4xMiA3LjE3IDEyLjU3IDEyLjE3IDEyLjU1IDMuNy0uMDMgNS4yMy0xIDExLjQ3LTcuMzIgNS4wOC01LjE2IDUuODEtNi4zMSA2LTkuNzMuMi0yLjkzLS4xNC00LjItMi4zOS04LjgtNC40OC05LjE1LTYuMjMtMTUuOTctNi40NS0yNS4yOC0uNDYtMTYuOTcgNi4wOS0zMS42NyAxOS00Mi43N2E1My42IDUzLjYgMCAwIDEgMzQuNy0xMy4yOGMxMC45Ny0uMjcgMTkuMTcgMS42IDI5LjUgNi42OCA0LjcgMi4zIDguMTIgMi41NyAxMS42NS44NyAyLjA3LTEgMTEuMTktMTAuMSAxMi4xNy0xMi4xMiAxLjQtMi45NSAxLjM4LTUuOTUtLjA1LTguNi0uOS0xLjY1LTIuMi0yLjczLTUuODUtNC43OGE5MS41IDkxLjUgMCAwIDAtNDguMDgtMTEuNDVtNzEuNTggMzkuMWMtMi40LjU1LTMuNyAxLjU1LTguODcgNi43OC01LjUzIDUuNTUtNi4wOCA2LjM1LTYuNTUgOS40NS0uMjUgMS41Mi0uMSAzLjQ3LjM3IDUuMDcuMDguMzEuOSAyLjEzIDEuODUgNC4wNSA0Ljc1IDkuOCA2LjM4IDE2LjYzIDYuMzUgMjcgMCA2LjY1LS4yIDguNjMtMS40NyAxMy42M2E1NS4yIDU1LjIgMCAwIDEtNDcuMSA0MS4yN2MtMy43NS40My0xMi42LjE2LTE2LjA1LS41YTYxIDYxIDAgMCAxLTE3LjIzLTUuNzJjLTQuMy0yLjA4LTUuNy0yLjU1LTcuOC0yLjU1LTQuMDIgMC01LjI3Ljc1LTExLjUyIDYuOS01LjUgNS40LTYuMTUgNi4zMi02LjcgOS4yM2E4LjggOC44IDAgMCAwIDIuNTUgNy43MmMxLjgyIDEuNjggOC4wNyA1LjAyIDEzLjYyIDcuMzcgMzAuNjUgMTIuODUgNjUuMiA3Ljc1IDkwLjQzLTEzLjM1IDI0LjI3LTIwLjMyIDM1LjM1LTUxLjg3IDI5LjE3LTgzLjEyLTEuOTUtOS44LTYuMDUtMjAuNDMtMTEtMjguNDMtMi41LTQuMDUtNi4wNS01Ljc1LTEwLjA1LTQuOCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjM3LjI1IDM2LjYyIDE3Ni43NSAxNzYuNzUiPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTExOS42MiAzNy4xN0E4NyA4NyAwIDAgMCA0OC43OCA4MC4xYy0xNC4yOCAyNC4yNS0xNS40MyA1NC45Ny0zIDgxLjEgNC44IDEwLjEyIDcuMTcgMTIuNTcgMTIuMTcgMTIuNTUgMy43LS4wMyA1LjIzLTEgMTEuNDctNy4zMiA1LjA4LTUuMTYgNS44MS02LjMxIDYtOS43My4yLTIuOTMtLjE0LTQuMi0yLjM5LTguOC00LjQ4LTkuMTUtNi4yMy0xNS45Ny02LjQ1LTI1LjI4LS40Ni0xNi45NyA2LjA5LTMxLjY3IDE5LTQyLjc3YTUzLjYgNTMuNiAwIDAgMSAzNC43LTEzLjI4YzEwLjk3LS4yNyAxOS4xNyAxLjYgMjkuNSA2LjY4IDQuNyAyLjMgOC4xMiAyLjU3IDExLjY1Ljg3IDIuMDctMSAxMS4xOS0xMC4xIDEyLjE3LTEyLjEyIDEuNC0yLjk1IDEuMzgtNS45NS0uMDUtOC42LS45LTEuNjUtMi4yLTIuNzMtNS44NS00Ljc4YTkxLjUgOTEuNSAwIDAgMC00OC4wOC0xMS40NW03MS41OCAzOS4xYy0yLjQuNTUtMy43IDEuNTUtOC44NyA2Ljc4LTUuNTMgNS41NS02LjA4IDYuMzUtNi41NSA5LjQ1LS4yNSAxLjUyLS4xIDMuNDcuMzcgNS4wNy4wOC4zMS45IDIuMTMgMS44NSA0LjA1IDQuNzUgOS44IDYuMzggMTYuNjMgNi4zNSAyNyAwIDYuNjUtLjIgOC42My0xLjQ3IDEzLjYzYTU1LjIgNTUuMiAwIDAgMS00Ny4xIDQxLjI3Yy0zLjc1LjQzLTEyLjYuMTYtMTYuMDUtLjVhNjEgNjEgMCAwIDEtMTcuMjMtNS43MmMtNC4zLTIuMDgtNS43LTIuNTUtNy44LTIuNTUtNC4wMiAwLTUuMjcuNzUtMTEuNTIgNi45LTUuNSA1LjQtNi4xNSA2LjMyLTYuNyA5LjIzYTguOCA4LjggMCAwIDAgMi41NSA3LjcyYzEuODIgMS42OCA4LjA3IDUuMDIgMTMuNjIgNy4zNyAzMC42NSAxMi44NSA2NS4yIDcuNzUgOTAuNDMtMTMuMzUgMjQuMjctMjAuMzIgMzUuMzUtNTEuODcgMjkuMTctODMuMTItMS45NS05LjgtNi4wNS0yMC40My0xMS0yOC40My0yLjUtNC4wNS02LjA1LTUuNzUtMTAuMDUtNC44Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type SoonLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** SOON, brand colour #C40D3B. */
export function SoonLogo({ size = 48, variant = "icon", color = "currentColor", alt = "SOON", style, ...props }: SoonLogoProps) {
  if (variant === "mono") {
    return (
      <span
        role="img"
        aria-label={alt}
        style={{ display: "inline-block", width: size, height: size, flex: "none", backgroundColor: color, WebkitMask: mono, mask: mono, ...style }}
        {...(props as object)}
      />
    );
  }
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

export default SoonLogo;
