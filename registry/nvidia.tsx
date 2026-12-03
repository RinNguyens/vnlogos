// NVIDIA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3NmI5MDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguOTQ4IDguNzk4di0xLjQzYTcgNyAwIDAgMSAuNDI0LS4wMThjMy45MjItLjEyNCA2LjQ5MyAzLjM3NCA2LjQ5MyAzLjM3NHMtMi43NzQgMy44NTEtNS43NSAzLjg1MWEzLjcgMy43IDAgMCAxLTEuMTU4LS4xODV2LTQuMzQ2YzEuNTI4LjE4NSAxLjgzNy44NTcgMi43NDcgMi4zODVsMi4wNC0xLjcxNHMtMS40OTItMS45NTItNC0xLjk1MmE2IDYgMCAwIDAtLjc5Ni4wMzVtMC00LjczNXYyLjEzOGwuNDI0LS4wMjdjNS40NS0uMTg1IDkuMDEgNC40NyA5LjAxIDQuNDdzLTQuMDggNC45NjQtOC4zMyA0Ljk2NGE2LjUgNi41IDAgMCAxLTEuMDk1LS4wOTd2MS4zMjVjLjMuMDM1LjYxLjA2Mi45MS4wNjIgMy45NTcgMCA2LjgyLTIuMDIzIDkuNTkzLTQuNDA4LjQ1OS4zNzEgMi4zNCAxLjI2MyAyLjczIDEuNjUyLTIuNjMzIDIuMjA4LTguNzcyIDMuOTg0LTEyLjI1MyAzLjk4NC0uMzM1IDAtLjY1My0uMDE4LS45NzEtLjA1M3YxLjg2NEgyNFY0LjA2M3ptMCAxMC4zMjZ2MS4xMzFjLTMuNjU3LS42NTQtNC42NzMtNC40Ni00LjY3My00LjQ2czEuNzU4LTEuOTQ0IDQuNjczLTIuMjYydjEuMjM3SDguOTRjLTEuNTI4LS4xODYtMi43MyAxLjI0NS0yLjczIDEuMjQ1cy42OCAyLjQxMiAyLjczOSAzLjExTTIuNDU2IDEwLjlzMi4xNjQtMy4xOTcgNi41LTMuNTMzVjYuMjAxQzQuMTUzIDYuNTkgMCAxMC42NTMgMCAxMC42NTNzMi4zNSA2LjgwMiA4Ljk0OCA3LjQydi0xLjIzN2MtNC44NC0uNi02LjQ5Mi01LjkzNi02LjQ5Mi01LjkzNiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45NDggOC43OTh2LTEuNDNhNyA3IDAgMCAxIC40MjQtLjAxOGMzLjkyMi0uMTI0IDYuNDkzIDMuMzc0IDYuNDkzIDMuMzc0cy0yLjc3NCAzLjg1MS01Ljc1IDMuODUxYTMuNyAzLjcgMCAwIDEtMS4xNTgtLjE4NXYtNC4zNDZjMS41MjguMTg1IDEuODM3Ljg1NyAyLjc0NyAyLjM4NWwyLjA0LTEuNzE0cy0xLjQ5Mi0xLjk1Mi00LTEuOTUyYTYgNiAwIDAgMC0uNzk2LjAzNW0wLTQuNzM1djIuMTM4bC40MjQtLjAyN2M1LjQ1LS4xODUgOS4wMSA0LjQ3IDkuMDEgNC40N3MtNC4wOCA0Ljk2NC04LjMzIDQuOTY0YTYuNSA2LjUgMCAwIDEtMS4wOTUtLjA5N3YxLjMyNWMuMy4wMzUuNjEuMDYyLjkxLjA2MiAzLjk1NyAwIDYuODItMi4wMjMgOS41OTMtNC40MDguNDU5LjM3MSAyLjM0IDEuMjYzIDIuNzMgMS42NTItMi42MzMgMi4yMDgtOC43NzIgMy45ODQtMTIuMjUzIDMuOTg0LS4zMzUgMC0uNjUzLS4wMTgtLjk3MS0uMDUzdjEuODY0SDI0VjQuMDYzem0wIDEwLjMyNnYxLjEzMWMtMy42NTctLjY1NC00LjY3My00LjQ2LTQuNjczLTQuNDZzMS43NTgtMS45NDQgNC42NzMtMi4yNjJ2MS4yMzdIOC45NGMtMS41MjgtLjE4Ni0yLjczIDEuMjQ1LTIuNzMgMS4yNDVzLjY4IDIuNDEyIDIuNzM5IDMuMTFNMi40NTYgMTAuOXMyLjE2NC0zLjE5NyA2LjUtMy41MzNWNi4yMDFDNC4xNTMgNi41OSAwIDEwLjY1MyAwIDEwLjY1M3MyLjM1IDYuODAyIDguOTQ4IDcuNDJ2LTEuMjM3Yy00Ljg0LS42LTYuNDkyLTUuOTM2LTYuNDkyLTUuOTM2Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NvidiaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** NVIDIA, brand colour #76B900. */
export function NvidiaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "NVIDIA", style, ...props }: NvidiaLogoProps) {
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

export default NvidiaLogo;
