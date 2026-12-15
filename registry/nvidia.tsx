// NVIDIA logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiM3NmI5MDAiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTguOTUgOC44VjcuMzdsLjQyLS4wMmMzLjkyLS4xMiA2LjUgMy4zNyA2LjUgMy4zN3MtMi43OCAzLjg1LTUuNzUgMy44NWE0IDQgMCAwIDEtMS4xNi0uMTh2LTQuMzVjMS41My4xOSAxLjgzLjg2IDIuNzQgMi4zOWwyLjA0LTEuNzJzLTEuNDktMS45NS00LTEuOTVhNiA2IDAgMCAwLS44LjA0bTAtNC43NFY2LjJsLjQzLS4wM2M1LjQ1LS4xOCA5LjAxIDQuNDcgOS4wMSA0LjQ3cy00LjA4IDQuOTctOC4zMyA0Ljk3YTcgNyAwIDAgMS0xLjEtLjF2MS4zM3EuNDYuMDUuOTIuMDZjMy45NSAwIDYuODItMi4wMiA5LjU5LTQuNDEuNDYuMzcgMi4zNCAxLjI2IDIuNzMgMS42NS0yLjYzIDIuMjEtOC43NyAzLjk5LTEyLjI1IDMuOTlhOSA5IDAgMCAxLS45Ny0uMDZ2MS44N0gyNFY0LjA2em0wIDEwLjMzdjEuMTNjLTMuNjUtLjY1LTQuNjYtNC40Ni00LjY2LTQuNDZTNi4wMyA5LjEyIDguOTUgOC44djEuMjNoLS4wMWMtMS41My0uMTgtMi43MyAxLjI1LTIuNzMgMS4yNXMuNjggMi40MSAyLjc0IDMuMTFtLTYuNS0zLjQ5czIuMTctMy4yIDYuNS0zLjUzVjYuMkM0LjE2IDYuNiAwIDEwLjY1IDAgMTAuNjVzMi4zNSA2LjggOC45NSA3LjQydi0xLjIzYy00Ljg0LS42LTYuNS01Ljk0LTYuNS01Ljk0Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC45NSA4LjhWNy4zN2wuNDItLjAyYzMuOTItLjEyIDYuNSAzLjM3IDYuNSAzLjM3cy0yLjc4IDMuODUtNS43NSAzLjg1YTQgNCAwIDAgMS0xLjE2LS4xOHYtNC4zNWMxLjUzLjE5IDEuODMuODYgMi43NCAyLjM5bDIuMDQtMS43MnMtMS40OS0xLjk1LTQtMS45NWE2IDYgMCAwIDAtLjguMDRtMC00Ljc0VjYuMmwuNDMtLjAzYzUuNDUtLjE4IDkuMDEgNC40NyA5LjAxIDQuNDdzLTQuMDggNC45Ny04LjMzIDQuOTdhNyA3IDAgMCAxLTEuMS0uMXYxLjMzcS40Ni4wNS45Mi4wNmMzLjk1IDAgNi44Mi0yLjAyIDkuNTktNC40MS40Ni4zNyAyLjM0IDEuMjYgMi43MyAxLjY1LTIuNjMgMi4yMS04Ljc3IDMuOTktMTIuMjUgMy45OWE5IDkgMCAwIDEtLjk3LS4wNnYxLjg3SDI0VjQuMDZ6bTAgMTAuMzN2MS4xM2MtMy42NS0uNjUtNC42Ni00LjQ2LTQuNjYtNC40NlM2LjAzIDkuMTIgOC45NSA4Ljh2MS4yM2gtLjAxYy0xLjUzLS4xOC0yLjczIDEuMjUtMi43MyAxLjI1cy42OCAyLjQxIDIuNzQgMy4xMW0tNi41LTMuNDlzMi4xNy0zLjIgNi41LTMuNTNWNi4yQzQuMTYgNi42IDAgMTAuNjUgMCAxMC42NXMyLjM1IDYuOCA4Ljk1IDcuNDJ2LTEuMjNjLTQuODQtLjYtNi41LTUuOTQtNi41LTUuOTQiLz48L3N2Zz4K\") center / contain no-repeat";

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
