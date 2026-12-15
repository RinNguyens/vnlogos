// Google Cloud logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIwNiI+PHBhdGggZmlsbD0iI2VhNDMzNSIgZD0ibTE3MC4yNSA1Ni44MiAyMi4yNi0yMi4yNSAxLjQ4LTkuMzdDMTUzLjQ0LTExLjY4IDg4Ljk4LTcuNSA1Mi40MiAzMy45MmExMDMgMTAzIDAgMCAwLTIxLjcgNDAuNjVsNy45Ny0xLjEyIDQ0LjUtNy4zNCAzLjQ0LTMuNTFjMTkuOC0yMS43NSA1My4yNy0yNC42NyA3Ni4xMy02LjE3eiIvPjxwYXRoIGZpbGw9IiM0Mjg1ZjQiIGQ9Ik0yMjQuMiA3My45MkExMDAuMyAxMDAuMyAwIDAgMCAxOTQgMjUuMmwtMzEuMjMgMzEuMjNhNTUuNSA1NS41IDAgMCAxIDIwLjM4IDQ0LjA0VjEwNmEyNy44IDI3LjggMCAwIDEgMjcuOCAyNy44YzAgMTUuMzUtMTIuNDUgMjcuNDgtMjcuOCAyNy40OGgtNTUuNjhsLTUuNDYgNS45M3YzMy4zNGw1LjQ2IDUuMjRoNTUuNjdjMzkuOTMuMyA3Mi41Ni0zMS41IDcyLjg3LTcxLjQzYTcyLjMgNzIuMyAwIDAgMC0zMS44LTYwLjQ1Ii8+PHBhdGggZmlsbD0iIzM0YTg1MyIgZD0iTTcxLjg3IDIwNS44aDU1LjZ2LTQ0LjUxaC01NS42YTI3IDI3IDAgMCAxLTExLjQtMi41bC03Ljg5IDIuNDItMjIuNCAyMi4yNS0xLjk2IDcuNThhNzIgNzIgMCAwIDAgNDMuNjUgMTQuNzYiLz48cGF0aCBmaWxsPSIjZmJiYzA1IiBkPSJNNzEuODcgNjEuNDNBNzIuMyA3Mi4zIDAgMCAwIDAgMTM0LjE2YTcyLjMgNzIuMyAwIDAgMCAyOC4yMiA1Ni44OGwzMi4yNS0zMi4yNWEyNy44IDI3LjggMCAwIDEgMjIuODktNTAuNjYgMjcuOCAyNy44IDAgMCAxIDEzLjg5IDEzLjg5bDMyLjI0LTMyLjI1YTcyLjIgNzIuMiAwIDAgMC01Ny42Mi0yOC4zNCIvPjwvc3ZnPgo=";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTIuMTkgMi4zOGE5LjM0IDkuMzQgMCAwIDAtOS4yMyA2LjljLjA1LS4wMy0uMDYgMCAwIDAtMy44OCAyLjU0LTMuOTMgOC4xLS4yNSAxMC45M3YuMDNhNi43IDYuNyAwIDAgMCA0LjA3IDEuMzVoNS4xOGwuMDMuMDNoNS4xOWM2LjY5LjA2IDkuMzgtOC42IDMuODQtMTIuMzVhOS40IDkuNCAwIDAgMC0yLjgzLTQuNTVsLS4wNC4wNHYtLjA1YTkuMyA5LjMgMCAwIDAtNS45Ni0yLjMzbS0uMzYgNC4xNWE1LjMgNS4zIDAgMCAxIDMuNDkgMS4xNSA1LjIgNS4yIDAgMCAxIDEuODYgNC4wN3YuNTJjMy41My0uMDcgMy41MyA1LjI2IDAgNS4yaC01LjJ2LS4wNGgtNS4yYTMgMyAwIDAgMS0xLjA2LS4yMyAyLjYgMi42IDAgMSAxIDMuNDQtMy40M2wzLTMuMDFhNi44IDYuOCAwIDAgMC00LjA1LTIuNTJsLjA1LS4wMmE1LjIgNS4yIDAgMCAxIDMuNjctMS43eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type GoogleCloudLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour. */
  variant?: "icon" | "mono";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Google Cloud, brand colour #4285F4. */
export function GoogleCloudLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Google Cloud", style, ...props }: GoogleCloudLogoProps) {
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

export default GoogleCloudLogo;
