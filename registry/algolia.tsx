// Algolia logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwMDNkZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS40NDUgMCAuMTAzIDUuMjg1LjAxIDExLjgxN2MtLjA5NyA2LjYzNCA1LjI4NSAxMi4xMzEgMTEuOTIgMTIuMTdhMTEuOSAxMS45IDAgMCAwIDUuNzc1LTEuNDQzLjI4LjI4IDAgMCAwIC4wNTItLjQ1N2wtMS4xMjItLjk5NGEuNzkuNzkgMCAwIDAtLjgzMy0uMTQgOS43IDkuNyAwIDAgMS0zLjkyMy43N2MtNS4zNi0uMDY3LTkuNjkyLTQuNTI3LTkuNjA3LTkuODg4LjA4NC01LjI5MyA0LjQxNy05LjU3MyA5LjczLTkuNTczaDkuNzN2MTcuMjk2bC01LjUyMi00LjkwN2EuNDA3LjQwNyAwIDAgMC0uNTk2LjA2MyA0LjUyIDQuNTIgMCAwIDEtMy45MzQgMS43OTMgNC41NCA0LjU0IDAgMCAxLTQuMTkyLTQuMTY4QTQuNTMgNC41MyAwIDAgMSAxMiA3LjQ2N2E0LjUzIDQuNTMgMCAwIDEgNC41MDkgNC4xMjZjLjAxOC4yMDUuMTEuMzk3LjI2NS41MzNsMS40MzggMS4yNzVhLjI4LjI4IDAgMCAwIC40NjItLjE1OCA2LjggNi44IDAgMCAwIC4wOTktMS43MjVjLS4yMzItMy4zNzYtMi45NjYtNi4wOTItNi4zNDUtNi4zLTMuODczLS4yNC03LjExIDIuNzktNy4yMTQgNi41ODgtLjEgMy43IDIuOTMzIDYuODkyIDYuNjM0IDYuOTc0YTYuNzUgNi43NSAwIDAgMCA0LjEzNi0xLjI5NGw3LjIxMiA2LjM5NGEuNDguNDggMCAwIDAgLjc5Ny0uMzZWLjQ1NkEuNDU2LjQ1NiAwIDAgMCAyMy41NCAwWiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiMwZjQ5ZmYiIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZD0iTTEyIDBDNS40NDUgMCAuMTAzIDUuMjg1LjAxIDExLjgxN2MtLjA5NyA2LjYzNCA1LjI4NSAxMi4xMzEgMTEuOTIgMTIuMTdhMTEuOSAxMS45IDAgMCAwIDUuNzc1LTEuNDQzLjI4LjI4IDAgMCAwIC4wNTItLjQ1N2wtMS4xMjItLjk5NGEuNzkuNzkgMCAwIDAtLjgzMy0uMTQgOS43IDkuNyAwIDAgMS0zLjkyMy43N2MtNS4zNi0uMDY3LTkuNjkyLTQuNTI3LTkuNjA3LTkuODg4LjA4NC01LjI5MyA0LjQxNy05LjU3MyA5LjczLTkuNTczaDkuNzN2MTcuMjk2bC01LjUyMi00LjkwN2EuNDA3LjQwNyAwIDAgMC0uNTk2LjA2MyA0LjUyIDQuNTIgMCAwIDEtMy45MzQgMS43OTMgNC41NCA0LjU0IDAgMCAxLTQuMTkyLTQuMTY4QTQuNTMgNC41MyAwIDAgMSAxMiA3LjQ2N2E0LjUzIDQuNTMgMCAwIDEgNC41MDkgNC4xMjZjLjAxOC4yMDUuMTEuMzk3LjI2NS41MzNsMS40MzggMS4yNzVhLjI4LjI4IDAgMCAwIC40NjItLjE1OCA2LjggNi44IDAgMCAwIC4wOTktMS43MjVjLS4yMzItMy4zNzYtMi45NjYtNi4wOTItNi4zNDUtNi4zLTMuODczLS4yNC03LjExIDIuNzktNy4yMTQgNi41ODgtLjEgMy43IDIuOTMzIDYuODkyIDYuNjM0IDYuOTc0YTYuNzUgNi43NSAwIDAgMCA0LjEzNi0xLjI5NGw3LjIxMiA2LjM5NGEuNDguNDggMCAwIDAgLjc5Ny0uMzZWLjQ1NkEuNDU2LjQ1NiAwIDAgMCAyMy41NCAwWiIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIgMEM1LjQ0NSAwIC4xMDMgNS4yODUuMDEgMTEuODE3Yy0uMDk3IDYuNjM0IDUuMjg1IDEyLjEzMSAxMS45MiAxMi4xN2ExMS45IDExLjkgMCAwIDAgNS43NzUtMS40NDMuMjguMjggMCAwIDAgLjA1Mi0uNDU3bC0xLjEyMi0uOTk0YS43OS43OSAwIDAgMC0uODMzLS4xNCA5LjcgOS43IDAgMCAxLTMuOTIzLjc3Yy01LjM2LS4wNjctOS42OTItNC41MjctOS42MDctOS44ODguMDg0LTUuMjkzIDQuNDE3LTkuNTczIDkuNzMtOS41NzNoOS43M3YxNy4yOTZsLTUuNTIyLTQuOTA3YS40MDcuNDA3IDAgMCAwLS41OTYuMDYzIDQuNTIgNC41MiAwIDAgMS0zLjkzNCAxLjc5MyA0LjU0IDQuNTQgMCAwIDEtNC4xOTItNC4xNjhBNC41MyA0LjUzIDAgMCAxIDEyIDcuNDY3YTQuNTMgNC41MyAwIDAgMSA0LjUwOSA0LjEyNmMuMDE4LjIwNS4xMS4zOTcuMjY1LjUzM2wxLjQzOCAxLjI3NWEuMjguMjggMCAwIDAgLjQ2Mi0uMTU4IDYuOCA2LjggMCAwIDAgLjA5OS0xLjcyNWMtLjIzMi0zLjM3Ni0yLjk2Ni02LjA5Mi02LjM0NS02LjMtMy44NzMtLjI0LTcuMTEgMi43OS03LjIxNCA2LjU4OC0uMSAzLjcgMi45MzMgNi44OTIgNi42MzQgNi45NzRhNi43NSA2Ljc1IDAgMCAwIDQuMTM2LTEuMjk0bDcuMjEyIDYuMzk0YS40OC40OCAwIDAgMCAuNzk3LS4zNlYuNDU2QS40NTYuNDU2IDAgMCAwIDIzLjU0IDBaIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type AlgoliaLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Algolia, brand colour #003DFF. */
export function AlgoliaLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Algolia", style, ...props }: AlgoliaLogoProps) {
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

export default AlgoliaLogo;
