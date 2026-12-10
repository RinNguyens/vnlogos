// Opera logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJvcGVyYS1hIiB4MT0iNTAuMDAzJSIgeDI9IjUwLjAwMyUiIHkxPSIxLjYzJSIgeTI9Ijk4LjU0NSUiPjxzdG9wIG9mZnNldD0iMzAlIiBzdG9wLWNvbG9yPSIjZmYxYjJkIi8+PHN0b3Agb2Zmc2V0PSI0My44MSUiIHN0b3AtY29sb3I9IiNmYTFhMmMiLz48c3RvcCBvZmZzZXQ9IjU5LjM5JSIgc3RvcC1jb2xvcj0iI2VkMTUyOCIvPjxzdG9wIG9mZnNldD0iNzUuODElIiBzdG9wLWNvbG9yPSIjZDYwZTIxIi8+PHN0b3Agb2Zmc2V0PSI5Mi43MiUiIHN0b3AtY29sb3I9IiNiNzA1MTkiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNhNzAwMTQiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ib3BlcmEtYiIgeDE9IjQ5Ljk5JSIgeDI9IjQ5Ljk5JSIgeTE9Ii44NTMlIiB5Mj0iOTkuNTE5JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzljMDAwMCIvPjxzdG9wIG9mZnNldD0iNzAlIiBzdG9wLWNvbG9yPSIjZmY0YjRiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNvcGVyYS1hKSIgZD0iTTg1LjkgMjAwLjFDNzEuNyAxODMuNCA2Mi42IDE1OC43IDYyIDEzMXYtNmMuNi0yNy43IDkuOC01Mi40IDIzLjktNjkuMSAxOC40LTIzLjggNDUuNC0zNC41IDc1LjktMzQuNSAxOC44IDAgMzYuNSAxLjMgNTEuNSAxMS4zQzE5MC44IDEyLjQgMTYxLjEuMSAxMjguNSAwaC0uNUM1Ny4zIDAgMCA1Ny4zIDAgMTI4YzAgNjguNiA1NCAxMjQuNyAxMjEuOSAxMjcuOSAyIC4xIDQuMS4xIDYuMS4xIDMyLjggMCA2Mi43LTEyLjMgODUuMy0zMi42LTE1IDEwLTMxLjcgMTAuNC01MC41IDEwLjQtMzAuNC4xLTU4LjYtOS44LTc2LjktMzMuNyIvPjxwYXRoIGZpbGw9InVybCgjb3BlcmEtYikiIGQ9Ik04NS45IDU1LjljMTEuNy0xMy45IDI2LjktMjIuMiA0My41LTIyLjIgMzcuMyAwIDY3LjUgNDIuMiA2Ny41IDk0LjRzLTMwLjIgOTQuNC02Ny41IDk0LjRjLTE2LjYgMC0zMS43LTguNC00My41LTIyLjIgMTguNCAyMy44IDQ1LjcgMzkgNzYuMSAzOSAxOC43IDAgMzYuMy01LjcgNTEuMy0xNS43QzIzOS41IDIwMCAyNTYgMTY1LjkgMjU2IDEyOHMtMTYuNS03Mi00Mi43LTk1LjRjLTE1LTEwLTMyLjUtMTUuNy01MS4zLTE1LjctMzAuNSAwLTU3LjggMTUuMS03Ni4xIDM5Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJvcGVyYS1hIiB4MT0iNTAuMDAzJSIgeDI9IjUwLjAwMyUiIHkxPSIxLjYzJSIgeTI9Ijk4LjU0NSUiPjxzdG9wIG9mZnNldD0iMzAlIiBzdG9wLWNvbG9yPSIjZmYxYjJkIi8+PHN0b3Agb2Zmc2V0PSI0My44MSUiIHN0b3AtY29sb3I9IiNmYTFhMmMiLz48c3RvcCBvZmZzZXQ9IjU5LjM5JSIgc3RvcC1jb2xvcj0iI2VkMTUyOCIvPjxzdG9wIG9mZnNldD0iNzUuODElIiBzdG9wLWNvbG9yPSIjZDYwZTIxIi8+PHN0b3Agb2Zmc2V0PSI5Mi43MiUiIHN0b3AtY29sb3I9IiNjNjA1MWIiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNjNjAwMTgiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0ib3BlcmEtYiIgeDE9IjQ5Ljk5JSIgeDI9IjQ5Ljk5JSIgeTE9Ii44NTMlIiB5Mj0iOTkuNTE5JSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2NhMDAwMCIvPjxzdG9wIG9mZnNldD0iNzAlIiBzdG9wLWNvbG9yPSIjZmY0YjRiIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHBhdGggZmlsbD0idXJsKCNvcGVyYS1hKSIgZD0iTTg1LjkgMjAwLjFDNzEuNyAxODMuNCA2Mi42IDE1OC43IDYyIDEzMXYtNmMuNi0yNy43IDkuOC01Mi40IDIzLjktNjkuMSAxOC40LTIzLjggNDUuNC0zNC41IDc1LjktMzQuNSAxOC44IDAgMzYuNSAxLjMgNTEuNSAxMS4zQzE5MC44IDEyLjQgMTYxLjEuMSAxMjguNSAwaC0uNUM1Ny4zIDAgMCA1Ny4zIDAgMTI4YzAgNjguNiA1NCAxMjQuNyAxMjEuOSAxMjcuOSAyIC4xIDQuMS4xIDYuMS4xIDMyLjggMCA2Mi43LTEyLjMgODUuMy0zMi42LTE1IDEwLTMxLjcgMTAuNC01MC41IDEwLjQtMzAuNC4xLTU4LjYtOS44LTc2LjktMzMuNyIvPjxwYXRoIGZpbGw9InVybCgjb3BlcmEtYikiIGQ9Ik04NS45IDU1LjljMTEuNy0xMy45IDI2LjktMjIuMiA0My41LTIyLjIgMzcuMyAwIDY3LjUgNDIuMiA2Ny41IDk0LjRzLTMwLjIgOTQuNC02Ny41IDk0LjRjLTE2LjYgMC0zMS43LTguNC00My41LTIyLjIgMTguNCAyMy44IDQ1LjcgMzkgNzYuMSAzOSAxOC43IDAgMzYuMy01LjcgNTEuMy0xNS43QzIzOS41IDIwMCAyNTYgMTY1LjkgMjU2IDEyOHMtMTYuNS03Mi00Mi43LTk1LjRjLTE1LTEwLTMyLjUtMTUuNy01MS4zLTE1LjctMzAuNSAwLTU3LjggMTUuMS03Ni4xIDM5Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNOC4wNTEgNS4yMzhjLTEuMzI4IDEuNTY2LTIuMTg2IDMuODgzLTIuMjQ2IDYuNDh2LjU2NGMuMDYxIDIuNTk4LjkxOCA0LjkxMiAyLjI0NiA2LjQ3OSAxLjcyMSAyLjIzNiA0LjI3OSAzLjY1NCA3LjEzOSAzLjY1NGE4LjY1IDguNjUgMCAwIDAgNC44MDctMS40NzEgMTEuOTMgMTEuOTMgMCAwIDEtOC41NjcgMy4wNDJDNS4wNjQgMjMuNjg5IDAgMTguNDM2IDAgMTIgMCA1LjM3MSA1LjM3MyAwIDEyIDBoLjA0NWExMS45NyAxMS45NyAwIDAgMSA3Ljk1MyAzLjA1NWMtMS40MDgtLjkzLTMuMDUxLTEuNDcxLTQuODEtMS40NzEtMi44NTggMC01LjQxNyAxLjQyLTcuMTQgMy42NTR6TTI0IDEyYzAgMy41NTYtMS41NDUgNi43NDgtNC4wMDIgOC45NDUtMy4wNzggMS41LTUuOTQ2LjQ1MS02Ljg5Ni0uMjA1IDMuMDIzLS42NjQgNS4zMDctNC4zMiA1LjMwNy04Ljc0IDAtNC40MjItMi4yODMtOC4wNzUtNS4zMDctOC43NC45NDktLjY1NCAzLjgxOC0xLjcwMyA2Ljg5Ni0uMjA1QTExLjk2IDExLjk2IDAgMCAxIDI0IDEyIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OperaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Opera, brand colour #FF1B2D. */
export function OperaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Opera", style, ...props }: OperaLogoProps) {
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

export default OperaLogo;
