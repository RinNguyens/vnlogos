// Node.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI4OSI+PHBhdGggZmlsbD0iIzUzOWU0MyIgZD0iTTEyOCAyODguNDZjLTMuOTcgMC03LjY4LTEuMDYtMTEuMTMtMi45MUw4MS42MiAyNjQuNmMtNS4zLTIuOTEtMi42NS0zLjk3LTEuMDYtNC41IDcuMTYtMi4zOSA4LjQ4LTIuOTIgMTUuOS03LjE2LjgtLjUzIDEuODYtLjI2IDIuNjUuMjdsMjcuMDQgMTYuMTZjMS4wNi41MyAyLjM4LjUzIDMuMTggMGwxMDUuNzQtNjEuMjFjMS4wNi0uNTMgMS41OS0xLjYgMS41OS0yLjkyVjgzLjA4YzAtMS4zMi0uNTMtMi4zOC0xLjYtMi45MUwxMjkuMzMgMTkuMmMtMS4wNy0uNTMtMi4zOS0uNTMtMy4xOSAwTDIwLjQxIDgwLjE3Yy0xLjA2LjUzLTEuNiAxLjg1LTEuNiAyLjkxdjEyMi4xN2MwIDEuMDYuNTQgMi4zOSAxLjYgMi45MmwyOC44OCAxNi43YzE1LjY0IDcuOTQgMjUuNDQtMS4zMyAyNS40NC0xMC42VjkzLjY3YTMuMiAzLjIgMCAwIDEgMy4xOC0zLjE4aDEzLjUyYTMuMiAzLjIgMCAwIDEgMy4xOCAzLjE4djEyMC41OGMwIDIwLjk0LTExLjQgMzMuMTMtMzEuMjcgMzMuMTMtNi4xIDAtMTAuODcgMC0yNC4zOC02LjYzbC0yNy44My0xNS45QTIyLjQgMjIuNCAwIDAgMSAwIDIwNS41MVY4My4zNUMwIDc1LjQgNC4yNCA2Ny45OCAxMS4xMyA2NEwxMTYuODcgMi43OGEyMy43IDIzLjcgMCAwIDEgMjIuMjYgMEwyNDQuODcgNjRBMjIuNCAyMi40IDAgMCAxIDI1NiA4My4zNXYxMjIuMTdjMCA3Ljk1LTQuMjQgMTUuMzctMTEuMTMgMTkuMzRsLTEwNS43NCA2MS4yMmEyNyAyNyAwIDAgMS0xMS4xMyAyLjM4bTMyLjYtODRjLTQ2LjM4IDAtNTUuOTItMjEuMi01NS45Mi0zOS4yM2EzLjIgMy4yIDAgMCAxIDMuMTgtMy4xOGgxMy43OGMxLjU5IDAgMi45MiAxLjA2IDIuOTIgMi42NSAyLjEyIDE0LjA1IDguMjEgMjAuOTQgMzYuMyAyMC45NCAyMi4yNiAwIDMxLjgtNS4wMyAzMS44LTE2Ljk2IDAtNi44OS0yLjY1LTExLjkzLTM3LjM2LTE1LjM3LTI4Ljg5LTIuOTItNDYuOTEtOS4yOC00Ni45MS0zMi4zMyAwLTIxLjQ3IDE4LjAyLTM0LjE5IDQ4LjIzLTM0LjE5IDMzLjkyIDAgNTAuNjIgMTEuNjYgNTIuNzQgMzcuMXEwIDEuMi0uOCAyLjM5Yy0uNTMuNTMtMS4zMiAxLjA2LTIuMTIgMS4wNmgtMTMuNzhhMy4xIDMuMSAwIDAgMS0yLjkxLTIuMzljLTMuMTgtMTQuNTctMTEuNC0xOS4zNC0zMy4xMy0xOS4zNC0yNC4zOCAwLTI3LjMgOC40OC0yNy4zIDE0Ljg0IDAgNy42OCAzLjQ1IDEwLjA3IDM2LjMxIDE0LjMgMzIuNiA0LjI1IDQ3Ljk3IDEwLjM0IDQ3Ljk3IDMzLjEzLS4yNyAyMy4zMy0xOS4zNSAzNi41OC01MyAzNi41OCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMjRxLS40OSAwLS45Mi0uMjVsLTIuOTQtMS43M2MtLjQ0LS4yNS0uMjItLjM0LS4wOC0uMzkuNTktLjIuNy0uMjUgMS4zMy0uNnEuMS0uMDUuMjIuMDJsMi4yNSAxLjMzYS4zLjMgMCAwIDAgLjI3IDBsOC44LTUuMDdhLjMuMyAwIDAgMCAuMTMtLjI0VjYuOTJhLjMuMyAwIDAgMC0uMTMtLjI0bC04LjgtNS4wN2EuMy4zIDAgMCAwLS4yNyAwTDMuMDggNi42OGEuMy4zIDAgMCAwLS4xNC4yNHYxMC4xNWEuMy4zIDAgMCAwIC4xMy4yNGwyLjQxIDEuMzljMS4zMS42NSAyLjExLS4xMiAyLjExLS45di0xMGMwLS4xNS4xMi0uMjYuMjYtLjI2aDEuMTFjLjE0IDAgLjI2LjEyLjI2LjI2djEwYzAgMS43NC0uOTUgMi43NC0yLjYgMi43NC0uNTEgMC0uOTIgMC0yLjAzLS41NWwtMi4zMS0xLjMyYTEuOSAxLjkgMCAwIDEtLjkyLTEuNlY2LjkxYzAtLjY2LjM1LTEuMjcuOTItMS42bDguOC01LjA4YTIgMiAwIDAgMSAxLjg0IDBsOC44IDUuMDhjLjU3LjMzLjkyLjk0LjkyIDEuNnYxMC4xNWExLjkgMS45IDAgMCAxLS45MiAxLjZsLTguOCA1LjA4UTEyLjUgMjQgMTIgMjRtNy4xLTEwYzAtMS45LTEuMjktMi40MS0zLjk5LTIuNzctMi43My0uMzYtMy0uNTUtMy0xLjE5IDAtLjUzLjIzLTEuMjMgMi4yNS0xLjIzIDEuOCAwIDIuNDcuMzkgMi43NSAxLjZhLjI1LjI1IDAgMCAwIC4yNC4yaDEuMTVhLjMuMyAwIDAgMCAuMTgtLjA4LjMuMyAwIDAgMCAuMDctLjJjLS4xOC0yLjA5LTEuNTctMy4wNy00LjM5LTMuMDctMi41IDAtNCAxLjA2LTQgMi44NCAwIDEuOTIgMS40OCAyLjQ1IDMuOSAyLjcgMi44Ny4yNyAzLjEuNyAzLjEgMS4yNiAwIC45OC0uOCAxLjQtMi42NSAxLjQtMi4zMiAwLTIuODQtLjU4LTMtMS43NGEuMjYuMjYgMCAwIDAtLjI2LS4yMkgxMC4zYS4yNS4yNSAwIDAgMC0uMjUuMjZjMCAxLjQ4LjggMy4yNSA0LjY1IDMuMjUgMi44IDAgNC4zOS0xLjEgNC4zOS0zLjAyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type NodejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Node.js, brand colour #5FA04E. */
export function NodejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Node.js", style, ...props }: NodejsLogoProps) {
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

export default NodejsLogo;
