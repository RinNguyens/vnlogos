// Appwrite logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDE3MSI+PHRpdGxlPkFwcHdyaXRlPC90aXRsZT48cGF0aCBmaWxsPSIjZjAyZTY1IiBkPSJNMTI4LjAyIDExLjVhODUuMjYgODUuMjYgMCAxIDEgNDIuNzIgMTU5LjA1IDg1IDg1IDAgMCAxLTQyLjctMTEuNDUgODUuMyA4NS4zIDAgMCAxLTk0LjA5LTUuNzVBODUuMjYgODUuMjYgMCAwIDEgMTI4LjAyIDExLjVtLTk4LjIgMzEuOTJBNjkuNTIgNjkuNTIgMCAxIDAgMTQ5LjMzIDU4LjJhNjkuOCA2OS44IDAgMCAwLTM1LjYtMzYuM2wuMDQtLjA0YTY5LjU0IDY5LjU0IDAgMCAwLTgzLjk2IDIxLjU2bTYxLjU0IDEyLjAzYzIuNiAwIDMuNDYuMTUgMy4zLjYtLjA3LjE3LS4yOC45Ni0uNTcgMi4xMmwtLjEuNDRjLS4zIDEuMTYtLjY0IDIuNi0uOTggNC4xMWExOTg2IDE5ODYgMCAwIDEtMi45OCAxMi43MWwtLjIzLjk1LTEuMSA0LjY2Yy0xLjYxIDYuNzgtMy42MiAxNS40MS00LjUyIDE5LjE3bC0xLjU2IDYuOTNoLTMuNDZjLTEuOSAwLTMuNDYtLjItMy40Ni0uNDUgMC0uOSAxLjUtNy43MyA0LjAxLTE4LjEyIDEuMy01LjY3IDMuNjEtMTUuMjYgNS4wNy0yMS4zM2E1MDQgNTA0IDAgMCAxIDIuMDctOC42bC4xLS40MWMuMzYtMS40NC42LTIuMzMuNjQtMi40My4xLS4yIDEuOC0uMzUgMy43Ni0uMzVNNjkuNDcgNzIuNWMyLjMxIDAgNC4yMi4xNSA0LjIyLjM1IDAgLjI1LTEuOCAyLjM2LTQuMDIgNC44Mi0yLjIgMi40LTQuMDEgNC42Ny00LjAxIDUuMDIgMCAuMyAxLjk1IDIuNyA0LjMxIDUuMjJsNC4zMiA0LjY2aC05LjEzbC0zLjIyLTMuNGExNDcgMTQ3IDAgMCAxLTQuNTYtNS4wM2wtMS4zNi0xLjYgNC42Mi01LjAyIDQuNjctNS4wMlptMzUuMDkgMCA0LjUxIDQuODdjMi41MSAyLjY2IDQuNTIgNS4wMiA0LjUyIDUuMjcgMCAuMy0xLjkgMi42LTQuMjcgNS4yMmwtNC4yNiA0LjY2LTQuNjcuMDVoLTQuNjdsNC4xNy00LjU2YzIuMy0yLjQ2IDQuMjEtNC44MiA0LjMxLTUuMTcuMTUtLjY1LTIuNi0zLjk3LTYuNTItNy44OC0xLjA2LTEuMDYtMS45MS0yLTEuOTEtMi4xNiAwLS4xNSAxLjk2LS4zIDQuNDItLjN6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjQgMTcuM3Y1LjI4SDEwLjU2QTEwLjYgMTAuNiAwIDAgMSAwIDEyLjcydi0xLjQ0cS4wNy0xLjEuMzctMi4xN2ExMC41OSAxMC41OSAwIDAgMSAyMC4zNyAwaC01Ljc1YTUuMyA1LjMgMCAwIDAtNC40My0yLjQgNS4zIDUuMyAwIDAgMC00LjQ0IDIuNEE1IDUgMCAwIDAgNS4yNyAxMmE1LjMgNS4zIDAgMCAwIDEuNjYgMy44NSA1LjMgNS4zIDAgMCAwIDMuNjMgMS40NHptMC02Ljc0djUuMjloLTkuODFBNS4zIDUuMyAwIDAgMCAxNS44NSAxMnEwLS43NS0uMi0xLjQ0eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type AppwriteLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Appwrite, brand colour #FD366E. */
export function AppwriteLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Appwrite", style, ...props }: AppwriteLogoProps) {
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

export default AppwriteLogo;
