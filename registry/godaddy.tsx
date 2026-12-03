// GoDaddy logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMxYmRiZGIiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTIwLjcwMiAyLjI5Yy0yLjQ5NC0xLjU1NC01Ljc3OC0xLjE4Ny04LjcwNi42NTRDOS4wNzYgMS4xMDQgNS43OS43MzYgMy4zIDIuMjljLTMuOTQxIDIuNDYzLTQuNDIgOC44MDYtMS4wNyAxNC4xNjcgMi40NyAzLjk1NCA2LjMzMyA2LjI2OSA5Ljc3IDYuMjI2IDMuNDM5LjA0MyA3LjMwMS0yLjI3MyA5Ljc3MS02LjIyNiAzLjM0Ny01LjM2MSAyLjg3Mi0xMS43MDQtMS4wNjktMTQuMTY3TTQuMDQyIDE1LjMyOGExMi44IDEyLjggMCAwIDEtMS41NDYtMy41NDEgMTAuMSAxMC4xIDAgMCAxLS4zMzYtMy4zMzhjLjE1LTEuOTguOTU2LTMuNTI0IDIuMjctNC4zNDUgMS4zMTUtLjgyMiAzLjA1Mi0uODcgNC45MDMtLjEzN3EuNDIyLjE3LjgyNS4zODJBMTUgMTUgMCAwIDAgNy41IDcuNTRjLTIuMDM1IDMuMjU1LTIuNjU1IDYuODc4LTEuOTQ1IDkuNzY1YTEzLjMgMTMuMyAwIDAgMS0xLjUxNC0xLjk4em0xNy40NjUtMy41NDFhMTIuOSAxMi45IDAgMCAxLTEuNTQ3IDMuNTQgMTMuMyAxMy4zIDAgMCAxLTEuNTEzIDEuOTg0Yy42MzUtMi41ODkuMjAzLTUuNzYtMS4zNTMtOC43MzRhLjM5LjM5IDAgMCAwLS41NjMtLjE1M2wtNC44NTIgMy4wMzJhLjM5Ny4zOTcgMCAwIDAtLjEyNi41NDZsLjcxMiAxLjEzOWEuMzk1LjM5NSAwIDAgMCAuNTQ3LjEyNmwzLjE0NS0xLjk2NWMuMTAxLjMwNi4yMDMuNjA2LjI4LjkxNi4yOTYgMS4wODYuNDEgMi4yMTQuMzM1IDMuMzM3LS4xNSAxLjk4Mi0uOTU2IDMuNTI1LTIuMjcgNC4zNDdhNC40NCA0LjQ0IDAgMCAxLTIuMjUuNjVoLS4xMDFhNC40MyA0LjQzIDAgMCAxLTIuMjUtLjY1Yy0xLjMxNC0uODIyLTIuMTIxLTIuMzY1LTIuMjctNC4zNDdhMTAuMiAxMC4yIDAgMCAxIC4zMzUtMy4zMzcgMTMuMiAxMy4yIDAgMCAxIDQuMDUtNi40ODIgMTAuMiAxMC4yIDAgMCAxIDIuODQ5LTEuNzY1YzEuODQ1LS43MzMgMy41ODYtLjY4NSA0LjkuMTM3IDEuMzE2LjgyMiAyLjEyMiAyLjM2NSAyLjI3MSA0LjM0NWExMC4yIDEwLjIgMCAwIDEtLjMzIDMuMzM0eiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjAuNzAyIDIuMjljLTIuNDk0LTEuNTU0LTUuNzc4LTEuMTg3LTguNzA2LjY1NEM5LjA3NiAxLjEwNCA1Ljc5LjczNiAzLjMgMi4yOWMtMy45NDEgMi40NjMtNC40MiA4LjgwNi0xLjA3IDE0LjE2NyAyLjQ3IDMuOTU0IDYuMzMzIDYuMjY5IDkuNzcgNi4yMjYgMy40MzkuMDQzIDcuMzAxLTIuMjczIDkuNzcxLTYuMjI2IDMuMzQ3LTUuMzYxIDIuODcyLTExLjcwNC0xLjA2OS0xNC4xNjdNNC4wNDIgMTUuMzI4YTEyLjggMTIuOCAwIDAgMS0xLjU0Ni0zLjU0MSAxMC4xIDEwLjEgMCAwIDEtLjMzNi0zLjMzOGMuMTUtMS45OC45NTYtMy41MjQgMi4yNy00LjM0NSAxLjMxNS0uODIyIDMuMDUyLS44NyA0LjkwMy0uMTM3cS40MjIuMTcuODI1LjM4MkExNSAxNSAwIDAgMCA3LjUgNy41NGMtMi4wMzUgMy4yNTUtMi42NTUgNi44NzgtMS45NDUgOS43NjVhMTMuMyAxMy4zIDAgMCAxLTEuNTE0LTEuOTh6bTE3LjQ2NS0zLjU0MWExMi45IDEyLjkgMCAwIDEtMS41NDcgMy41NCAxMy4zIDEzLjMgMCAwIDEtMS41MTMgMS45ODRjLjYzNS0yLjU4OS4yMDMtNS43Ni0xLjM1My04LjczNGEuMzkuMzkgMCAwIDAtLjU2My0uMTUzbC00Ljg1MiAzLjAzMmEuMzk3LjM5NyAwIDAgMC0uMTI2LjU0NmwuNzEyIDEuMTM5YS4zOTUuMzk1IDAgMCAwIC41NDcuMTI2bDMuMTQ1LTEuOTY1Yy4xMDEuMzA2LjIwMy42MDYuMjguOTE2LjI5NiAxLjA4Ni40MSAyLjIxNC4zMzUgMy4zMzctLjE1IDEuOTgyLS45NTYgMy41MjUtMi4yNyA0LjM0N2E0LjQ0IDQuNDQgMCAwIDEtMi4yNS42NWgtLjEwMWE0LjQzIDQuNDMgMCAwIDEtMi4yNS0uNjVjLTEuMzE0LS44MjItMi4xMjEtMi4zNjUtMi4yNy00LjM0N2ExMC4yIDEwLjIgMCAwIDEgLjMzNS0zLjMzNyAxMy4yIDEzLjIgMCAwIDEgNC4wNS02LjQ4MiAxMC4yIDEwLjIgMCAwIDEgMi44NDktMS43NjVjMS44NDUtLjczMyAzLjU4Ni0uNjg1IDQuOS4xMzcgMS4zMTYuODIyIDIuMTIyIDIuMzY1IDIuMjcxIDQuMzQ1YTEwLjIgMTAuMiAwIDAgMS0uMzMgMy4zMzR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type GodaddyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** GoDaddy, brand colour #1BDBDB. */
export function GodaddyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "GoDaddy", style, ...props }: GodaddyLogoProps) {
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

export default GodaddyLogo;
