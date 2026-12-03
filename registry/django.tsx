// Django logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9IiMwOTJlMjAiIHJ4PSIyOCIvPjxwYXRoIGZpbGw9IiNmZmZmZmQiIGQ9Ik0xODYuMzc3IDk0LjE5OHY2Ni4yMjZjMCAyMi44Mi0xLjY3IDMzLjc2NC02LjY3OCA0My4yMjUtNC42MzkgOS4wOTItMTAuNzYxIDE0Ljg0Mi0yMy4zNzUgMjEuMTVsLTI2LjUzLTEyLjYxNWMxMi42MTYtNS45MzYgMTguNzM4LTExLjEzIDIyLjYzMy0xOS4xMSA0LjA4Mi04LjE2MSA1LjM4Mi0xNy42MjMgNS4zODItNDIuNDgxVjk0LjE5OHptLTQ1LjQ0OS00NC4xMnYxMzIuMjM5Yy0xNC42NTUgMi43ODItMjUuNDE1IDMuODk1LTM3LjEwMiAzLjg5NS0zNC44NzcgMC01My4wNTctMTUuNzY3LTUzLjA1Ny00Ni4wMDcgMC0yOS4xMjYgMTkuMjk0LTQ4LjA0NyA0OS4xNi00OC4wNDcgNC42MzggMCA4LjE2My4zNyAxMi40MyAxLjQ4M1Y1MC4wOHptLTM4LjIxNSA2NS4wODJjLTE0LjQ3IDAtMjIuODE5IDguOTA1LTIyLjgxOSAyNC40ODcgMCAxNS4yMTQgNy45NzggMjMuNTYxIDIyLjYzNCAyMy41NjEgMy4xNTIgMCA1Ljc1LS4xODUgOS44MzEtLjc0di00NS44MjVjLTMuMzM5LTEuMTEyLTYuMTIxLTEuNDgzLTkuNjQ2LTEuNDgzbTgzLjY2NC02NC45M3YyOS4zMTJoLTI4LjU2OFY1MC4yMzF6Ii8+PC9zdmc+Cg==";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDI1NiI+PHJlY3Qgd2lkdGg9IjI1NiIgaGVpZ2h0PSIyNTYiIGZpbGw9IiNmZmZmZmYiIHJ4PSIyOCIvPjxwYXRoIGZpbGw9IiMwYTBhMGEiIGQ9Ik0xODYuMzc3IDk0LjE5OHY2Ni4yMjZjMCAyMi44Mi0xLjY3IDMzLjc2NC02LjY3OCA0My4yMjUtNC42MzkgOS4wOTItMTAuNzYxIDE0Ljg0Mi0yMy4zNzUgMjEuMTVsLTI2LjUzLTEyLjYxNWMxMi42MTYtNS45MzYgMTguNzM4LTExLjEzIDIyLjYzMy0xOS4xMSA0LjA4Mi04LjE2MSA1LjM4Mi0xNy42MjMgNS4zODItNDIuNDgxVjk0LjE5OHptLTQ1LjQ0OS00NC4xMnYxMzIuMjM5Yy0xNC42NTUgMi43ODItMjUuNDE1IDMuODk1LTM3LjEwMiAzLjg5NS0zNC44NzcgMC01My4wNTctMTUuNzY3LTUzLjA1Ny00Ni4wMDcgMC0yOS4xMjYgMTkuMjk0LTQ4LjA0NyA0OS4xNi00OC4wNDcgNC42MzggMCA4LjE2My4zNyAxMi40MyAxLjQ4M1Y1MC4wOHptLTM4LjIxNSA2NS4wODJjLTE0LjQ3IDAtMjIuODE5IDguOTA1LTIyLjgxOSAyNC40ODcgMCAxNS4yMTQgNy45NzggMjMuNTYxIDIyLjYzNCAyMy41NjEgMy4xNTIgMCA1Ljc1LS4xODUgOS44MzEtLjc0di00NS44MjVjLTMuMzM5LTEuMTEyLTYuMTIxLTEuNDgzLTkuNjQ2LTEuNDgzbTgzLjY2NC02NC45M3YyOS4zMTJoLTI4LjU2OFY1MC4yMzF6Ii8+PC9zdmc+Cg==";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEuMTQ2IDBoMy45MjR2MTguMTY2Yy0yLjAxMy4zODItMy40OTEuNTM1LTUuMDk2LjUzNS00Ljc5MSAwLTcuMjg4LTIuMTY2LTcuMjg4LTYuMzIgMC00LjAwMiAyLjY1LTYuNiA2Ljc1My02LjYuNjM3IDAgMS4xMjEuMDUgMS43MDcuMjAzem0wIDkuMTQzYTMuOSAzLjkgMCAwIDAtMS4zMjUtLjIwNGMtMS45ODggMC0zLjEzNCAxLjIyMy0zLjEzNCAzLjM2NSAwIDIuMDkgMS4wOTYgMy4yMzYgMy4xMDkgMy4yMzYuNDMzIDAgLjc5LS4wMjUgMS4zNS0uMTAyVjkuMTQyek0yMS4zMTQgNi4wNnY5LjA5OGMwIDMuMTM0LS4yMjkgNC42MzgtLjkxNyA1LjkzNy0uNjM3IDEuMjQ5LTEuNDc4IDIuMDM5LTMuMjExIDIuOTA1bC0zLjY0NC0xLjczM2MxLjczMy0uODE1IDIuNTc0LTEuNTMgMy4xMDktMi42MjUuNTYxLTEuMTIxLjczOS0yLjQyMS43MzktNS44MzVWNi4wNTl6TTE3LjM5LjAyMWgzLjkyNHY0LjAyNkgxNy4zOXoiLz48L3N2Zz4K\") center / contain no-repeat";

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
