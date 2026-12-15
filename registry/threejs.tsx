// Three.js logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPnRocmVlanM8L3RpdGxlPjxwYXRoIGQ9Ik0wIDMuNkMtLjMgMS40IDEuNy0uNSAzLjggMEw2NiAxOGEzIDMgMCAwIDEgMS42LjRsMTIyLjcgMzUuM3EuNyAwIDEuNS40bDYyLjIgMThjMi4xLjYgMi44IDMuMyAxLjIgNC44TDY3LjMgMjU3LjdhMyAzIDAgMCAxLTQuOC0xLjRMMzEuNCAxMzAuMmwtLjEtLjRabTUzLjQgMTkxLjdMNjYuOSAyNTBsNDAuNy0zOS4xem00Mi00My4zLTM5LjUgMzggNTIuNSAxNXptNS44LS40IDEzIDUzIDM5LjMtMzh6bS02My0xOC4yIDEzIDUzLjEgMzkuNC0zOHptMTAzLjYtMjYuMi00MCAzOC42TDE1NSAxNjF6bTUuNi0xLjQgMTMuMyA1NEwyMDEgMTIxek03OS44IDg5LjJsLTQwIDM4LjcgNTMuNCAxNS40em01LjYtMS40IDEzLjEgNTMgMzkuNC0zOHptLTYzLTE4IDEzLjMgNTRMNzUuOCA4NXptMTY2LjItNy41LTM5LjQgMzggNTIuNSAxNXptNS42LTEuMyAxMy4zIDUzLjggNDAtMzguNXptLTY3LjgtMTYuNUw4NyA4Mi4zbDUyLjMgMTV6TTEzMiA0M2wxMyA1MyAzOS41LTM4ek02NC4zIDI2LjUgMjUgNjQuNWw1Mi41IDE1em01LjctMS4zIDEzIDUzIDM5LjQtMzh6TTYuOSA3LjEgMjAuMiA2MWw0MC0zOC42eiIvPjwvc3ZnPgo=";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1OSI+PHRpdGxlPnRocmVlanM8L3RpdGxlPjxwYXRoIGQ9Ik0uMDkgMy41OUEyLjkgMi45IDAgMCAxIDMuNjkuMTFsNjIuMjMgMTcuOTFhMyAzIDAgMCAxIDEuNTguNDZsMTIyLjczIDM1LjMzcS43Ni4wMiAxLjQ0LjQybDYyLjI0IDE3LjkxYTIuOSAyLjkgMCAwIDEgMS4yIDQuODZMNjcuMzEgMjU3LjY2YTIuOSAyLjkgMCAwIDEtNC44LTEuMzlMMzEuMzQgMTMwLjE2bC0uMS0uNFptNTMuMyAxOTEuNyAxMy41MiA1NC43NCA0MC43Mi0zOS4xN3ptNDEuOTQtNDMuMjgtMzkuNDIgMzggNTIuNTEgMTUuMDd6bTUuODUtLjQgMTMuMDUgNTIuOSAzOS4zMi0zNy44MnptLTYzLjA3LTE4LjE4IDEzLjExIDUzLjA3IDM5LjM3LTM3Ljk1em0xMDMuNy0yNi4yOC00MC4wNCAzOC42IDUzLjM3IDE1LjM5em01LjYyLTEuMzcgMTMuMzIgNTMuOTggNDAuMTYtMzguNjN6TTc5Ljg1IDg5LjI0IDM5LjcgMTI3Ljg4bDUzLjQ3IDE1LjR6bTUuNTktMS40NiAxMy4xIDUzLjA3IDM5LjQxLTM4ek0yMi4zOSA2OS43NiAzNS43IDEyMy43bDQwLjEtMzguNjF6bTE2Ni4xOS03LjUtMzkuNDIgMzggNTIuNTEgMTUuMDh6bTUuNjMtMS4yOCAxMy4yOCA1My44MyA0MC0zOC40OXptLTY3Ljg2LTE2LjVMODcuMTEgODIuMjRsNTIuMjYgMTV6bTUuNi0xLjQzIDEzLjExIDUzLjE0IDM5LjQzLTM4ek02NC4zNCAyNi40OGwtMzkuNDIgMzggNTIuNTEgMTUuMDd6bTUuNjQtMS4yNyAxMy4wNiA1Mi45NCAzOS4zMi0zNy44NnpNNi44OSA3LjA1bDEzLjMzIDUzLjk0TDYwLjI0IDIyLjR6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNLjM4IDBhLjI3LjI3IDAgMCAwLS4yNi4zM2wyLjkgMTEuNzJ2LjA0bDIuOSAxMS43YS4yNy4yNyAwIDAgMCAuNDUuMTNMMjMuOCA3LjE1YS4yNy4yNyAwIDAgMC0uMTEtLjQ1bC01Ljc4LTEuNjctLjEzLS4wMy0xMS40LTMuMjgtLjE0LS4wNUwuNDYuMDF6bS4zNy42NSA0Ljk2IDEuNDMtMy43MiAzLjU4em01Ljg2IDEuNjkgNC44NiAxLjQtMy42NSAzLjUxem0tLjUyLjEyTDcuMyA3LjM5bC00Ljg3LTEuNHpNMTIuMzcgNGw0Ljg4IDEuNC0zLjY3IDMuNTN6bS0uNTIuMTMgMS4yIDQuOS00Ljg1LTEuNHptNi4zIDEuNTNMMjMuMSA3LjFsLTMuNzIgMy41N3ptLS41My4xMiAxLjIyIDQuOTMtNC44OC0xLjR6bS0xNS40My43TDcuMTYgNy45bC0zLjczIDMuNnptNS44NiAxLjY3IDQuODcgMS40LTMuNjYgMy41M3ptLS41Mi4xNCAxLjI0IDUuMDEtNC45Ny0xLjQzem02LjI3IDEuNTMgNC45NyAxLjQzLTMuNzMgMy41OHptLS41Mi4xMyAxLjI0IDUuMDEtNC45Ni0xLjQzem0tOS42MyAyLjQ0IDQuODggMS40LTMuNjYgMy41M3ptNS44NiAxLjY4IDQuODYgMS40TDEwLjcyIDE5em0tLjU0LjA0IDEuMjEgNC45My00Ljg3LTEuNHptLTMuOSA0LjAyIDUuMDQgMS40NS0zLjc4IDMuNjN6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type ThreejsLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Three.js, brand colour #000000. */
export function ThreejsLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Three.js", style, ...props }: ThreejsLogoProps) {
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

export default ThreejsLogo;
