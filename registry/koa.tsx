// Koa logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMzMzMzM2QiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgNS41OXYxMi43NWgxLjE5di00LjFsLjQ2LS41MiAzLjE1IDQuNjJoMS4xOWwtMy42Ni01LjM3TDUuMSA5Ljg0aC0uMTdMMS4yIDE0LjA2VjUuNTl6bTExLjA0IDQuMThxLTEuNzkgMC0yLjk2IDEuMTctMS4xNiAxLjE4LTEuMTYgMy4zdDEuMTMgMy4xNSAyLjkgMS4wMiAyLjk2LTEuMTdxMS4xOC0xLjE4IDEuMTgtMy4zdC0xLjEyLTMuMTUtMi45My0xLjAybTguOSAwYTcgNyAwIDAgMC0zLjA4LjdsLjA2LjEycS40LS4yMiAxLjIzLS40NC44NS0uMjQgMS40OC0uMjR0MS4wMi4xN3EuMzkuMTUuNTQuMzd0LjI0LjQ2cS4xLjIyLjA3LjM4djIuOTdsLS44My0uMDNxLS40NiAwLTEgLjA1LTIuMi4xMy0yLjg1Ljc1LS4zMi4zLS4zOS41Ni0uMDcuMjUtLjA3LjQ3IDAgLjIuMDQuNDEuMjkgMS45NCAyLjQzIDEuOTQgMS44NCAwIDIuNjctMS41MXYuMzZxMCAuMjcuNC42NC40Mi40NCAxLjU3LjQ0SDI0di0uMTNoLS41M2wtLjE4LS4wNHEtLjItLjAxLS40MS0uMjctLjE5LS4yNy0uMTktLjc2di01LjdxMC0uNTQtLjQ0LTEuMDRjLS41LS41Ni0xLjU3LS42Mi0yLjMyLS42M20tOC44Ny4xNHExLjMgMCAyLjA4Ljk4Ljc4IDEgLjc4IDMuMDV0LS44NSAzLjJxLS44NSAxLjE0LTIuMTQgMS4xNHQtMi4wOC0uOTktLjc4LTMuMDNxMC0yLjA2Ljg1LTMuMnQyLjE0LTEuMTVtOS41IDQuNDVxLjQ3IDAgLjkzLjA0djIuMDZxLS4wNS41OC0uNzggMS4yYTIuNCAyLjQgMCAwIDEtMS42Mi42MnEtMS4zNiAwLTEuNTEtMS44bC0uMDItLjMxcTAtLjc1LjM5LTEuMTh0MS42OC0uNThsLjkyLS4wNSIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmZmZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTAgNS41ODd2MTIuNzU3aDEuMTl2LTQuMDk5bC40Ni0uNTI3IDMuMTQ3IDQuNjI2aDEuMTlMMi4zMyAxMi45N2wyLjc3My0zLjEzaC0uMTdMMS4xOSAxNC4wNTh2LTguNDd6bTExLjAzOSA0LjE4NXEtMS43ODUgMC0yLjk2IDEuMTczLTEuMTU1IDEuMTc1LTEuMTU2IDMuMyAwIDIuMTI3IDEuMTIyIDMuMTQ3dDIuOTA5IDEuMDJxMS44MDMgMCAyLjk2LTEuMTczIDEuMTczLTEuMTc0IDEuMTczLTMuM3QtMS4xMjItMy4xNDctMi45MjYtMS4wMm04Ljg5NiAwYTcuMyA3LjMgMCAwIDAtMy4wNzkuNjk3bC4wNjguMTJxLjM5Mi0uMjIyIDEuMjI1LS40NDMuODUtLjIzOCAxLjQ4LS4yMzh0MS4wMi4xN3EuMzkuMTUzLjU0NS4zNzQuMTUyLjIyMS4yMzguNDYuMTAyLjIyLjA2OC4zNzRjLjAwNy45NyAwIDEuOTg4IDAgMi45NzZhOSA5IDAgMCAwLS44MzQtLjAzNHEtLjQ1OSAwLTEuMDAzLjA1MS0yLjE5NS4xMzYtMi44NDEuNzQ5LS4zMjMuMzA2LS4zOTEuNTYxLS4wNjkuMjU1LS4wNjguNDc2IDAgLjIwNC4wMzQuNDA5LjI4OSAxLjkzOSAyLjQzMiAxLjkzOSAxLjgzOCAwIDIuNjctMS41MTR2LjM1N3EwIC4yNzIuMzkyLjY0Ni40MjQuNDQzIDEuNTgyLjQ0M0gyNHYtLjEzNmgtLjUyN2wtLjE4Ny0uMDM0cS0uMjA0LS4wMTgtLjQwOS0uMjczLS4xODYtLjI3MS0uMTg3LS43NjV2LTUuNjk4cTAtLjU0NC0uNDQyLTEuMDM4Yy0uNDk4LS41NTctMS41NjQtLjYyNC0yLjMxMy0uNjN6bS04Ljg2Mi4xMzZxMS4yOTIgMCAyLjA3NS45ODYuNzgzLjk4Ny43ODMgMy4wNDUgMCAyLjA0LS44NSAzLjE5OC0uODUyIDEuMTQtMi4xNDQgMS4xNHQtMi4wNzUtLjk4Ny0uNzgzLTMuMDI4cTAtMi4wNTguODUtMy4xOTguODUxLTEuMTU1IDIuMTQ0LTEuMTU2bTkuNDkxIDQuNDU2cS40NzcgMCAuOTM2LjAzNHYyLjA1OHEtLjA1MS41OC0uNzgzIDEuMjA4YTIuNDIgMi40MiAwIDAgMS0xLjYxNi42MTNxLTEuMzYgMC0xLjUxMy0xLjgwM2EzIDMgMCAwIDEtLjAyLS4zMDdxMC0uNzQ4LjM5Mi0xLjE3My4zOS0uNDI2IDEuNjg0LS41NzljLjMxNC0uMDM4LjY0LS4wMzkuOTItLjA1eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMCA1LjU5djEyLjc1aDEuMTl2LTQuMWwuNDYtLjUyIDMuMTUgNC42MmgxLjE5bC0zLjY2LTUuMzdMNS4xIDkuODRoLS4xN0wxLjIgMTQuMDZWNS41OXptMTEuMDQgNC4xOHEtMS43OSAwLTIuOTYgMS4xNy0xLjE2IDEuMTgtMS4xNiAzLjN0MS4xMyAzLjE1IDIuOSAxLjAyIDIuOTYtMS4xN3ExLjE4LTEuMTggMS4xOC0zLjN0LTEuMTItMy4xNS0yLjkzLTEuMDJtOC45IDBhNyA3IDAgMCAwLTMuMDguN2wuMDYuMTJxLjQtLjIyIDEuMjMtLjQ0Ljg1LS4yNCAxLjQ4LS4yNHQxLjAyLjE3cS4zOS4xNS41NC4zN3QuMjQuNDZxLjEuMjIuMDcuMzh2Mi45N2wtLjgzLS4wM3EtLjQ2IDAtMSAuMDUtMi4yLjEzLTIuODUuNzUtLjMyLjMtLjM5LjU2LS4wNy4yNS0uMDcuNDcgMCAuMi4wNC40MS4yOSAxLjk0IDIuNDMgMS45NCAxLjg0IDAgMi42Ny0xLjUxdi4zNnEwIC4yNy40LjY0LjQyLjQ0IDEuNTcuNDRIMjR2LS4xM2gtLjUzbC0uMTgtLjA0cS0uMi0uMDEtLjQxLS4yNy0uMTktLjI3LS4xOS0uNzZ2LTUuN3EwLS41NC0uNDQtMS4wNGMtLjUtLjU2LTEuNTctLjYyLTIuMzItLjYzbS04Ljg3LjE0cTEuMyAwIDIuMDguOTguNzggMSAuNzggMy4wNXQtLjg1IDMuMnEtLjg1IDEuMTQtMi4xNCAxLjE0dC0yLjA4LS45OS0uNzgtMy4wM3EwLTIuMDYuODUtMy4ydDIuMTQtMS4xNW05LjUgNC40NXEuNDcgMCAuOTMuMDR2Mi4wNnEtLjA1LjU4LS43OCAxLjJhMi40IDIuNCAwIDAgMS0xLjYyLjYycS0xLjM2IDAtMS41MS0xLjhsLS4wMi0uMzFxMC0uNzUuMzktMS4xOHQxLjY4LS41OGwuOTItLjA1Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type KoaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Koa, brand colour #33333D. */
export function KoaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Koa", style, ...props }: KoaLogoProps) {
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
      src={variant === "dark" ? dark : icon}
      width={size}
      height={size}
      alt={alt}
      draggable={false}
      style={{ objectFit: "contain", ...style }}
      {...props}
    />
  );
}

export default KoaLogo;
