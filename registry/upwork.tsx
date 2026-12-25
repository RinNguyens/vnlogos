// Upwork logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHJvbGU9ImltZyIgYXJpYS1sYWJlbD0iVXB3b3JrIiBmaWxsPSJ2YXIoLS1jb2xvci1sb2dvLCBjdXJyZW50Q29sb3IpIiB2aWV3Qm94PSItMS41NyAtMi4wNCAxMDUuMTMgMzIuMDgiPjx0aXRsZT5VcHdvcms8L3RpdGxlPjxwYXRoIGQ9Ik0yOC4xOCAxOS4wNkE2LjU0IDYuNTQgMCAwMTIzIDE2Yy42Ny01LjM0IDIuNjItNyA1LjItN3M0LjU0IDIgNC41NCA1LTIgNS00LjU0IDVtMC0xMy4zNGE3Ljc3IDcuNzcgMCAwMC03LjkgNi4wOCAyNiAyNiAwIDAxLTEuOTMtNS42MkgxMnY3LjljMCAyLjg3LTEuMyA1LTMuODUgNXMtNC0yLjEyLTQtNXYtNy45SC40OXY3LjlBOC42MSA4LjYxIDAgMDAyLjYgMjBhNy4yNyA3LjI3IDAgMDA1LjU0IDIuMzVjNC40MSAwIDcuNS0zLjM5IDcuNS04LjI0VjguNzdhMjUuODcgMjUuODcgMCAwMDMuNjYgOC4wNUwxNy4zNCAyOGgzLjcybDEuMjktNy45MmExMSAxMSAwIDAwMS4zNiAxIDguMzIgOC4zMiAwIDAwNC4xNCAxLjI4aC4zNEE4LjEgOC4xIDAgMDAzNi4zNyAxNGE4LjEyIDguMTIgMCAwMC04LjE5LTguMzFNODAuOCA3Ljg2VjYuMThoLTMuNnYxNS42M2gzLjY1di02LjEyYzAtMy43Ny4zNC02LjQ4IDUuNC02LjEzVjZjLTIuMzYtLjE4LTQuMi4zMS01LjQ1IDEuODdNNTUuNTEgNi4xNyA1Mi44NyAxNy4xMSA1MC4wNSA2LjE3IDQ1LjQxIDYuMTcgNDIuNTkgMTcuMTEgMzkuOTUgNi4xNyAzNi4yNiA2LjE3IDQwLjMxIDIxLjgyIDQ0LjY5IDIxLjgyIDQ3LjczIDEwLjcxIDUwLjc0IDIxLjgyIDU1LjEyIDIxLjgyIDU5LjQgNi4xN1pNNjcuNDIgMTkuMDdjLTIuNTkgMC00LjUzLTIuMDUtNC41My01czItNSA0LjUzLTVTNzIgMTEgNzIgMTRzLTIgNS00LjU0IDVtMC0xMy4zNUE4LjEgOC4xIDAgMDA1OS4yNSAxNGE4LjE4IDguMTggMCAxMDE2LjM1IDAgOC4xMSA4LjExIDAgMDAtOC4xOC04LjMxbTI0LjA1IDguNDRoLjg0bDUuMDkgNy42OWg0LjExbC01Ljg1LTguNTNhNy42NiA3LjY2IDAgMDA0Ljc0LTcuMTFoLTMuNjNjMCAzLjM3LTIuNjYgNC42NS01LjMgNC42NVYwaC0zLjY1djIxLjgyaDMuNjR6Ii8+PC9zdmc+";

export type UpworkLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** Upwork, brand colour #000000. */
export function UpworkLogo({ size = 48, alt = "Upwork", style, ...props }: UpworkLogoProps) {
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

export default UpworkLogo;
