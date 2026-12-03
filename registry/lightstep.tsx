// Lightstep logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHRpdGxlPkxpZ2h0c3RlcDwvdGl0bGU+PHBhdGggZmlsbD0iIzAzOWM0OSIgZD0iTTEyOC40MjMgMTI3Ljc2MWMxNy4zNDkgMCAzMS40MTItMTQuMDY0IDMxLjQxMi0zMS40MTJzLTE0LjA2My0zMS40MTItMzEuNDEyLTMxLjQxMlM5Ny4wMTIgNzkuMDAxIDk3LjAxMiA5Ni4zNXMxNC4wNjMgMzEuNDEyIDMxLjQxMSAzMS40MTIiLz48cGF0aCBmaWxsPSIjMTIxYzIxIiBkPSJNMTE5LjQxOS40MzggMTcuODUzIDU0Ljg4NWMtMS4wNDcuNjI4LTEuODg0IDEuNjc1LTIuMDk0IDIuNzIyTC4wNTMgMTI3Ljc2Yy0uMjA5IDEuMDQ4LjIxIDEuODg1IDEuMDQ3IDIuMzA0bDEzMi43NjggNjIuNjE0YzEuMDQ3LjQyIDIuMzA0LjQyIDMuNTYgMGw4NC44MTItMzguNTMxYzEuMjU2LS42MjkgMi4wOTQtMS42NzYgMi4zMDQtMi45MzJsMzEuNDExLTE0MC43MjZjLjIxLTEuMDQ3LS40MTgtMi4zMDMtMS42NzUtMi41MTJoLS40MThMMTIxLjMwMy4yMjhjLS40MTktLjQxOS0xLjI1Ni0uMjEtMS44ODQuMjFtMTUuNDk2IDE4Ni43OTYtMTIxLjA0LTU2Ljk2aDQzLjEzOWwxMDEuMTQ2IDE0LjQ0OXptMjguNjktNDEuODgzIDQ5Ljg0IDcuMTItNzEuNjIgMzIuNjY5ek02MS4yMDEgMTI1LjY2N2wzOC4zMjItNzUuMzkgMTE4LjEwOS0xMy42MTEtNTYuNzUgMTAzLjI0ek0yMjEuMTkzIDMxLjIyIDEwMi4wMzcgNDUuMDQyIDEyMi4zNSA1LjA0NWwxMjMuOTcyIDcuMzN6TTk2LjE3MyA0NS42N2wtNjQuOTE2IDcuNTRMMTE1LjIzIDguMzk1ek0yMC4zNjcgNTkuNDkybDczLjA4NS04LjM3Ni0zNy42OTQgNzQuMTMySDUuNzA3em0xOTkuNzggODktNTQuMDI5LTcuNzQ4TDIyNC4xMjUgMzUuNDFsMjUuNTQ4LTE5LjA1NnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHRpdGxlPkxpZ2h0c3RlcDwvdGl0bGU+PHBhdGggZmlsbD0iIzAzOWM0OSIgZD0iTTEyOC40MjMgMTI3Ljc2MWMxNy4zNDkgMCAzMS40MTItMTQuMDY0IDMxLjQxMi0zMS40MTJzLTE0LjA2My0zMS40MTItMzEuNDEyLTMxLjQxMlM5Ny4wMTIgNzkuMDAxIDk3LjAxMiA5Ni4zNXMxNC4wNjMgMzEuNDEyIDMxLjQxMSAzMS40MTIiLz48cGF0aCBmaWxsPSIjZmZmZmZmIiBkPSJNMTE5LjQxOS40MzggMTcuODUzIDU0Ljg4NWMtMS4wNDcuNjI4LTEuODg0IDEuNjc1LTIuMDk0IDIuNzIyTC4wNTMgMTI3Ljc2Yy0uMjA5IDEuMDQ4LjIxIDEuODg1IDEuMDQ3IDIuMzA0bDEzMi43NjggNjIuNjE0YzEuMDQ3LjQyIDIuMzA0LjQyIDMuNTYgMGw4NC44MTItMzguNTMxYzEuMjU2LS42MjkgMi4wOTQtMS42NzYgMi4zMDQtMi45MzJsMzEuNDExLTE0MC43MjZjLjIxLTEuMDQ3LS40MTgtMi4zMDMtMS42NzUtMi41MTJoLS40MThMMTIxLjMwMy4yMjhjLS40MTktLjQxOS0xLjI1Ni0uMjEtMS44ODQuMjFtMTUuNDk2IDE4Ni43OTYtMTIxLjA0LTU2Ljk2aDQzLjEzOWwxMDEuMTQ2IDE0LjQ0OXptMjguNjktNDEuODgzIDQ5Ljg0IDcuMTItNzEuNjIgMzIuNjY5ek02MS4yMDEgMTI1LjY2N2wzOC4zMjItNzUuMzkgMTE4LjEwOS0xMy42MTEtNTYuNzUgMTAzLjI0ek0yMjEuMTkzIDMxLjIyIDEwMi4wMzcgNDUuMDQyIDEyMi4zNSA1LjA0NWwxMjMuOTcyIDcuMzN6TTk2LjE3MyA0NS42N2wtNjQuOTE2IDcuNTRMMTE1LjIzIDguMzk1ek0yMC4zNjcgNTkuNDkybDczLjA4NS04LjM3Ni0zNy42OTQgNzQuMTMySDUuNzA3em0xOTkuNzggODktNTQuMDI5LTcuNzQ4TDIyNC4xMjUgMzUuNDFsMjUuNTQ4LTE5LjA1NnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE5MyI+PHRpdGxlPkxpZ2h0c3RlcDwvdGl0bGU+PHBhdGggZmlsbD0iY3VycmVudENvbG9yIiBkPSJNMTI4LjQyMyAxMjcuNzYxYzE3LjM0OSAwIDMxLjQxMi0xNC4wNjQgMzEuNDEyLTMxLjQxMnMtMTQuMDYzLTMxLjQxMi0zMS40MTItMzEuNDEyUzk3LjAxMiA3OS4wMDEgOTcuMDEyIDk2LjM1czE0LjA2MyAzMS40MTIgMzEuNDExIDMxLjQxMiIvPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTExOS40MTkuNDM4IDE3Ljg1MyA1NC44ODVjLTEuMDQ3LjYyOC0xLjg4NCAxLjY3NS0yLjA5NCAyLjcyMkwuMDUzIDEyNy43NmMtLjIwOSAxLjA0OC4yMSAxLjg4NSAxLjA0NyAyLjMwNGwxMzIuNzY4IDYyLjYxNGMxLjA0Ny40MiAyLjMwNC40MiAzLjU2IDBsODQuODEyLTM4LjUzMWMxLjI1Ni0uNjI5IDIuMDk0LTEuNjc2IDIuMzA0LTIuOTMybDMxLjQxMS0xNDAuNzI2Yy4yMS0xLjA0Ny0uNDE4LTIuMzAzLTEuNjc1LTIuNTEyaC0uNDE4TDEyMS4zMDMuMjI4Yy0uNDE5LS40MTktMS4yNTYtLjIxLTEuODg0LjIxbTE1LjQ5NiAxODYuNzk2LTEyMS4wNC01Ni45Nmg0My4xMzlsMTAxLjE0NiAxNC40NDl6bTI4LjY5LTQxLjg4MyA0OS44NCA3LjEyLTcxLjYyIDMyLjY2OXpNNjEuMjAxIDEyNS42NjdsMzguMzIyLTc1LjM5IDExOC4xMDktMTMuNjExLTU2Ljc1IDEwMy4yNHpNMjIxLjE5MyAzMS4yMiAxMDIuMDM3IDQ1LjA0MiAxMjIuMzUgNS4wNDVsMTIzLjk3MiA3LjMzek05Ni4xNzMgNDUuNjdsLTY0LjkxNiA3LjU0TDExNS4yMyA4LjM5NXpNMjAuMzY3IDU5LjQ5Mmw3My4wODUtOC4zNzYtMzcuNjk0IDc0LjEzMkg1LjcwN3ptMTk5Ljc4IDg5LTU0LjAyOS03Ljc0OEwyMjQuMTI1IDM1LjQxbDI1LjU0OC0xOS4wNTZ6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type LightstepLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Lightstep, brand colour #039C49. */
export function LightstepLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Lightstep", style, ...props }: LightstepLogoProps) {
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

export default LightstepLogo;
