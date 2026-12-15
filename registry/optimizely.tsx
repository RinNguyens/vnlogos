// Optimizely logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHRpdGxlPk9wdGltaXplbHk8L3RpdGxlPjxwYXRoIGZpbGw9IiMzYmUwODEiIGQ9Ik04NS4zIDEzNS45djI5LjhjMjIuNyAwIDQ0LjUtOC44IDYwLjUtMjQuNEE4MiA4MiAwIDAgMCAxNzEgODIuNmgtMzAuN2MwIDE0LTUuOSAyNy42LTE2LjIgMzcuNkE1NiA1NiAwIDAgMSA4NS4zIDEzNiIvPjxwYXRoIGZpbGw9IiMwMDM3ZmYiIGQ9Ik04NS4yIDIxOGE1NiA1NiAwIDAgMS0zOC42LTE1LjYgNTIgNTIgMCAwIDEgMC03NC44IDU2IDU2IDAgMCAxIDM4LjYtMTUuNVY4Mi41YTg4IDg4IDAgMCAwLTMyLjUgNi4zIDg1IDg1IDAgMCAwLTQ2LjIgNDQuNkE4MCA4MCAwIDAgMCAwIDE2NC45YTgwIDgwIDAgMCAwIDYuNCAzMS42IDgyIDgyIDAgMCAwIDQ2IDQ0LjcgODggODggMCAwIDAgMzIuNiA2LjRoLjJ6Ii8+PHBhdGggZmlsbD0iIzBjZiIgZD0iTTg1LjMgMjE4djI5LjVjMjIuNSAwIDQ0LjItOC43IDYwLjEtMjQuMnMyNS0zNi40IDI1LTU4LjNoLTMwLjZjMCAxNC01LjcgMjcuNS0xNiAzNy40YTU2IDU2IDAgMCAxLTM4LjUgMTUuNSIvPjxwYXRoIGZpbGw9IiM4NjFkZmYiIGQ9Ik04NS4zIDUzdjI5LjVjMjIuNSAwIDQ0LjItOC43IDYwLjEtMjQuMnMyNS0zNi40IDI1LTU4LjNoLTMwLjZjMCAxNC01LjcgMjcuNS0xNiAzNy40QTU2IDU2IDAgMCAxIDg1LjMgNTMiLz48cGF0aCBmaWxsPSIjZmY4MTEwIiBkPSJNMTcwLjkgNTN2MjkuNWMyMi42IDAgNDQuMi04LjcgNjAuMi0yNC4yUzI1NiAyMiAyNTYgMGgtMzAuNWMwIDE0LTUuOCAyNy41LTE2IDM3LjRBNTYgNTYgMCAwIDEgMTcwLjkgNTMiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHRpdGxlPk9wdGltaXplbHk8L3RpdGxlPjxwYXRoIGZpbGw9IiMzYmUwODEiIGQ9Ik04NS4zIDEzNS45djI5LjhjMjIuNyAwIDQ0LjUtOC44IDYwLjUtMjQuNEE4MiA4MiAwIDAgMCAxNzEgODIuNmgtMzAuN2MwIDE0LTUuOSAyNy42LTE2LjIgMzcuNkE1NiA1NiAwIDAgMSA4NS4zIDEzNiIvPjxwYXRoIGZpbGw9IiMwZjQzZmYiIGQ9Ik04NS4yIDIxOGE1NiA1NiAwIDAgMS0zOC42LTE1LjYgNTIgNTIgMCAwIDEgMC03NC44IDU2IDU2IDAgMCAxIDM4LjYtMTUuNVY4Mi41YTg4IDg4IDAgMCAwLTMyLjUgNi4zIDg1IDg1IDAgMCAwLTQ2LjIgNDQuNkE4MCA4MCAwIDAgMCAwIDE2NC45YTgwIDgwIDAgMCAwIDYuNCAzMS42IDgyIDgyIDAgMCAwIDQ2IDQ0LjcgODggODggMCAwIDAgMzIuNiA2LjRoLjJ6Ii8+PHBhdGggZmlsbD0iIzBjZiIgZD0iTTg1LjMgMjE4djI5LjVjMjIuNSAwIDQ0LjItOC43IDYwLjEtMjQuMnMyNS0zNi40IDI1LTU4LjNoLTMwLjZjMCAxNC01LjcgMjcuNS0xNiAzNy40YTU2IDU2IDAgMCAxLTM4LjUgMTUuNSIvPjxwYXRoIGZpbGw9IiM4NjFkZmYiIGQ9Ik04NS4zIDUzdjI5LjVjMjIuNSAwIDQ0LjItOC43IDYwLjEtMjQuMnMyNS0zNi40IDI1LTU4LjNoLTMwLjZjMCAxNC01LjcgMjcuNS0xNiAzNy40QTU2IDU2IDAgMCAxIDg1LjMgNTMiLz48cGF0aCBmaWxsPSIjZmY4MTEwIiBkPSJNMTcwLjkgNTN2MjkuNWMyMi42IDAgNDQuMi04LjcgNjAuMi0yNC4yUzI1NiAyMiAyNTYgMGgtMzAuNWMwIDE0LTUuOCAyNy41LTE2IDM3LjRBNTYgNTYgMCAwIDEgMTcwLjkgNTMiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI0OCI+PHRpdGxlPk9wdGltaXplbHk8L3RpdGxlPjxwYXRoIGZpbGw9ImN1cnJlbnRDb2xvciIgZD0iTTg1LjMgMTM1Ljl2MjkuOGMyMi43IDAgNDQuNS04LjggNjAuNS0yNC40QTgyIDgyIDAgMCAwIDE3MSA4Mi42aC0zMC43YzAgMTQtNS45IDI3LjYtMTYuMiAzNy42QTU2IDU2IDAgMCAxIDg1LjMgMTM2bTAgODJjLTE0LjUgMC0yOC40LTUuNi0zOC42LTE1LjVzLTE2LTIzLjQtMTYtMzcuNCA1LjctMjcuNSAxNi0zNy40IDI0LTE1LjUgMzguNS0xNS41VjgyLjVhODggODggMCAwIDAtMzIuNSA2LjMgODUgODUgMCAwIDAtNDYuMiA0NC42QTgwIDgwIDAgMCAwIDAgMTY0LjlhODAgODAgMCAwIDAgNi40IDMxLjYgODIgODIgMCAwIDAgNDYgNDQuNyA4OCA4OCAwIDAgMCAzMi42IDYuNGguMnptMCAwdjI5LjZjMjIuNSAwIDQ0LjItOC43IDYwLjEtMjQuMnMyNS0zNi40IDI1LTU4LjNoLTMwLjZjMCAxNC01LjcgMjcuNS0xNiAzNy40QTU2IDU2IDAgMCAxIDg1LjMgMjE4bTAtMTY1djI5LjZjMjIuNSAwIDQ0LjItOC43IDYwLjEtMjQuMnMyNS0zNi40IDI1LTU4LjNoLTMwLjZjMCAxNC01LjcgMjcuNS0xNiAzNy40QTU2IDU2IDAgMCAxIDg1LjMgNTNtODUuNiAwdjI5LjZjMjIuNiAwIDQ0LjItOC43IDYwLjItMjQuMlMyNTYgMjIgMjU2IDBoLTMwLjVjMCAxNC01LjggMjcuNS0xNiAzNy40QTU2IDU2IDAgMCAxIDE3MC45IDUzIi8+PC9zdmc+Cg==\") center / contain no-repeat";

export type OptimizelyLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Optimizely, brand colour #3BE081. */
export function OptimizelyLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Optimizely", style, ...props }: OptimizelyLogoProps) {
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

export default OptimizelyLogo;
