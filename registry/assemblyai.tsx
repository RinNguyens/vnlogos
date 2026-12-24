// AssemblyAI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9Ii0wLjY4IC0wLjY1IDMzLjI4IDI5LjE3Ij48dGl0bGU+QXNzZW1ibHlBSTwvdGl0bGU+PGRlZnM+PGNsaXBQYXRoIGlkPSJhc3NlbWJseWFpLWEiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0wIDBoMTYxdjI3Ljg3SDB6Ii8+PC9jbGlwUGF0aD48L2RlZnM+PGcgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXBhdGg9InVybCgjYXNzZW1ibHlhaS1hKSIgY2xpcC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjMWQxYjE2IiBkPSJNMTQuMDggMEE0LjkgNC45IDAgMCAwIDkuNSAzLjE2TDAgMjcuODZoNy4yMkwxNC43IDguNDNhMS4yNyAxLjI3IDAgMCAxIDIuMzYgMGgxVjQuNDhIMTYuMkwxNy45MyAweiIvPjxwYXRoIGZpbGw9IiM3Nzc2NzMiIGQ9Ik05LjUgMy4xNkE0LjkgNC45IDAgMCAxIDEzLjgzIDBoMy45OGE0LjkgNC45IDAgMCAxIDQuNTggMy4xNmw5LjUgMjQuN2gtNy4zNEwxNS4zNCAzLjkyYTMuMzUgMy4zNSAwIDAgMC02LjEzLjAxeiIvPjwvZz48L3N2Zz4K";

export type AssemblyaiLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
};

/** AssemblyAI, brand colour #777673. */
export function AssemblyaiLogo({ size = 48, alt = "AssemblyAI", style, ...props }: AssemblyaiLogoProps) {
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

export default AssemblyaiLogo;
