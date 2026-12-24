// GitBook logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjg2IDIuMjYgNjYuNjIgNjAuNjciPjx0aXRsZT5HaXRCb29rPC90aXRsZT48cGF0aCBmaWxsPSIjMTgxYzFmIiBkPSJNMjcuNCAzNC4yMmMzLjEzIDEuOCA0LjY5IDIuNyA2LjQgMi43MSAxLjczIDAgMy4zLS45IDYuNDItMi43TDYwLjIgMjIuNzVhMi45IDIuOSAwIDAgMCAwLTUuMDNMNDAuMjIgNi4yNGMtMy4xMy0xLjgtNC43LTIuNy02LjQxLTIuNy0xLjcyIDAtMy4yOC45LTYuNDEgMi43bC0xNy4xNyA5Ljg5LS4yNS4xNGExOS4zIDE5LjMgMCAwIDAtOS41NCAxNi41di41OGExOS4zIDE5LjMgMCAwIDAgOS43NyAxNi42M2wxMC43NiA2LjIxYzYuMjYgMy42MiA5LjQgNS40MyAxMi44NCA1LjQzczYuNTctMS44IDEyLjg0LTUuNDJsMTEuMzYtNi41NGMzLjE0LTEuODEgNC43LTIuNzIgNS41Ny00LjIxLjg2LTEuNS44Ni0zLjMuODYtNi45M3YtN2EyLjc3IDIuNzcgMCAwIDAtNC4xNS0yLjRMMzcgNDIuNWMtMS41Ni45LTIuMzUgMS4zNS0zLjIgMS4zNXMtMS42NC0uNDUtMy4yLTEuMzVsLTE1Ljc2LTkuMDRjLS44LS40NS0xLjE5LS42OC0xLjUtLjcyYTEuNiAxLjYgMCAwIDAtMS43Ljk4Yy0uMTIuMy0uMTEuNzYtLjEgMS42NyAwIC42NyAwIDEgLjA2IDEuM3EuMjIgMS4wNyAxLjAzIDEuNzljLjI0LjIuNTMuMzcgMS4xMS43bDE2Ljg1IDkuNzNjMS41Ni45IDIuMzUgMS4zNiAzLjIgMS4zNi44NyAwIDEuNjUtLjQ1IDMuMjItMS4zNmwyMC42NS0xMS45Yy41My0uMzEuOC0uNDYgMS0uMzVzLjIuNDMuMiAxLjA0djMuMThjMCAuOSAwIDEuMzYtLjIxIDEuNzMtLjIyLjM3LS42MS42LTEuNCAxLjA1bC0xNy4wMyA5LjgyYy0zLjEzIDEuOC00LjcgMi43MS02LjQyIDIuNzFzLTMuMjktLjktNi40Mi0yLjcxbC0xNS45NC05LjIxLS4xLS4wNmExMSAxMSAwIDAgMS01LjQyLTkuNFYzMS44YTYgNiAwIDAgMSAyLjk5LTUuMTggNS4zIDUuMyAwIDAgMSA1LjI4IDB6Ii8+PC9zdmc+Cg==";

export type GitbookLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** GitBook, brand colour #181C1F. */
export function GitbookLogo({ size = 48, alt = "GitBook", style, ...props }: GitbookLogoProps) {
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

export default GitbookLogo;
