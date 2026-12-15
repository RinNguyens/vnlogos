// Django logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9IiMwOTJlMjAiIHJ4PSIyOCIvPjxwYXRoIGZpbGw9IiNmZmZmZmQiIGQ9Ik0xODYuNCA5NC4ydjY2LjJjMCAyMi44LTEuNyAzMy44LTYuNyA0My4yLTQuNiA5LjEtMTAuOCAxNC45LTIzLjQgMjEuMmwtMjYuNS0xMi42YzEyLjYtNiAxOC43LTExLjEgMjIuNi0xOS4xIDQuMS04LjIgNS40LTE3LjYgNS40LTQyLjVWOTQuMnptLTQ1LjUtNDQuMXYxMzIuMmExODkgMTg5IDAgMCAxLTM3IDRjLTM1IDAtNTMuMS0xNS45LTUzLjEtNDYgMC0yOS4yIDE5LjMtNDguMSA0OS4xLTQ4LjEgNC43IDAgOC4yLjMgMTIuNSAxLjRWNTAuMXptLTM4LjIgNjVjLTE0LjUgMC0yMi44IDktMjIuOCAyNC41IDAgMTUuMyA4IDIzLjYgMjIuNiAyMy42IDMuMiAwIDUuOC0uMiA5LjktLjd2LTQ1LjlhMjggMjggMCAwIDAtOS43LTEuNG04My43LTY1djI5LjNoLTI4LjZWNTAuMnoiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9IiNmZmYiIHJ4PSIyOCIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik0xODYuNCA5NC4ydjY2LjJjMCAyMi44LTEuNyAzMy44LTYuNyA0My4yLTQuNiA5LjEtMTAuOCAxNC45LTIzLjQgMjEuMmwtMjYuNS0xMi42YzEyLjYtNiAxOC43LTExLjEgMjIuNi0xOS4xIDQuMS04LjIgNS40LTE3LjYgNS40LTQyLjVWOTQuMnptLTQ1LjUtNDQuMXYxMzIuMmExODkgMTg5IDAgMCAxLTM3IDRjLTM1IDAtNTMuMS0xNS45LTUzLjEtNDYgMC0yOS4yIDE5LjMtNDguMSA0OS4xLTQ4LjEgNC43IDAgOC4yLjMgMTIuNSAxLjRWNTAuMXptLTM4LjIgNjVjLTE0LjUgMC0yMi44IDktMjIuOCAyNC41IDAgMTUuMyA4IDIzLjYgMjIuNiAyMy42IDMuMiAwIDUuOC0uMiA5LjktLjd2LTQ1LjlhMjggMjggMCAwIDAtOS43LTEuNG04My43LTY1djI5LjNoLTI4LjZWNTAuMnoiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMTUgMGgzLjkydjE4LjE3Yy0yLjAxLjM4LTMuNS41My01LjEuNTMtNC43OSAwLTcuMjgtMi4xNi03LjI4LTYuMzIgMC00IDIuNjUtNi42IDYuNzUtNi42LjY0IDAgMS4xMi4wNSAxLjcuMnptMCA5LjE0YTQgNCAwIDAgMC0xLjMzLS4yYy0xLjk5IDAtMy4xMyAxLjIyLTMuMTMgMy4zNiAwIDIuMSAxLjEgMy4yNCAzLjEgMy4yNC40NCAwIC44LS4wMiAxLjM2LS4xek0yMS4zIDYuMDZ2OS4xYzAgMy4xMy0uMjIgNC42NC0uOTEgNS45NC0uNjQgMS4yNC0xLjQ4IDIuMDMtMy4yMSAyLjlsLTMuNjUtMS43M2MxLjc0LS44MiAyLjU4LTEuNTMgMy4xMS0yLjYzLjU2LTEuMTIuNzQtMi40Mi43NC01LjgzVjYuMDZ6TTE3LjQuMDJoMy45MnY0LjAzSDE3LjR6Ii8+PC9zdmc+Cg==\") center / contain no-repeat";

export type DjangoLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Django, brand colour #092E20. */
export function DjangoLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Django", style, ...props }: DjangoLogoProps) {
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

export default DjangoLogo;
