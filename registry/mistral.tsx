// Mistral AI logo, from vnlogos (https://github.com/RinNguyens/vnlogos).
// The logo is a trademark of its owner. Use it to identify the project or company, not to suggest endorsement.
import type { ImgHTMLAttributes } from "react";

const icon = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPk1pc3RyYWwgQUk8L3RpdGxlPjxwYXRoIGQ9Ik0xODYuMTggMGg0Ni41NXY0Ni41NWgtNDYuNTV6Ii8+PHBhdGggZmlsbD0iI2Y3ZDA0NiIgZD0iTTIwOS40NiAwSDI1NnY0Ni41NWgtNDYuNTR6Ii8+PHBhdGggZD0iTTAgMGg0Ni41NXY0Ni41NUgwem0wIDQ2LjU1aDQ2LjU1djQ2LjU0SDB6bTAgNDYuNTRoNDYuNTV2NDYuNTVIMHptMCA0Ni41NWg0Ni41NXY0Ni41NEgwem0wIDQ2LjU0aDQ2LjU1djQ2LjU1SDB6Ii8+PHBhdGggZmlsbD0iI2Y3ZDA0NiIgZD0iTTIzLjI3IDBoNDYuNTV2NDYuNTVIMjMuMjd6Ii8+PHBhdGggZmlsbD0iI2YyYTczYiIgZD0iTTIwOS40NiA0Ni41NUgyNTZ2NDYuNTRoLTQ2LjU0em0tMTg2LjE5IDBoNDYuNTV2NDYuNTRIMjMuMjd6Ii8+PHBhdGggZD0iTTEzOS42NCA0Ni41NWg0Ni41NHY0Ni41NGgtNDYuNTR6Ii8+PHBhdGggZmlsbD0iI2YyYTczYiIgZD0iTTE2Mi45IDQ2LjU1aDQ2LjU1djQ2LjU0aC00Ni41NHptLTkzLjA4IDBoNDYuNTR2NDYuNTRINjkuODJ6Ii8+PHBhdGggZmlsbD0iI2VlNzkyZiIgZD0iTTExNi4zNiA5My4xaDQ2LjU1djQ2LjU0aC00Ni41NXptNDYuNTUgMGg0Ni41NHY0Ni41NGgtNDYuNTR6bS05My4xIDBoNDYuNTV2NDYuNTRINjkuODJ6Ii8+PHBhdGggZD0iTTkzLjEgMTM5LjY0aDQ2LjU0djQ2LjU0SDkzLjA5eiIvPjxwYXRoIGZpbGw9IiNlYjU4MjkiIGQ9Ik0xMTYuMzYgMTM5LjY0aDQ2LjU1djQ2LjU0aC00Ni41NXoiLz48cGF0aCBmaWxsPSIjZWU3OTJmIiBkPSJNMjA5LjQ2IDkzLjFIMjU2djQ2LjU0aC00Ni41NHptLTE4Ni4xOSAwaDQ2LjU1djQ2LjU0SDIzLjI3eiIvPjxwYXRoIGQ9Ik0xODYuMTggMTM5LjY0aDQ2LjU1djQ2LjU0aC00Ni41NXoiLz48cGF0aCBmaWxsPSIjZWI1ODI5IiBkPSJNMjA5LjQ2IDEzOS42NEgyNTZ2NDYuNTRoLTQ2LjU0eiIvPjxwYXRoIGQ9Ik0xODYuMTggMTg2LjE4aDQ2LjU1djQ2LjU1aC00Ni41NXoiLz48cGF0aCBmaWxsPSIjZWI1ODI5IiBkPSJNMjMuMjcgMTM5LjY0aDQ2LjU1djQ2LjU0SDIzLjI3eiIvPjxwYXRoIGZpbGw9IiNlYTMzMjYiIGQ9Ik0yMDkuNDYgMTg2LjE4SDI1NnY0Ni41NWgtNDYuNTR6bS0xODYuMTkgMGg0Ni41NXY0Ni41NUgyMy4yN3oiLz48L3N2Zz4K";
const dark = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9IiNmZmYiIHByZXNlcnZlQXNwZWN0UmF0aW89InhNaWRZTWlkIiB2aWV3Qm94PSIwIDAgMjU2IDIzMyI+PHRpdGxlPk1pc3RyYWwgQUk8L3RpdGxlPjxwYXRoIGQ9Ik0xODYuMTggMGg0Ni41NXY0Ni41NWgtNDYuNTV6Ii8+PHBhdGggZmlsbD0iI2Y3ZDA0NiIgZD0iTTIwOS40NiAwSDI1NnY0Ni41NWgtNDYuNTR6Ii8+PHBhdGggZD0iTTAgMGg0Ni41NXY0Ni41NUgwem0wIDQ2LjU1aDQ2LjU1djQ2LjU0SDB6bTAgNDYuNTRoNDYuNTV2NDYuNTVIMHptMCA0Ni41NWg0Ni41NXY0Ni41NEgwem0wIDQ2LjU0aDQ2LjU1djQ2LjU1SDB6Ii8+PHBhdGggZmlsbD0iI2Y3ZDA0NiIgZD0iTTIzLjI3IDBoNDYuNTV2NDYuNTVIMjMuMjd6Ii8+PHBhdGggZmlsbD0iI2YyYTczYiIgZD0iTTIwOS40NiA0Ni41NUgyNTZ2NDYuNTRoLTQ2LjU0em0tMTg2LjE5IDBoNDYuNTV2NDYuNTRIMjMuMjd6Ii8+PHBhdGggZD0iTTEzOS42NCA0Ni41NWg0Ni41NHY0Ni41NGgtNDYuNTR6Ii8+PHBhdGggZmlsbD0iI2YyYTczYiIgZD0iTTE2Mi45IDQ2LjU1aDQ2LjU1djQ2LjU0aC00Ni41NHptLTkzLjA4IDBoNDYuNTR2NDYuNTRINjkuODJ6Ii8+PHBhdGggZmlsbD0iI2VlNzkyZiIgZD0iTTExNi4zNiA5My4xaDQ2LjU1djQ2LjU0aC00Ni41NXptNDYuNTUgMGg0Ni41NHY0Ni41NGgtNDYuNTR6bS05My4xIDBoNDYuNTV2NDYuNTRINjkuODJ6Ii8+PHBhdGggZD0iTTkzLjEgMTM5LjY0aDQ2LjU0djQ2LjU0SDkzLjA5eiIvPjxwYXRoIGZpbGw9IiNlYjU4MjkiIGQ9Ik0xMTYuMzYgMTM5LjY0aDQ2LjU1djQ2LjU0aC00Ni41NXoiLz48cGF0aCBmaWxsPSIjZWU3OTJmIiBkPSJNMjA5LjQ2IDkzLjFIMjU2djQ2LjU0aC00Ni41NHptLTE4Ni4xOSAwaDQ2LjU1djQ2LjU0SDIzLjI3eiIvPjxwYXRoIGQ9Ik0xODYuMTggMTM5LjY0aDQ2LjU1djQ2LjU0aC00Ni41NXoiLz48cGF0aCBmaWxsPSIjZWI1ODI5IiBkPSJNMjA5LjQ2IDEzOS42NEgyNTZ2NDYuNTRoLTQ2LjU0eiIvPjxwYXRoIGQ9Ik0xODYuMTggMTg2LjE4aDQ2LjU1djQ2LjU1aC00Ni41NXoiLz48cGF0aCBmaWxsPSIjZWI1ODI5IiBkPSJNMjMuMjcgMTM5LjY0aDQ2LjU1djQ2LjU0SDIzLjI3eiIvPjxwYXRoIGZpbGw9IiNlYTMzMjYiIGQ9Ik0yMDkuNDYgMTg2LjE4SDI1NnY0Ni41NWgtNDYuNTR6bS0xODYuMTkgMGg0Ni41NXY0Ni41NUgyMy4yN3oiLz48L3N2Zz4K";
const mono = "url(\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9ImN1cnJlbnRDb2xvciIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuMTQzIDMuNDI5djMuNDI4aC0zLjQyOXYzLjQyOWgtMy40MjhWNi44NTdINi44NTdWMy40M0gzLjQzdjEzLjcxNEgwdjMuNDI4aDEwLjI4NnYtMy40MjhINi44NTd2LTMuNDI5aDMuNDI5djMuNDI5aDMuNDI5di0zLjQyOWgzLjQyOHYzLjQyOWgtMy40Mjh2My40MjhIMjR2LTMuNDI4aC0zLjQzVjMuNDI5eiIvPjwvc3ZnPgo=\") center / contain no-repeat";

export type MistralLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "width" | "height" | "color"> & {
  /** Side in px. */
  size?: number;
  /** "icon" in colour, "mono" in one colour, "dark" for dark backgrounds. */
  variant?: "icon" | "mono" | "dark";
  /** Colour for variant="mono". Default: the text colour. */
  color?: string;
};

/** Mistral AI, brand colour #FA520F. */
export function MistralLogo({ size = 48, variant = "icon", color = "currentColor", alt = "Mistral AI", style, ...props }: MistralLogoProps) {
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

export default MistralLogo;
